import { stations, zones } from "./world.json";
export { stations, zones };
export const titles = [
  "Tugu Yogyakarta",
  "Koridor Utara",
  "Alun-Alun Utara",
  "Keraton Yogyakarta",
  "Alun-Alun Selatan",
  "Koridor Selatan",
  "Panggung Krapyak",
];
export const zone = (z: number) =>
  zones.findIndex(({ bounds: b }) => z >= -b[3] && z <= -b[1]);
export const clamp = (x: number, a: number, b: number) =>
  Math.max(a, Math.min(x, b));
export const wrap = (x: number) =>
  Math.abs(x) <= Math.PI ? x : Math.atan2(Math.sin(x), Math.cos(x));
export const spawn = () => ({
  x: 0,
  y: 0,
  z: -21,
  yaw: 0,
  pitch: 0.23,
  zoom: 4.1,
  rotation: 0,
});
export type Pose = ReturnType<typeof spawn>;
type Box = {
  x: number;
  z: number;
  w: number;
  d: number;
  c: number;
  s: number;
  bottom: number;
  top: number;
  step: boolean;
};
const buckets = new Map<number, Box[]>();
const key = (x: number, z: number) =>
  Math.floor(x / 5) + 100 * Math.floor(z / 5);
const none: Box[] = [];
for (const area of zones)
  for (const line of area.boxes) {
    const [x, y, w, d, b, h, r] = line.slice(1).map(Number),
      z = -y,
      c = Math.cos(r),
      s = Math.sin(r);
    if (b + h < 0.005) continue;
    const box = {
      x,
      z,
      w: w / 2,
      d: d / 2,
      bottom: b,
      top: b + h,
      c,
      s,
      step: /^COL_(Tangga|Pendopo$|Pagelaran$)/.test(String(line[0])),
    };
    const l = Math.abs((c * w) / 2) + Math.abs((s * d) / 2) + 0.6,
      f = Math.abs((s * w) / 2) + Math.abs((c * d) / 2) + 0.6;
    for (let i = Math.floor((x - l) / 5); i <= Math.floor((x + l) / 5); i++)
      for (let j = Math.floor((z - f) / 5); j <= Math.floor((z + f) / 5); j++) {
        const k = i + j * 100;
        if (!buckets.has(k)) buckets.set(k, []);
        buckets.get(k)!.push(box);
      }
  }
