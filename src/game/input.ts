import { useEffect } from "react";
import { axis, input, body, stop, stickDeadZone } from "./physics";
import {
  get,
  show,
  close,
  openCard,
  persist,
  halt,
} from "../store/useGameStore";
export function useControls(enabled: boolean) {
  useEffect(() => {
    const resize = () => {
      const v = window.visualViewport;
      document.documentElement.style.setProperty(
        "--vh",
        (v?.height ?? window.innerHeight) + "px",
      );
      if (
        document.activeElement instanceof HTMLInputElement ||
        document.activeElement instanceof HTMLTextAreaElement
      )
        document.activeElement.scrollIntoView({ block: "center" });
    };
    resize();
    window.addEventListener("resize", resize);
    const end = () => {
      halt();
      persist();
    };
    window.addEventListener("pagehide", end);
    window.visualViewport?.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pagehide", end);
      window.visualViewport?.removeEventListener("resize", resize);
    };
  }, []);
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.code === "Escape" && !e.repeat && !get().error) {
        if (document.querySelector("dialog[open]")) return;
        if (get().page !== "play" && get().page !== "lobby") close();
        else if (enabled) show("pause");
        return;
      }
      if (
        !enabled ||
        get().page !== "play" ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      )
        return;
      if (e.code === "KeyE" && get().near >= 0 && !e.repeat)
        openCard(get().near, true);
      if (
        /^(Key[WASD]|Arrow(Left|Right|Up|Down)|Shift(Left|Right))$/.test(e.code)
      ) {
        e.preventDefault();
        if (!e.repeat) input.keys.add(e.code);
      }
    };
    const up = (e: KeyboardEvent) => input.keys.delete(e.code);
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    if (!enabled)
      return () => {
        window.removeEventListener("keydown", down);
        window.removeEventListener("keyup", up);
      };
    const surface = document.getElementById("look")!,
      stick = document.getElementById("stick")!,
      sprint = document.getElementById("sprint")!;
    const cleanups: Array<() => void> = [],
      resets: Array<() => void> = [];
    function bind(el: HTMLElement, kind: string) {
      let pointer = -1,
        lastX = 0,
        lastY = 0;
      function move(e: PointerEvent) {
        if (e.pointerId !== pointer) return;
        if (kind === "stick") {
          const r = stick.getBoundingClientRect(),
            radius = r.width * 0.37;
          const x = (e.clientX - r.left - r.width * 0.5) / radius,
            y = (r.top + r.height * 0.5 - e.clientY) / radius;
          input.stick = axis(x, y, stickDeadZone);
          const [a, b] = axis(x, y);
          stick.style.setProperty("--jx", a * radius + "px");
          stick.style.setProperty("--jy", -b * radius + "px");
        } else if (kind === "look") {
          const scale = e.pointerType === "touch" ? 0.006 : 0.004;
          input.lookX += (e.clientX - lastX) * scale;
          input.lookY += (e.clientY - lastY) * scale;
          lastX = e.clientX;
          lastY = e.clientY;
        }
      }
      function begin(e: PointerEvent) {
        if (pointer !== -1 || e.button !== 0) return;
        e.preventDefault();
        pointer = e.pointerId;
        el.setPointerCapture(pointer);
        lastX = e.clientX;
        lastY = e.clientY;
        if (kind === "sprint") {
          input.sprint = true;
          sprint.dataset.on = "true";
        }
        move(e);
      }
      function release() {
        const id = pointer;
        pointer = -1;
        if (id >= 0 && el.hasPointerCapture(id)) el.releasePointerCapture(id);
        if (kind === "stick") {
          input.stick = [0, 0];
          stick.removeAttribute("style");
        }
        if (kind === "sprint") {
          input.sprint = false;
          sprint.dataset.on = "false";
        }
      }
      const finish = (e: PointerEvent) => {
        if (e.pointerId === pointer) release();
      };
      resets.push(release);
      for (const [type, fn] of [
        ["pointerdown", begin],
        ["pointermove", move],
        ["pointerup", finish],
        ["pointercancel", finish],
        ["lostpointercapture", finish],
      ] as const) {
        el.addEventListener(type, fn);
        cleanups.push(() => el.removeEventListener(type, fn));
      }
    }
    bind(stick, "stick");
    bind(surface, "look");
    bind(sprint, "sprint");
    function wheel(e: WheelEvent) {
      e.preventDefault();
      input.zoom += Math.sign(e.deltaY) * 0.32;
    }
    surface.addEventListener("wheel", wheel, { passive: false });
    const releaseAll = () => {
      resets.forEach((fn) => fn());
      stop();
      persist();
    };
    const blur = () => {
      releaseAll();
      halt();
    };
    window.addEventListener("blur", blur);
    window.addEventListener("resize", releaseAll);
    window.addEventListener("orientationchange", releaseAll);
    document.addEventListener("visibilitychange", blur);
    return () => {
      releaseAll();
      cleanups.forEach((f) => f());
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
      surface.removeEventListener("wheel", wheel);
      window.removeEventListener("blur", blur);
      window.removeEventListener("resize", releaseAll);
      window.removeEventListener("orientationchange", releaseAll);
      document.removeEventListener("visibilitychange", blur);
    };
  }, [enabled]);
}
export function centerView() {
  body.yaw = body.rotation;
  body.pitch = 0.23;
  body.zoom = 4.1;
}
