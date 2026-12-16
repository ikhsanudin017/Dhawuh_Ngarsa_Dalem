import {
  Cache,
  Mesh,
  MeshStandardMaterial,
  LoadingManager,
  Texture,
  Box3,
  Vector3,
} from "three";
import {
  GLTFLoader,
  type GLTF,
} from "three/examples/jsm/loaders/GLTFLoader.js";
import { zones } from "./physics";
import type { Avatar } from "../store/useGameStore";
Cache.enabled = true;
const pool = new Map<string, Promise<GLTF>>();
const textures = new Map<string, Texture>();

const errors = new Map<string, string>();
export const models = new Map<number, GLTF>();
export const clips = ["Idle_Loop", "Walk_Loop", "Run_Loop"];
type Detail = { mesh: Mesh; bounds: Box3; minor: boolean; plant: boolean };
export const levelsOfDetail = new WeakMap<GLTF, Detail[]>();
export function cull(file: GLTF, pos: Vector3, d: number, q: number) {
  for (const { mesh, bounds, minor, plant } of levelsOfDetail.get(file) ?? []) {
    const range =
      d * (minor ? [0.38, 0.6, 0.82][q] : plant ? [0.64, 0.84, 1][q] : 1);
    mesh.visible = bounds.distanceToPoint(pos) < range;
    mesh.castShadow =
      q === 2 && mesh.visible && bounds.distanceToPoint(pos) < 13 && !plant;
  }
}
async function load(url: string, isAvatar: boolean) {
  errors.delete(url);
  const manager = new LoadingManager();
  manager.onError = (path) => errors.set(url, path);
  const gltf = await new GLTFLoader(manager).loadAsync(url);
  if (errors.has(url)) throw Error("Tekstur gagal dimuat • " + errors.get(url));
  if (
    isAvatar &&
    !clips.every((k) =>
      gltf.animations.some((a) => a.name === k && a.duration > 0),
    )
  )
    throw Error("Gerakan karakter tidak lengkap.");
  const items: Detail[] = [];
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    o.receiveShadow = true;
    if (isAvatar) {
      o.frustumCulled = false;
      return;
    }
    o.matrixAutoUpdate = false;
    const label = o.name + " " + o.parent?.name + " " + o.geometry.name;
    items.push({
      mesh: o,
      bounds: new Box3().setFromObject(o),
      minor: /pelita|bangku|soka|semak|hias|rumput|bunga/i.test(label),
      plant: /rindang|tajuk|daun|pohon|palem/i.test(label),
    });
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
      if (!(m instanceof MeshStandardMaterial)) continue;
      for (const k of [
        "map",
        "normalMap",
        "roughnessMap",
        "metalnessMap",
        "aoMap",
        "emissiveMap",
      ] as const) {
        const tex = m[k];
        if (!tex) continue;
        const key = [
          tex.name,
          tex.colorSpace,
          tex.channel,
          tex.wrapS,
          tex.wrapT,
          tex.repeat.toArray(),
          tex.offset.toArray(),
          tex.rotation,
        ].join("|");
        if (tex.name && textures.has(key)) m[k] = textures.get(key)!;
        else if (tex.name) textures.set(key, tex);
      }
    }
  });
  if (!items.length && !isAvatar) throw Error("Geometri kawasan kosong.");
  levelsOfDetail.set(gltf, items);
  return gltf;
}
function asset(url: string, character = false) {
  if (!pool.has(url)) {
    pool.set(
      url,
      load(url, character).catch((e) => {
        pool.delete(url);
        console.error(url, e);
        throw Error("Gagal membuka " + url.split("/").pop() + ". " + e.message);
      }),
    );
  }
  return pool.get(url)!;
}
export function avatar(name: Avatar) {
  return asset("/models/characters/" + name + ".glb", true);
}
function url(i: number) {
  return "/models/environments/" + zones[i].id + ".glb";
}
export function request(i: number) {
  const path = url(i);
  return asset(path).then((file) => {
    models.set(i, file);
    return file;
  });
}
export function prune(center: number) {
  for (const [i, file] of models)
    if (Math.abs(center - i) > 1) {
      file.scene.removeFromParent();
      file.scene.traverse((o) => {
        if (o instanceof Mesh) {
          if ("dispose" in o && typeof o.dispose === "function") o.dispose();
          o.geometry.dispose();
          for (const m of Array.isArray(o.material) ? o.material : [o.material])
            m.dispose();
        }
      });
      models.delete(i);
      pool.delete(url(i));
    }
}
