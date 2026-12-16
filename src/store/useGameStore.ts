import { create } from "zustand";
import { initialLanguage, languageKey, onboarding, type Language } from "./locale";
import { bank, lessons, report } from "../game/lesson";
import { body, spawn, zone, stop, route, stations } from "../game/physics";
import {
  fresh,
  valid,
  restore,
  type Page,
  type Save,
  type Avatar,
} from "./save";
import {
  activeKey,
  loadStudents,
  nameOK,
  classOK,
  avatarOK,
  normalize,
  newStudent,
  type Legacy,
  type RecordV2,
  type Student,
} from "./students";
export { modes, type Mode, type Avatar } from "./save";
const initial = loadStudents();
Object.assign(body, initial.pose);
type UI = {
  language: Language;
  student: Student | null;
  profiles: Record<string, RecordV2>;
  imports: Legacy[];
  mode: "world" | "section" | "all";
  data: Save;
  active: boolean;
  page: Page;
  i: number;
  near: number;
  target: number;
  ready: boolean;
  loading: string;
  error: string;
  notice: string;
  returnTo: number;
  effective: number;
  guide: boolean;
};
export const useGame = create<UI>(() => ({
  language: initialLanguage(),
  student: initial.student,
  profiles: initial.profiles,
  imports: initial.imports,
  mode: "world",
  data: initial.data,
  active: false,
  page: "lobby",
  i: 0,
  near: -1,
  target: -1,
  ready: false,
  loading: "Memuat model dan halaman Keraton…",
  error: "",
  notice: initial.notice,
  returnTo: -1,
  effective: 1,
  guide: false,
}));
export const set = useGame.setState,
  get = useGame.getState;
