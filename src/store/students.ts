import { fresh, restore, saveKey, type Avatar, type Save } from "./save";
import { spawn, zone } from "../game/physics";
import { bank, report } from "../game/lesson";
import type { Language } from "./locale";

export const prefix = "dhawuh.students.v2.";
export const activeKey = "dhawuh.active.v2";
export const siteKey = "dhawuh-ngarsa-dalem-storage-v1";
export const normalize = (v: string) =>
  v.normalize("NFC").trim().replace(/\s+/gu, " ");
export const nameOK = (v: string) =>
  v.length <= 80 && /\p{L}/u.test(v) && /^[\p{L}\p{M} .’'`-]+$/u.test(v);
export const classOK = (v: string) =>
  v.length <= 24 &&
  /^(?:kelas )?(?:[1-9]|1[0-2]|XII|XI|IX|X|VIII|VII|VI|IV|V|III|II|I)[\p{L}]?(?:[ .-][\p{L}\d]+)*$/iu.test(
    v,
  );
export const avatarOK = (v: unknown): v is Avatar =>
  v === "male" || v === "female";
export type Student = {
  id: string;
  name: string;
  classroom: string;
  language: Language;
  status: "active";
  progressRef: string;
  source?: string;
};
type Snapshot = ReturnType<typeof restore>;
export type RecordV2 = {
  version: 2;
  student: Student;
  progress: Save & { pose: Snapshot["pose"]; zone: number } & ReturnType<
      typeof report
    >;
};
export type Legacy = { key: string; snapshot: Snapshot };

export function readLegacy(key: string, raw: string): Snapshot {
  if (key === saveKey) {
    const snapshot = restore(raw);
    if ("invalid" in snapshot) throw Error();
    return snapshot;
  }
  const old = JSON.parse(raw);
  const v = old?.state;
  if (
    key !== siteKey ||
    old?.version !== 0 ||
    !v ||
    !Array.isArray(v.visitedPoints)
  )
    throw Error();
  const data = fresh();
  data.avatar = v.selectedAvatarId === "putri-kebaya" ? "female" : "male";
  data.visited = v.visitedPoints.map((n: number) => n - 1);
  for (let i = 0; i < 15; i++) {
    const choice = v.mcqAnswers?.["q" + (i + 1)];
    if (typeof choice === "string" && /^[A-D]$/.test(choice))
      data.answers[i] = [bank[i].options[choice.charCodeAt(0) - 65]];
  }
  for (let i = 15; i < 20; i++) {
    const text = v.shortAnswers?.["q" + (i + 1)];
    if (typeof text === "string" && text.trim()) data.answers[i] = [text];
  }
  for (const [i, key] of ["u1", "u2"].entries()) {
    const parts = ["a", "b"].flatMap((k) => {
      const p = v.essayAnswers?.[key]?.[key + k];
      return [p?.steps ?? "", p?.result ?? ""];
    });
    if (Number.isFinite(v.essayScores?.[key])) data.answers[20 + i] = parts;
    else if (parts.some(Boolean)) data.drafts[20 + i] = parts;
  }
  return restore(JSON.stringify({ ...data, pose: spawn() }));
}

export function loadStudents(storage?: Storage) {
  const profiles: Record<string, RecordV2> = {};
  const imports: Legacy[] = [];
  let student: Student | null = null;
  let snapshot = restore(null),
    notice = "";
  const warning =
    "Ada simpanan rusak atau versi yang belum didukung. Data asal tetap disimpan.";
  try {
    const db = storage ?? window.localStorage;
    const active = db.getItem(activeKey);
    for (let i = 0; i < db.length; i++) {
      const key = db.key(i)!;
      if (!key.startsWith(prefix)) continue;
      try {
        const saved = JSON.parse(db.getItem(key)!);
        const who = saved?.student;
        if (
          saved.version !== 2 ||
          !who ||
          !/^[a-f0-9-]{32,36}$/i.test(who.id) ||
          prefix + who.id !== key ||
          who.progressRef !== key ||
          typeof who.name !== "string" ||
          !nameOK(normalize(who.name)) ||
          typeof who.classroom !== "string" ||
          (who.classroom !== "" && !classOK(normalize(who.classroom))) ||
          !["id", "jv", "en"].includes(who.language) ||
          !avatarOK(saved.progress?.avatar)
        )
          throw Error();
        const clean = restore(JSON.stringify(saved.progress));
        if ("invalid" in clean) throw Error();
        if (
          JSON.stringify(clean.data.answers) !==
            JSON.stringify(saved.progress.answers) ||
          JSON.stringify(clean.data.drafts) !==
            JSON.stringify(saved.progress.drafts)
        )
          throw Error();
        profiles[who.id] = {
          version: 2,
          student: who,
          progress: {
            ...clean.data,
            pose: clean.pose,
            zone: zone(clean.pose.z),
            ...report(clean.data.answers),
          },
        };
        if (active === who.id) {
          student = who;
          snapshot = clean;
        }
      } catch {
        notice = warning;
      }
    }
    for (const key of [siteKey, saveKey]) {
      const raw = db.getItem(key);
      if (!raw || Object.values(profiles).some((p) => p.student.source === key))
        continue;
      try {
        imports.push({ key, snapshot: readLegacy(key, raw) });
      } catch {
        notice = warning;
      }
    }
    if (!student && imports.length)
      snapshot.data.avatar = imports[0].snapshot.data.avatar;
  } catch {
    notice =
      "Penyimpanan lokal tidak tersedia. Progres hanya bertahan di tab ini.";
  }
  return {
    ...snapshot,
    student,
    profiles,
    imports,
    notice: notice || snapshot.notice,
  };
}
export function newStudent(
  name: string,
  classroom: string,
  source?: string,
): Student {
  const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), (c) =>
    c.toString(16).padStart(2, "0"),
  ).join("");
  return {
    id,
    name,
    classroom,
    language: "id",
    status: "active",
    progressRef: prefix + id,
    source,
  };
}
