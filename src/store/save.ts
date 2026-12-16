import { bank, shuffled, type Answers } from "../game/lesson";
import { spawn, floor, stations, wrap, clamp } from "../game/physics";
export const saveKey = "dhawuh.playable";
export const modes = ["Auto", "Low", "Medium", "High"] as const;
export type Mode = (typeof modes)[number];
export type Avatar = "male" | "female";
export type Page =
  | "lobby"
  | "summary"
  | "glossary"
  | "biodata"
  | "how-to-play"
  | "play"
  | "pause"
  | "avatar"
  | "list"
  | "card"
  | "quiz"
  | "menu"
  | "results";
export const fresh = () => ({
  version: 1,
  avatar: "male" as Avatar,
  quality: "Auto" as Mode,
  entered: false,
  visited: [] as number[],
  read: [] as number[],
  answers: {} as Answers,
  drafts: {} as Answers,
  order: bank.slice(0, 15).map(shuffled),
});
export type Save = ReturnType<typeof fresh>;
export const valid = (i: number) =>
  Number.isInteger(i) && i >= 0 && i < stations.length;
export function restore(raw: string | null) {
  const data = fresh(),
    pose = spawn();
  try {
    if (raw === null) return { data, pose, notice: "" };
    const v = JSON.parse(raw);
    if (
      v?.version !== 1 ||
      !Array.isArray(v.order) ||
      v.order.length !== 15 ||
      !v.order.every(
        (a: unknown) =>
          Array.isArray(a) &&
          a.length === 4 &&
          [0, 1, 2, 3].every((i) => a.includes(i)),
      )
    )
      throw Error();
    data.order = v.order;
    if (v.avatar === "female") data.avatar = "female";
    if (modes.includes(v.quality)) data.quality = v.quality;
    data.entered = v.entered === true;
    for (const k of ["read", "visited"] as const)
      if (Array.isArray(v[k]))
        data[k] = Array.from(new Set<number>(v[k].filter(valid)));
    for (let i = 0; i < bank.length; i++)
      for (const k of ["answers", "drafts"] as const) {
        const a = v[k]?.[i];
        if (
          Array.isArray(a) &&
          a.length === (i < 20 ? 1 : 4) &&
          a.every((t) => typeof t === "string" && t.length <= 650) &&
          (i >= 15 || bank[i].options.includes(a[0])) &&
          (i >= 20 || a[0].trim())
        )
          data[k][i] = a;
      }
    if (
      !v.pose ||
      !Object.keys(pose).every((k) => Number.isFinite(v.pose[k])) ||
      floor(v.pose.x, v.pose.z) < 0
    )
      return {
        data,
        pose,
        notice: "Posisi tidak valid. Tokoh kembali ke titik awal.",
      };
    const p = v.pose;
    Object.assign(pose, {
      x: p.x,
      z: p.z,
      y: floor(p.x, p.z),
      yaw: wrap(p.yaw),
      rotation: wrap(p.rotation),
      zoom: clamp(p.zoom, 2.35, 6.8),
      pitch: clamp(p.pitch, -0.08, 0.95),
    });
    return { data, pose, notice: "" };
  } catch {
    return {
      data: fresh(),
      pose: spawn(),
      invalid: true,
      notice: "Data lokal tidak terbaca. Sesi baru tersedia.",
    };
  }
}