export const useGameStore = useGame;
export function setLanguage(language: Language) {
  set({ language });
  document.documentElement.lang = language === "jv" ? "jv" : language;
  try { localStorage.setItem(languageKey, language); } catch { /* keep in memory */ }
  const student = get().student;
  if (student) {
    set({ student: { ...student, language } });
    persist();
  }
}
let lastSave = "";
export function persist() {
  const { student, data } = get();
  if (!student) return;
  const record: RecordV2 = {
    version: 2,
    student,
    progress: {
      ...data,
      pose: { ...body },
      ...report(data.answers),
      zone: zone(body.z),
    },
  };
  const serialized = JSON.stringify(record);
  if (serialized === lastSave) return;
  // Keep a snapshot even in private windows with storage disabled.
  set({ profiles: { ...get().profiles, [student.id]: record } });
  try {
    window.localStorage.setItem(student.progressRef, serialized);
    lastSave = serialized;
  } catch {
    set({
      notice:
        "Progres terbaru hanya tersimpan di tab ini. Penyimpanan lokal tidak tersedia atau penuh.",
    });
  }
}
function select(id: string) {
  try {
    if (id) window.localStorage.setItem(activeKey, id);
    else window.localStorage.removeItem(activeKey);
  } catch {
    set({ notice: "Sesi ini hanya tersedia di tab ini." });
  }
}
function activate(
  student: Student | null,
  snapshot: ReturnType<typeof restore>,
) {
  halt();
  Object.assign(body, snapshot.pose);
  set({
    student,
    data: snapshot.data,
    target: -1,
    near: -1,
    returnTo: -1,
    mode: "world",
    page: "lobby",
    i: 0,
    active: false,
    ready: false,
    error: "",
    notice: snapshot.notice,
  });
  persist();
  select(student?.id ?? "");
}
export function switchStudent(id: string) {
  persist();
  const selected = get().profiles[id];
  if (!id) activate(null, restore(null));
  else if (selected)
    activate(selected.student, restore(JSON.stringify(selected.progress)));
}
export function deleteStudent(id: string) {
  const selected = get().profiles[id];
  if (!selected) return false;
  const active = get().student?.id === id;
  if (!active) persist();
  try {
    window.localStorage.removeItem(selected.student.progressRef);
  } catch {
    set({ notice: onboarding(get().language).removeFailed });
    return false;
  }
  const profiles = { ...get().profiles };
  delete profiles[id];
  set({ profiles });
  if (active) activate(null, restore(null));
  return true;
}
export function register(
  rawName: string,
  rawClass: string,
  avatar: Avatar,
  source = "",
) {
  const name = normalize(rawName),
    classroom = normalize(rawClass);
  if (!nameOK(name) || (classroom && !classOK(classroom)) || !avatarOK(avatar)) return false;
  const { student, imports } = get();
  if (student?.name === name) {
    update({ avatar });
    return true;
  }
  const legacy = imports.find((l) => l.key === source);
  if (source && !legacy) return false;
  persist();
  const clean = legacy?.snapshot ?? restore(null);
  clean.data.avatar = avatar;
  activate({ ...newStudent(name, classroom, source || undefined), language: get().language }, clean);
  if (source) set({ imports: imports.filter((l) => l.key !== source) });
  return true;
}
export function switchAvatar(avatar: Avatar) {
  if (!avatarOK(avatar)) return;
  if (get().data.avatar !== avatar) {
    halt();
    set({ ready: false });
    update({ avatar });
  }
  close();
}
export function resetQuiz() {
  const language = get().language;
  if (
    !window.confirm(
      language === "en" ? "Restart this player's practice? Answers and scores will be cleared; lessons and position will stay saved." : language === "jv" ? "Baleni gladhen iki? Kabeh wangsulan lan biji bakal dibusak. Materi lan posisi tetep kasimpen." : "Ulangi latihan untuk siswa ini? Semua jawaban dan skor siswa ini akan dihapus. Materi dan posisi tetap tersimpan.",
    )
  )
    return;
  update({ answers: {}, drafts: {}, order: fresh().order });
  show("menu");
}
export function update(diff: Partial<Save>) {
  set({ data: { ...get().data, ...diff } });
  persist();
}
export function halt() {
  stop();
  route.length = 0;
  if (get().guide) set({ guide: false });
}
export function show(page: Page, i = 0) {
  halt();
  set({ page, i, returnTo: -1 });
  persist();
}
export function close() {
  show(get().active ? "play" : "lobby");
}
export function start() {
  if (!get().student || get().active) return;
  update({ entered: true });
  set({ active: true, ready: false, error: "", page: "play", mode: "world" });
  halt();
}
export function lobby() {
  show("lobby");
  set({ active: false, ready: false, near: -1, target: -1, error: "" });
}
export function rescue() {
  halt();
  Object.assign(body, spawn());
  set({ near: -1, target: -1 });
  close();
}
export function fail(e: unknown) {
  halt();
  persist();
  set({ error: e instanceof Error ? e.message : String(e), ready: false });
}
export function openCard(i: number, visit = false, returnTo = -1) {
  if (!valid(i)) {
    set({ notice: "Titik ini tidak tersedia." });
    return;
  }
  if (visit) set({ mode: "world" });
  if (visit && !get().data.visited.includes(i))
    update({ visited: [...get().data.visited, i] });
  show("card", i);
  set({ returnTo });
}
export function required(i: number) {
  return i < 15
    ? lessons.findIndex((l) => l.includes(i))
    : i < 20
      ? [1, 2, 5, 5, 6][i - 15]
      : i === 20
        ? 4
        : 2;
}
export function question(i: number) {
  if (!get().student) return lobby();
  if (!bank[i]) return show("menu");
  const k = required(i);
  if (!get().data.read.includes(k) && !get().data.answers[i])
    return openCard(k, false, i);
  show("quiz", i);
}
export function read(startQuiz: boolean) {
  const { i, returnTo, data } = get();
  if (!valid(i)) return;
  if (!data.read.includes(i)) update({ read: [...data.read, i] });
  set({ target: -1 });
  const q =
    returnTo >= 0
      ? returnTo
      : (lessons[i].find((j) => !data.answers[j]) ?? lessons[i][0]);
  if (startQuiz && q !== undefined) question(q);
  else if (startQuiz && i === 6) question(15);
  else close();
}
export const blank = (i: number): string[] => Array(i < 20 ? 1 : 4).fill("");
export function edit(i: number, n: number, t: string) {
  const { answers, drafts } = get().data;
  if (
    !get().student ||
    !bank[i] ||
    answers[i] ||
    n < 0 ||
    n >= blank(i).length ||
    t.length > 650
  )
    return;
  const a = [...(drafts[i] ?? blank(i))];
  a[n] = t;
  update({ drafts: { ...drafts, [i]: a } });
}
export function submit(i: number) {
  const { answers, drafts } = get().data;
  const a = drafts[i] ?? blank(i);
  if (
    !get().student ||
    answers[i] ||
    !bank[i] ||
    (i < 15 && !bank[i].options.includes(a[0])) ||
    (i < 20 && !a[0].trim())
  )
    return false;
  const copy = { ...drafts };
  delete copy[i];
  update({ answers: { ...answers, [i]: [...a] }, drafts: copy });
  if (i >= 20 && !a.some((v) => v.trim())) advance(i);
  return true;
}
export function advance(i: number) {
  const { answers } = get().data;
  const nextOpen = report(answers).next;
  if (i === 21 || nextOpen === -1) return show("results");
  if (i === 20) return show("quiz", 21);
  if (get().mode === "all") return question(nextOpen);
  if (get().mode === "section") {
    const first = Math.floor(i / 5) * 5;
    const open = bank.findIndex(
      (_, j) => j >= first && j < first + 5 && !answers[j],
    );
    return open < 0 ? show("menu") : question(open);
  }
  const group = lessons.find((s) => s.includes(i));
  const next = group?.find((j) => !answers[j]);
  if (next !== undefined) return question(next);
  if (i >= 14) return question(i + 1);
  close();
}
export function destination(state: UI) {
  if (valid(state.target)) return state.target;
  const d = state.data;
  return stations.findIndex(
    (_, i) => !d.read.includes(i) || lessons[i].some((q) => !d.answers[q]),
  );
}
