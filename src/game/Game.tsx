import { useEffect, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Billboard } from "@react-three/drei/core/Billboard.js";
import {
  AnimationMixer,
  type AnimationAction,
  Group,
  Vector3,
  DirectionalLight,
  PCFShadowMap,
  SRGBColorSpace,
  NoToneMapping,
} from "three";
import { avatar, clips, models, request, prune, cull } from "./assets";
import {
  zone,
  zones,
  body,
  stations,
  bearing,
  nearby,
  cameraView,
  move,
  route,
  clamp,
  titles,
} from "./physics";
import {
  get,
  set,
  useGame,
  fail,
  openCard,
  destination,
  persist,
} from "../store/useGameStore";
import { tr } from "../i18n";

const sample = new Vector3();
function cameraAt(distance: number, yaw: number) {
  const p = body;
  return sample.set(
    p.x - Math.sin(yaw) * distance,
    p.y + 1.06 + Math.tan(p.pitch) * distance,
    p.z - Math.cos(yaw) * distance,
  );
}
function Runtime() {
  const { scene, camera, gl, setDpr } = useThree(),
    player = useRef<Group>(null!),
    pin = useRef<Group>(null!),
    sun = useRef<DirectionalLight>(null!);
  const name = useGame((s) => s.data.avatar);
  const qual = useGame((s) => s.data.quality);
  const tier = useGame((s) => s.effective);
  const refs = useRef({
    mixer: null as AnimationMixer | null,
    actions: [] as AnimationAction[],
    clip: -1,
    ready: false,
    prev: -1,
    auto: 1,
    elapsed: 0,
    frames: 0,
    low: 0,
    high: 0,
    hud: 0,
    save: 0,
    range: 4.1,
    detail: 0,
    blocked: 0,
  });
  const r = refs.current;
  useEffect(() => {
    const loss = (e: Event) => {
      e.preventDefault();
      fail(Error("Koneksi ke GPU terputus. Muat ulang untuk melanjutkan."));
    };
    gl.domElement.addEventListener("webglcontextlost", loss);
    return () => gl.domElement.removeEventListener("webglcontextlost", loss);
  }, [gl]);
  useEffect(() => {
    const q =
      qual === "Auto" ? r.auto : ["Low", "Medium", "High"].indexOf(qual);
    set({ effective: q });
    r.elapsed = 0;
    r.frames = 0;
    r.low = 0;
    r.high = 0;
  }, [qual, r]);
  useEffect(() => {
    const res = () =>
      setDpr(
        Math.min(
          devicePixelRatio,
          [0.74, 1.12, 1.65][tier],
          Math.sqrt(
            [700000, 1540000, 2600000][tier] / (innerWidth * innerHeight),
          ),
        ),
      );
    res();
    window.addEventListener("resize", res);
    const refreshShaders = gl.shadowMap.enabled !== (tier === 2);
    gl.shadowMap.enabled = tier === 2;
    gl.shadowMap.type = PCFShadowMap;
    const dir = sun.current;
    scene.add(dir.target);
    if (refreshShaders)
      scene.traverse((o) => {
        if (
          "material" in o &&
          o.material &&
          typeof o.material === "object" &&
          "needsUpdate" in o.material
        )
          o.material.needsUpdate = true;
      });
    return () => {
      window.removeEventListener("resize", res);
      dir.target.removeFromParent();
    };
  }, [tier, gl, scene, setDpr]);
  useEffect(() => {
    let active = true;
    const model = player.current;
    r.ready = false;
    set({ ready: false, loading: "Menyiapkan karakter…" });
    async function init() {
      const p = avatar(name);
      const z = zone(body.z);
      const world = request(z);
      const [file, area] = await Promise.all([
        p.then((f) => {
          if (active) set({ loading: "Memuat " + titles[z] + "…" });
          return f;
        }),
        world,
      ]);
      if (!active) return;
      scene.add(area.scene);
      model.add(file.scene);
      file.scene.traverse((o) => {
        o.castShadow = true;
      });
      r.mixer = new AnimationMixer(file.scene);
      r.actions = clips.map((c) =>
        r
          .mixer!.clipAction(file.animations.find((a) => a.name === c)!)
          .play()
          .setEffectiveWeight(c === clips[0] ? 1 : 0),
      );
      r.clip = 0;
      r.ready = true;
      r.detail = 0;
      r.hud = 0;
      r.elapsed = r.frames = 0;
      set({ ready: true, loading: "" });
    }
    init().catch((e) => {
      if (active) fail(e);
    });
    return () => {
      active = false;
      r.ready = false;
      r.mixer?.stopAllAction();
      if (r.mixer) r.mixer.uncacheRoot(r.mixer.getRoot());
      r.mixer = null;
      model.clear();
    };
  }, [name, scene, r]);
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const busy = useRef(new Set<number>());
  const far = [53, 76, 105][tier];
  useFrame((state, delta) => {
    if (!r.ready || !r.mixer || get().error) return;
    const dt = clamp(delta, 0.0001, 0.15);
    const p = body,
      playing = get().page === "play" && document.visibilityState !== "hidden";
    const speed = playing ? move(dt, (z) => models.has(zone(z))) : 0;
    const z = zone(p.z);
    const here = models.get(z);
    if (!here || here.scene.parent !== scene) {
      if (!busy.current.has(z)) {
        busy.current.add(z);
        set({ ready: false, loading: "Memuat " + titles[z] + "…" });
        request(z)
          .then((f) => {
            if (!mounted.current) return;
            scene.add(f.scene);
            busy.current.delete(z);
            set({ ready: true, loading: "" });
          })
          .catch((e) => {
            if (mounted.current) fail(e);
          });
      }
      return;
    }
    if (playing) {
      const k = nearby(p.x, p.z);
      if (get().near !== k) {
        set({ near: k });
        if (k >= 0 && !get().data.visited.includes(k)) openCard(k, true);
      }
      if (get().guide) {
        r.blocked = speed < 0.12 ? r.blocked + dt : 0;
        if (!route.length || r.blocked > 1.3) {
          if (r.blocked > 1.3)
            set({
              notice:
                tr("Jalur terhalang. Coba bergeser lalu ketuk penunjuk lagi.", get().language),
            });
          route.length = 0;
          set({ guide: false });
          r.blocked = 0;
        }
      }
      const idx = speed < 0.12 ? 0 : speed > 2.6 ? 2 : 1;
      for (let i = 0; i < 3; i++) {
        const action = r.actions[i];
        const w = action.getEffectiveWeight();
        action.setEffectiveWeight(
          w + ((idx === i ? 1 : 0) - w) * (1 - Math.exp(-14 * dt)),
        );
        action.setEffectiveTimeScale(
          i === 0 ? 1 : clamp(speed / (i === 1 ? 1.47 : 2.32), 0.48, 2.05),
        );
      }
      r.clip = idx;
      r.mixer.update(dt);
      if (delta < 1) {
        r.elapsed += delta;
        r.frames++;
      }
      if (r.elapsed >= 3) {
        const fps = r.frames / r.elapsed;
        r.low = fps < 29 ? r.low + 1 : 0;
        r.high = fps > 52 ? r.high + 1 : 0;
        if (qual === "Auto" && (r.low >= 1 || r.high >= 3)) {
          // First-time shadow shader compilation can stall low-power GPUs. High stays opt-in.
          r.auto = clamp(r.auto + (r.low ? -1 : 1), 0, 1);
          r.low = 0;
          r.high = 0;
          set({ effective: r.auto });
        }
        r.elapsed = 0;
        r.frames = 0;
      }
      r.save += dt;
      if (r.save > 1.5) {
        persist();
        r.save = 0;
      }
    }
    player.current.position.set(p.x, p.y, p.z);
    player.current.rotation.y = p.rotation;
    const cam = state.camera;
    const view = cameraView(
      p,
      (p.zoom + (state.size.width < state.size.height ? 0.65 : 0)) *
        Math.cos(p.pitch),
    );
    r.range =
      view.distance < r.range
        ? view.distance
        : r.range + (view.distance - r.range) * (1 - Math.exp(-7 * dt));
    if (view.distance >= 1.45) r.range = Math.max(1.45, r.range);
    camera.position.copy(cameraAt(r.range, view.yaw));
    camera.lookAt(p.x, p.y + 1.06, p.z);
    if (
      "fov" in cam &&
      cam.fov !== (state.size.width < state.size.height ? 63 : 51)
    ) {
      cam.fov = state.size.width < state.size.height ? 63 : 51;
      cam.updateProjectionMatrix();
    }
    sun.current.position.set(p.x - 9, 16, p.z - 6);
    sun.current.target.position.copy(player.current.position);
    const target = destination(get());
    const t = stations[target];
    pin.current.visible =
      !!t && Math.hypot(t.trigger[0] - p.x, t.trigger[2] - p.z) < 40;
    if (t)
      pin.current.position.set(
        t.trigger[0],
        2.28 + 0.1 * Math.sin(state.clock.elapsedTime * 2.5),
        t.trigger[2],
      );
    r.detail -= dt;
    if (r.detail <= 0 || r.prev !== z) {
      r.prev = z;
      r.detail = 0.25;
      prune(z);
      for (const n of [z, z - 1, z + 1]) {
        const region = zones[n];
        if (!region) continue;
        const d = Math.max(0, p.z + region.bounds[1], -region.bounds[3] - p.z);
        const f = models.get(n);
        if (f) {
          if (f.scene.parent !== scene) scene.add(f.scene);
          f.scene.visible = d < far;
          if (f.scene.visible) cull(f, player.current.position, far, tier);
        } else if (d < Math.min(30, far * 0.66) && !busy.current.has(n)) {
          busy.current.add(n);
          request(n)
            .then((f) => {
              if (!mounted.current) return;
              busy.current.delete(n);
              if (Math.abs(zone(body.z) - n) <= 1) scene.add(f.scene);
            })
            .catch((e) => {
              if (mounted.current) fail(e);
            });
        }
      }
    }
    r.hud -= dt;
    if (r.hud <= 0 || get().page !== "play") {
      r.hud = 0.08;
      const nav = bearing(p, target),
        arrow = document.getElementById("pointer"),
        remaining = document.getElementById("meters"),
        location = document.getElementById("where");
      if (arrow) arrow.style.transform = "rotate(" + nav.angle + "rad)";
      if (remaining)
        remaining.textContent =
          nav.distance.toFixed(1).replace(".", get().language === "en" ? "." : ",") + " m " + (get().language === "en" ? "in game" : get().language === "jv" ? "virtual" : "virtual");
      if (location)
        location.textContent =
          tr(z === 3 && p.z < -33 ? "Bangsal Pagelaran" : titles[z], get().language);
      gl.domElement.dataset.metrics = JSON.stringify({
        ...p,
        zone: z,
        clip: clips[r.clip],
        time: r.mixer.time,
        speed,
        loaded: [...models.keys()],
        draw: gl.info.render.calls,
        tri: gl.info.render.triangles,
        tex: gl.info.memory.textures,
        geo: gl.info.memory.geometries,
        quality: tier,
        avatar: name,
        actor: player.current.children.length,
      });
    }
  });
  return (
    <>
      <color attach="background" args={["#bfdfec"]} />
      <fog attach="fog" args={["#c8e0e7", far * 0.46, far * 0.96]} />
      <hemisphereLight args={["#fffdf2", "#d6bba3", 1.98]} />
      <directionalLight
        ref={sun}
        castShadow={tier === 2}
        intensity={2.12}
        color="#fff1da"
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-camera-far={42}
        shadow-normalBias={0.027}
      />
      <group ref={player} dispose={null} />
      <Contact />
      <group ref={pin}>
        <Billboard>
          <mesh rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.19, 0.34, 6]} />
            <meshBasicMaterial color="#ffcf50" />
          </mesh>
          <mesh position={[0, 0.24, 0]}>
            <ringGeometry args={[0.102, 0.15, 24]} />
            <meshBasicMaterial color="#fff2ae" />
          </mesh>
        </Billboard>
      </group>
    </>
  );
}
function Contact() {
  const shadow = useRef<Group>(null!);
  useFrame(() => shadow.current.position.set(body.x, body.y + 0.021, body.z));
  return (
    <group ref={shadow}>
      {[0.37, 0.3, 0.21, 0.14].map((d, i) => (
        <mesh
          key={d}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0.001 * i, 0]}
        >
          <circleGeometry args={[d, 24]} />
          <meshBasicMaterial
            transparent
            opacity={0.127}
            depthWrite={false}
            color="#291908"
          />
        </mesh>
      ))}
    </group>
  );
}
export default function Game() {
  const paused = useGame((s) => s.page !== "play" || !!s.error);
  const language = useGame((s) => s.language);
  return (
    <Canvas
      frameloop={paused ? "demand" : "always"}
      camera={{ position: [0, 2, -25], near: 0.04, far: 145 }}
      gl={{
        antialias: false,
        alpha: false,
        powerPreference: "high-performance",
      }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = SRGBColorSpace;
        gl.toneMapping = NoToneMapping;
      }}
      fallback={<div>{tr("WebGL 2 tidak tersedia.", language)}</div>}
    >
      <Runtime />
    </Canvas>
  );
}
