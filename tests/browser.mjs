import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import {
  chrome,
  prepare,
  launch,
  metrics,
  record,
  button,
  identity,
  bank,
  cards,
  snap,
  user,
} from "./support.mjs";
const browser = await chrome();
const log = { passed: {}, errors: [], warnings: [] };
const pass = (k, v = true) => {
  log.passed[k] = v;
  console.log(k);
};
const p = await prepare(browser, log);
const btn = (name) => button(p, name).click(),
  wait = (ms) => p.waitForTimeout(ms);
const saved = async () => (await record(p)).progress;
const examples = [
  [
    "4 + 5 = 9\n9 x 50.000 = 450.000\n450000 / 100000 = 4,5",
    "4,5 km",
    "450.000 : 100.000 = 4,5",
    "4.5 cm",
  ],
  [
    "30 : 5 = 6\n6 x 8 = 48",
    "48 rengginang",
    "20 : 5 = 4\n4 x 8 = 32",
    "32 ikat",
  ],
];
async function answer(i) {
  const q = bank[i];
  await p.waitForSelector(".quiz-prompt");
  assert.equal(
    (await p.locator(".quiz-prompt").textContent()).trim(),
    q.id + ". " + q.q,
  );
  assert.equal(await p.locator(".quiz-feedback").count(), 0);
  if (i < 15) {
    const choices = await p
      .locator(".quiz-option span:last-child")
      .allTextContents();
    assert.deepEqual([...choices].sort(), [...q.options].sort());
    await p.locator(".quiz-option").nth(choices.indexOf(q.correct)).click();
  } else if (i < 20) await p.locator(".quiz-input").fill(q.correct);
  else
    for (const [n, val] of examples[i - 20].entries())
      await p.locator(".quiz-input").nth(n).fill(val);
  if (i < 20) {
    await btn("Periksa jawaban");
    assert((await p.locator(".quiz-feedback").innerText()).includes(q.explain));
    if (i < 15) assert(await p.locator(".quiz-option").first().isDisabled());
    await btn("Lanjutkan");
  } else await btn("Next");
  const d = await saved();
  assert.equal(d.total, i < 20 ? (i + 1) * 4 : i === 20 ? 90 : 100);
}
async function swap(gender) {
  const before = await record(p);
  await btn("Ganti tokoh");
  await btn(gender === "male" ? "Laki-laki" : "Perempuan");
  await p.waitForSelector("#waypoint");
  await p.waitForFunction(
    (g) =>
      JSON.parse(document.querySelector("canvas").dataset.metrics).avatar === g,
    gender,
  );
  const after = await record(p);
  assert.equal(after.student.id, before.student.id);
  assert.equal(after.progress.avatar, gender);
  assert.equal((await metrics(p)).actor, 1);
  for (const k of [
    "pose",
    "answers",
    "total",
    "rank",
    "visited",
    "read",
    "drafts",
  ])
    assert.deepEqual(before.progress[k], after.progress[k], k);
}
async function travel(i) {
  console.log("walking", i + 1);
  await p.locator("#waypoint").click();
  await p.waitForSelector("[role=dialog] h2", { timeout: 45000 });
  const card = p.locator("[role=dialog]");
  assert.equal(await card.count(), 1);
  assert.equal(await card.locator("h2").textContent(), cards[i].title);
  const text = await card.textContent();
  for (const para of cards[i].text) assert(text.includes(para));
  const a = await metrics(p);
  await p.keyboard.down("w");
  await wait(250);
  await p.keyboard.up("w");
  const b = await metrics(p);
  assert.equal(a.x, b.x);
  assert.equal(a.z, b.z);
  assert((await saved()).visited.includes(i));
}
try {
  await snap(p, "01-lobi");
  assert.equal(
    await p.getByRole("group", { name: "Pilih karakter" }).count(),
    1,
  );
  assert.equal(await p.locator(".student-choice button").count(), 2);
  const preview = p.locator(".student-avatar img:visible");
  assert.equal(await preview.getAttribute("src"), "/illustrations/male.webp");
  await btn("Perempuan");
  assert.equal(await preview.getAttribute("src"), "/illustrations/female.webp");
  await btn("Laki-laki");
  const fields = await p
    .locator(
      ".student-choice,.student-avatar,#student-name,#student-class,.student-form .lobby-primary",
    )
    .evaluateAll((list) => list.map((e) => e.getBoundingClientRect().top));
  assert(fields.every((top, i) => i === 0 || fields[i - 1] < top));
  assert(
    (await p.locator(".student-greeting").innerText()).includes(
      "Sugeng Rawuh!",
    ),
  );
  await p.locator("#student-name").fill("  ");
  await btn("Mulai Perjalanan");
  assert.equal(await p.locator("input[aria-invalid=true]").count(), 2);
  assert.equal(await p.locator("canvas").count(), 0);
  await identity(p);
  await p.locator("#student-class").fill("bukan kelas");
  await btn("Mulai Perjalanan");
  assert.equal(await p.locator("[aria-invalid=true]").count(), 1);
  await identity(p);
  await p.waitForFunction(() =>
    document
      .querySelector(".student-greeting")
      .innerText.includes("Halo, Siswa Uji!"),
  );
  await snap(p, "01b-identitas");
  pass("A");
  const m = await launch(p);
  assert.equal(m.avatar, "male");
  await snap(p, "02-desktop");
  const who = (await record(p)).student;
  assert.equal(who.name, user);
  assert.equal(who.classroom, "VI A");
  pass("B", m);
  await p.keyboard.down("w");
  await wait(450);
  await p.keyboard.up("w");
  await wait(250);
  assert((await metrics(p)).z > m.z);
  await travel(0);
  await btn("Selesai baca");
  await p.waitForSelector("#interact");
  await p.keyboard.press("e");
  await p.waitForSelector("[role=dialog] h2");
  await btn("Tutup");
  await p.waitForTimeout(350);
  assert.equal(await p.locator("[role=dialog]").count(), 0);
  const rounds = [
    [],
    [0, 1, 2, 3, 4],
    [5, 6, 7, 8, 9],
    [],
    [10],
    [11, 12],
    [13, 14],
  ];
  for (let i = 1; i < 7; i++) {
    await travel(i);
    if (i === 2) await snap(p, "05-materi");
    if (!rounds[i].length) {
      await btn("Selesai baca");
      continue;
    }
    await btn("Lanjut ke soal");
    for (const j of rounds[i]) await answer(j);
    if (i === 1) {
      await swap("female");
      await swap("male");
      await swap("female");
      pass("D", { changes: 3, score: (await saved()).total });
    }
  }
  assert.equal((await saved()).read.length, 7);
  assert.equal((await saved()).visited.length, 7);
  pass("E");
  for (let i = 15; i < 22; i++) await answer(i);
  const result = p.locator(".quiz-result-page");
  await result.waitFor();
  const text = await result.innerText();
  for (const word of [
    user,
    "VI A",
    "Perempuan",
    "100",
    "Sangat Baik",
    "Juru Peta Keraton",
    "22/22",
  ])
    assert(text.includes(word), word);
  const d = await saved();
  assert.deepEqual(d.totals, [60, 20, 10, 10]);
  pass("F", { scores: d.totals, rank: d.rank });
  await p.setViewportSize({ width: 1440, height: 1000 });
  await wait(300);
  await snap(p, "06-hasil");
  await btn("Kembali ke Menu Soal");
  await p.locator(".question-index button").first().click();
  assert(await p.locator(".quiz-option").first().isDisabled());
  await btn("Menu soal");
  await btn("Skor 100/100");
  await btn("Kembali ke Menu Utama");
  await p.waitForSelector(".lobby-page");
  pass("G");
  const prev = await record(p);
  await p.reload();
  await p.waitForSelector("#student-name");
  assert.equal(await p.locator("#student-name").inputValue(), user);
  assert.equal(
    await button(p, "Perempuan").getAttribute("aria-pressed"),
    "true",
  );
  await launch(p);
  await btn("Lobi");
  const next = await record(p);
  for (const k of [
    "pose",
    "zone",
    "visited",
    "read",
    "avatar",
    "answers",
    "total",
    "order",
    "quality",
    "rank",
  ])
    assert.deepEqual(prev.progress[k], next.progress[k], k);
  assert.equal(prev.student.id, next.student.id);
  pass("H", { total: next.progress.total, pose: next.progress.pose });
  await btn("Ganti siswa");
  p.once("dialog", (d) => d.accept());
  await btn("Siswa baru");
  await p.waitForFunction(
    () => document.querySelector("#student-name").value === "",
  );
  await p.locator("#student-name").fill("Uji Kedua");
  await p.locator("#student-class").fill("6B");
  await btn("Latihan soal");
  assert.equal((await saved()).total, 0);
  assert.equal((await saved()).visited.length, 0);
  assert.notEqual((await record(p)).student.id, who.id);
  await btn("Ke lobi");
  await btn("Ganti siswa");
  p.once("dialog", (d) => d.accept());
  await p.locator(".student-row").filter({ hasText: user }).click();
  assert.equal((await saved()).total, 100);
  pass("Shared device");
  assert.deepEqual(log.errors, []);
} catch (e) {
  log.failure = String(e);
  console.error(e);
  await p.screenshot({ path: ".qa/desktop-error.png" });
  process.exitCode = 1;
} finally {
  await browser.close();
  writeFileSync("documentation/desktop.json", JSON.stringify(log, null, 2));
}
