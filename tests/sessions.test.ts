import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { spawn, zones } from "../src/game/physics";
import { bank, report } from "../src/game/lesson";
import { MCQ_QUESTIONS } from "../src/data/questions";
import {
  avatarOK,
  nameOK,
  classOK,
  normalize,
  readLegacy,
  siteKey,
  loadStudents,
  prefix,
  activeKey,
} from "../src/store/students";
import { fresh, saveKey } from "../src/store/save";
import {
  get,
  register,
  switchAvatar,
  switchStudent,
  deleteStudent,
  set,
  edit,
  submit,
  update,
} from "../src/store/useGameStore";
function storage() {
  const rows = new Map<string, string>();
  return {
    get length() {
      return rows.size;
    },
    clear: () => rows.clear(),
    getItem: (k: string) => rows.get(k) ?? null,
    setItem: (k: string, v: string) => {
      rows.set(k, v);
    },
    key: (n: number) => [...rows.keys()][n] ?? null,
    removeItem: (k: string) => {
      rows.delete(k);
    },
  } as Storage;
}
test("Identitas, satu nama, tanda baca dan kelas", () => {
  for (const s of [
    " Sari ",
    "M. Ma'ruf",
    "Dwi-Ayu",
    "Ni Luh Éka",
    "Nur ‘Aini".replace("‘", "’"),
  ])
    assert(nameOK(normalize(s)));
  for (const s of [" ", "--", "123", "<b>A</b>", "a".repeat(81)])
    assert(!nameOK(normalize(s)));
  for (const s of [
    "6A",
    "6B",
    "VI A",
    "VI B",
    "6",
    "XII IPA 2",
    "Kelas 6-A",
    "7.1",
    "IVB",
  ])
    assert(classOK(s), s);
  for (const s of ["", "0", "13", "invalid", "6@", "99A", "--", "A"])
    assert(!classOK(s), s);
  assert(!avatarOK("other"));
});
test("Kunci situs lama dan pilihan di bank v02 sama", () => {
  for (const [i, q] of MCQ_QUESTIONS.entries()) {
    assert.deepEqual(
      q.options.map((o) => o.text),
      bank[i].options,
    );
    assert.equal(
      q.options.find((o) => o.id === q.correctOptionId)?.text,
      bank[i].correct,
    );
  }
  const data = readLegacy(
    siteKey,
    JSON.stringify({
      version: 0,
      state: {
        visitedPoints: [1, 3],
        selectedAvatarId: "putri-kebaya",
        mcqAnswers: { q1: "C" },
        shortAnswers: { q16: "2:5" },
        essayAnswers: { u1: { u1a: { steps: "4+5=9", result: "4,5 km" } } },
      },
    }),
  ).data;
  assert.equal(data.avatar, "female");
  assert.deepEqual(data.visited, [0, 2]);
  assert.equal(report(data.answers).total, 8);
  assert.equal(data.drafts[20][0], "4+5=9");
});
test("Prototipe hanya ditawarkan untuk impor. Versi asing dan data rusak tetap utuh", () => {
  const db = storage();
  const raw = JSON.stringify({
    ...fresh(),
    answers: { 0: [bank[0].correct] },
    pose: spawn(),
    total: 99,
  });
  db.setItem(saveKey, raw);
  db.setItem(siteKey, "{");
  db.setItem(prefix + "x", '{"version":3}');
  const s = loadStudents(db);
  assert(s.notice);
  assert.equal(s.student, null);
  assert.deepEqual(s.data.answers, {});
  assert.equal(report(s.imports[0].snapshot.data.answers).total, 4);
  assert.equal(db.getItem(saveKey), raw);
  assert.equal(db.length, 3);
});
test("Ganti siswa, ganti avatar dan pemulihan draf terpisah", () => {
  const db = storage();
  Object.defineProperty(globalThis, "window", {
    value: { localStorage: db },
    configurable: true,
  });
  try {
    assert(!register(" ", "6B", "male"));
    register("Uji", "VI B", "male");
    const first = get().student!.id;
    edit(0, 0, bank[0].correct);
    submit(0);
    edit(16, 0, "1050");
    update({ quality: "Low" });
    switchAvatar("female");
    assert.equal(get().student!.id, first);
    assert.equal(loadStudents(db).data.quality, "Low");
    switchStudent("");
    register("Uji", "VI B", "female");
    const second = get().student!.id;
    assert.notEqual(first, second);
    assert.equal(report(get().data.answers).total, 0);
    assert.deepEqual(get().data.drafts, {});
    switchStudent(first);
    const restored = loadStudents(db);
    assert.equal(restored.data.drafts[16][0], "1050");
    assert.equal(restored.data.avatar, "female");
    assert.equal(report(restored.data.answers).total, 4);
    assert.equal(db.getItem(activeKey), first);
  } finally {
    Reflect.deleteProperty(globalThis, "window");
  }
});
test("Nama saja cukup untuk membuat dan memulihkan sesi", () => {
  const db = storage();
  Object.defineProperty(globalThis, "window", { value: { localStorage: db }, configurable: true });
  try {
    assert(register("Ayu", "", "female"));
    assert.equal(get().student?.classroom, "");
    assert.equal(get().student?.name, "Ayu");
    assert.equal(loadStudents(db).student?.name, "Ayu");
  } finally {
    Reflect.deleteProperty(globalThis, "window");
  }
});
test("Hapus sesi hanya menghapus pemain yang dipilih dan mereset sesi aktif", () => {
  const db = storage();
  Object.defineProperty(globalThis, "window", { value: { localStorage: db }, configurable: true });
  try {
    set({ student: null, profiles: {}, data: fresh(), active: false, page: "lobby" });
    assert(register("Satu", "", "male"));
    const first = get().student!.id;
    assert(register("Dua", "", "female"));
    const second = get().student!.id;
    assert(deleteStudent(first));
    assert.equal(db.getItem(prefix + first), null);
    assert.equal(get().student?.id, second);
    assert.equal(db.getItem(activeKey), second);
    assert(!deleteStudent(first));
    assert(deleteStudent(second));
    assert.equal(get().student, null);
    assert.equal(db.getItem(prefix + second), null);
    assert.equal(db.getItem(activeKey), null);
    assert.deepEqual(loadStudents(db).profiles, {});
  } finally {
    Reflect.deleteProperty(globalThis, "window");
  }
});

test("Tujuh berkas lingkungan dan 33 tekstur lokal tersedia", () => {
  const paths = new Set();
  for (const zone of zones) {
    const b = readFileSync("public/models/environments/" + zone.id + ".glb");
    assert.equal(b.readUInt32LE(8), b.length);
    const json = JSON.parse(b.toString("utf8", 20, 20 + b.readUInt32LE(12)));
    for (const img of json.images ?? []) {
      assert(/^textures\/[\w.-]+$/.test(img.uri), img.uri);
      assert(existsSync("public/models/environments/" + img.uri));
      paths.add(img.uri);
    }
  }
  assert.equal(paths.size, 33);
});