function overlaps(b: Box, x: number, z: number, r: number) {
  const u = x - b.x,
    v = z - b.z;
  const dx = Math.max(0, Math.abs(u * b.c - v * b.s) - b.w),
    dz = Math.max(0, Math.abs(u * b.s + v * b.c) - b.d);
  return dx * dx + dz * dz <= r * r;
}
export function floor(x: number, z: number, r = 0.315) {
  if (!Number.isFinite(x + z) || Math.abs(x) > 63 - r || Math.abs(z) > 252 - r)
    return -1;
  const subset = buckets.get(key(x, z)) ?? none;
  let height = 0;
  for (const b of subset)
    if (b.step && overlaps(b, x, z, 0.0001)) height = Math.max(height, b.top);
  for (const b of subset)
    if (
      !b.step &&
      b.top > height + 0.035 &&
      b.bottom < height + 1.61 &&
      overlaps(b, x, z, r)
    )
      return -1;
  return height;
}
export function cameraRange(p: Pose, length: number) {
  const dx = -Math.sin(p.yaw),
    dz = -Math.cos(p.yaw);
  for (let t = 0.12; t < length; t += 0.11) {
    const x = p.x + dx * t,
      z = p.z + dz * t,
      y = p.y + 1.06 + Math.tan(p.pitch) * t;
    if (y < 0.23) return t;
    for (const b of buckets.get(key(x, z)) ?? none)
      if (b.top >= y - 0.14 && b.bottom <= y + 0.14 && overlaps(b, x, z, 0.17))
        return Math.max(0.12, t - 0.11);
  }
  return length;
}
export function cameraView(p: Pose, length: number) {
  const straight = cameraRange(p, length);
  if (straight >= 1.45) return { yaw: p.yaw, distance: straight };
  let best = { yaw: p.yaw, distance: straight };
  for (const angle of [0.45, -0.45, 0.9, -0.9, 1.35, -1.35, 1.8, -1.8, 2.35, -2.35, Math.PI]) {
    const yaw = wrap(p.yaw + angle);
    const distance = cameraRange({ ...p, yaw }, length);
    if (distance >= 1.45) return { yaw, distance };
    if (distance > best.distance) best = { yaw, distance };
  }
  return best;
}
export function nearby(x: number, z: number) {
  return stations.findIndex((s) => {
    const u = x - s.trigger[0],
      v = z - s.trigger[2],
      a = Math.cos(s.yaw),
      b = Math.sin(s.yaw);
    return (
      Math.abs(u * a - v * b) <= s.size[0] / 2 + 0.18 &&
      Math.abs(u * b + v * a) <= s.size[2] / 2 + 0.18
    );
  });
}
export function bearing(p: Pose, i: number) {
  const goal = stations[i]?.anchor;
  if (!goal) return { angle: 0, distance: 0 };
  const dx = goal[0] - p.x,
    dz = goal[2] - p.z;
  return {
    angle: wrap(p.yaw - Math.atan2(dx, dz)),
    distance: Math.hypot(dx, dz),
  };
}
export function axis(x: number, y: number, dead = 0) {
  const d = Math.hypot(x, y);
  if (d <= dead) return [0, 0];
  const gain = Math.min(1, (d - dead) / (1 - dead)) / d;
  return [x * gain, y * gain];
}
export const stickDeadZone = 0.12;
export class Input {
  keys = new Set<string>();
  stick = [0, 0];
  sprint = false;
  lookX = 0;
  lookY = 0;
  zoom = 0;
  reset() {
    this.keys.clear();
    this.stick = [0, 0];
    this.sprint = false;
    this.lookX = this.lookY = this.zoom = 0;
  }
  read() {
    const key = (a: string, b: string) =>
      Number(this.keys.has(a) || this.keys.has(b));
    const [x, y] = axis(
      key("KeyD", "ArrowRight") - key("KeyA", "ArrowLeft") + this.stick[0],
      key("KeyW", "ArrowUp") - key("KeyS", "ArrowDown") + this.stick[1],
    );
    return { x, y, run: this.sprint || !!key("ShiftLeft", "ShiftRight") };
  }
}
export const input = new Input();
export const body = spawn();
export const velocity = { x: 0, z: 0, y: 0 };
export function stop() {
  input.reset();
  velocity.x = velocity.y = velocity.z = 0;
}
export function step(
  p: Pose,
  v: typeof velocity,
  dt: number,
  dx: number,
  dz: number,
  allowed: (z: number) => boolean,
) {
  const g = 1 - Math.exp(-16 * dt);
  v.x += (dx - v.x) * g;
  v.z += (dz - v.z) * g;
  const x = p.x + v.x * dt,
    z = p.z + v.z * dt;
  const first = floor(x, p.z);
  if (first >= 0 && first - p.y <= 0.17) p.x = x;
  const next = floor(p.x, z);
  if (next >= 0 && next - p.y <= 0.17 && allowed(z)) p.z = z;
  const ground = floor(p.x, p.z);
  v.y -= 19 * dt;
  p.y += v.y * dt;
  if (p.y <= ground) {
    p.y = ground;
    v.y = 0;
  }
  if (Math.hypot(v.x, v.z) > 0.06)
    p.rotation = wrap(
      p.rotation +
        wrap(Math.atan2(v.x, v.z) - p.rotation) * (1 - Math.exp(-16 * dt)),
    );
  if (ground < 0 || !Number.isFinite(p.y) || p.y < -1) {
    Object.assign(p, spawn());
    v.y = 0;
  }
}
// A* on the same oriented collision boxes used by the controller. The guide
// emits steering targets only. It never warps the avatar between waypoints.
export type Point = { x: number; z: number };
export function pathTo(p: Point, goal: Point) {
  type Node = Point & { cost: number; f: number; prev?: Node; id: number };
  const id = (x: number, z: number) =>
    Math.round(x * 2) + Math.round(z * 2) * 1000;
  if (floor(goal.x, goal.z) < 0) return [];
  const head: Node = { ...p, id: id(p.x, p.z), cost: 0, f: 0 };
  const open = [head],
    seen = new Map<number, number>([[head.id, 0]]);
  while (open.length && seen.size < 75000) {
    let best = 0;
    for (let i = 1; i < open.length; i++)
      if (open[i].f < open[best].f) best = i;
    const cur = open[best];
    open[best] = open[open.length - 1];
    open.pop();
    if (cur.cost > seen.get(cur.id)!) continue;
    if (Math.hypot(cur.x - goal.x, cur.z - goal.z) < 0.42) {
      const route: Point[] = [];
      for (let n: Node | undefined = cur; n?.prev; n = n.prev)
        route.push({ x: n.x, z: n.z });
      return route.reverse();
    }
    const h = floor(cur.x, cur.z);
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        const x = cur.x + i * 0.5,
          z = cur.z + j * 0.5,
          k = id(x, z),
          cost = cur.cost + Math.hypot(i, j) * 0.5;
        if ((seen.get(k) ?? Infinity) <= cost) continue;
        const nh = floor(x, z, 0.405),
          mid = floor(x - i * 0.25, z - j * 0.25, 0.35);
        if (nh < 0 || mid < 0 || mid - h > 0.17 || nh - mid > 0.17) continue;
        seen.set(k, cost);
        open.push({
          x,
          z,
          id: k,
          cost,
          prev: cur,
          f: cost + 1.13 * Math.hypot(goal.x - x, goal.z - z),
        });
      }
  }
  return [];
}
export const route: Point[] = [];
export function guideTo(i: number) {
  route.length = 0;
  const target = stations[i]?.trigger;
  if (target) route.push(...pathTo(body, { x: target[0], z: target[2] }));
  return route.length > 0;
}
export function move(dt: number, allowed: (z: number) => boolean) {
  const { x, y, run } = input.read();
  const p = body;
  p.yaw = wrap(p.yaw + input.lookX);
  p.pitch = clamp(p.pitch + input.lookY, -0.08, 0.95);
  p.zoom = clamp(p.zoom + input.zoom, 2.35, 6.8);
  input.lookX = input.lookY = input.zoom = 0;
  if (x || y) route.length = 0;
  if (route.length > 2) {
    const target = route[Math.min(route.length - 1, 4)];
    p.yaw = wrap(
      p.yaw +
        wrap(Math.atan2(target.x - p.x, target.z - p.z) - p.yaw) *
          (1 - Math.exp(-3 * dt)),
    );
  }
  const s = Math.sin(p.yaw),
    c = Math.cos(p.yaw),
    speed = run ? 4.7 : 2.15;
  const startX = p.x,
    startZ = p.z;
  const parts = Math.ceil(dt * 120);
  for (let i = 0; i < parts; i++) {
    let dx = (s * y - c * x) * speed,
      dz = (c * y + s * x) * speed;
    if (route.length) {
      const h = route[0],
        a = h.x - p.x,
        b = h.z - p.z,
        d = Math.hypot(a, b);
      if (d < 0.225) route.shift();
      if (d > 0.01) {
        dx = (a / d) * 3.35;
        dz = (b / d) * 3.35;
      }
    }
    step(p, velocity, dt / parts, dx, dz, allowed);
  }
  return Math.hypot(p.x - startX, p.z - startZ) / dt;
}
