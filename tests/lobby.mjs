import { chromium, firefox, webkit } from "playwright";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import {
  base,
  button,
  prepare,
  identity,
  record,
  bank,
  cards,
  launch,
  metrics,
} from "./support.mjs";
const log = { errors: [], warnings: [], passed: {}, engines: {} };
const site = "dhawuh-ngarsa-dalem-storage-v1";
const proto = "dhawuh.playable";
async function modules(p) {
  const click = (name) => button(p, name).click();
  await click("Cara bermain");
  await click("Mulai Perjalanan");
  await p.waitForSelector("#student-name[aria-invalid=true]");
  assert.equal(await p.locator("canvas").count(), 0);
  await identity(p);
  await click("Cara bermain");
  assert(
    (await p.locator(".keraton-card").innerText()).includes("stik analog"),
  );
  await click("Kembali ke Menu Utama");
  await click("Latihan soal");
  await click("Ke lobi");
  await click("Materi belajar");
  for (let i = 0; i < 7; i++) {
    await p.locator(".lobby-lesson-list button").nth(i).click();
    assert.equal(
      await p.locator("[role=dialog] h2").textContent(),
      cards[i].title,
    );
    await click("Selesai baca");
  }
  const d = (await record(p)).progress;
  assert.equal(d.read.length, 7);
  assert.deepEqual(d.visited, []);
  for (const text of ["Rangkuman", "Glosarium", "Biodata penyusun"]) {
    await click(text);
    assert(
      (await p.locator(".keraton-card").innerText())
        .toLowerCase()
        .includes(text.toLowerCase()),
    );
    await click("Kembali ke Menu Utama");
  }
  log.passed.K = { topics: 6, cards: 7, others: 5 };
  await click("Latihan soal");
  await p.locator(".question-index button").nth(15).click();
  await p.locator(".quiz-input").fill("2:5");
  await p.reload();
  await click("Latihan soal");
  await p.locator(".question-index button").nth(15).click();
  assert.equal(await p.locator(".quiz-input").inputValue(), "2:5");
  await click("Periksa jawaban");
  assert.equal((await record(p)).progress.total, 4);
  await click("Menu soal");
  p.once("dialog", (d) => d.dismiss());
  await click("Ulangi");
  assert.equal((await record(p)).progress.total, 4);
  p.once("dialog", (d) => d.accept());
  await click("Ulangi");
  assert.equal((await record(p)).progress.total, 0);
  log.passed.draftReset = true;
  await click("Ke lobi");
  await click("Cara bermain");
  await click("Mulai Perjalanan");
  await p.waitForSelector("#waypoint", { timeout: 30000 });
  assert.equal((await metrics(p)).avatar, "male");
  log.passed.startFromHelp = true;
}
async function migration(b) {
  const p = await prepare(b, log);
  const siteData = JSON.stringify({
    version: 0,
    state: {
      selectedAvatarId: "putri-kebaya",
      visitedPoints: [1, 2],
      mcqAnswers: { q1: "C" },
      shortAnswers: { q16: "2:5" },
    },
  });
  const legacy = JSON.stringify({
    version: 1,
    entered: true,
    avatar: "male",
    quality: "Low",
    read: [0],
    visited: [0],
    answers: { 0: ["3 : 2"] },
    drafts: { 15: ["2:5"] },
    order: Array.from({ length: 15 }, () => [0, 1, 2, 3]),
    pose: { x: 0, y: 0, z: -15, yaw: 0, pitch: 0.23, zoom: 4.1, rotation: 0 },
  });
  await p.evaluate(
    ([a, aa, b, bb]) => {
      localStorage.setItem(a, aa);
      localStorage.setItem(b, bb);
    },
    [site, siteData, proto, legacy],
  );
  await p.reload();
  await p.waitForSelector(".import-label");
  assert.equal(await p.locator("select").inputValue(), "");
  await identity(p);
  await button(p, "Latihan soal").click();
  assert.equal((await record(p)).progress.total, 0);
  for (const [key, score] of [
    [site, 8],
    [proto, 4],
  ]) {
    await button(p, "Ke lobi").click();
    await button(p, "Ganti siswa").click();
    p.once("dialog", (d) => d.accept());
    await button(p, "Siswa baru").click();
    await identity(p);
    await p.locator("select").selectOption(key);
    p.once("dialog", (d) => d.dismiss());
    await button(p, "Latihan soal").click();
    assert.equal(await record(p), null);
    p.once("dialog", (d) => d.accept());
    await button(p, "Latihan soal").click();
    const value = await record(p);
    assert.equal(value.student.source, key);
    assert.equal(value.progress.total, score);
    if (key === proto) {
      assert.equal(value.progress.pose.z, -15);
      assert.equal(value.progress.drafts[15][0], "2:5");
    }
  }
  assert.deepEqual(
    await p.evaluate(
      (keys) => keys.map((k) => localStorage.getItem(k)),
      [site, proto],
    ),
    [siteData, legacy],
  );
  log.passed.imports = true;
  await p.close();
}
async function engine(b, name) {
  const p = await prepare(b, log, 1024, 768);
  await identity(p, "female");
  await button(p, "Latihan soal").click();
  await p.locator(".question-index button").first().click();
  await button(p, "Lanjut ke soal").click();
  await p.locator(".quiz-option").filter({ hasText: bank[0].correct }).click();
  await button(p, "Periksa jawaban").click();
  assert.equal((await record(p)).progress.total, 4);
  await button(p, "Menu soal").click();
  await button(p, "Ke lobi").click();
  const webgl = await p.evaluate(
    () => !!document.createElement("canvas").getContext("webgl2"),
  );
  log.engines[name] = { version: b.version(), quiz: 4, webgl };
  if (webgl) {
    await launch(p, "female");
    await p.keyboard.down("w");
    await p.waitForTimeout(1000);
    await p.keyboard.up("w");
    assert((await metrics(p)).z > -21);
    log.engines[name].moved = true;
  } else {
    await p.locator(".student-form .lobby-primary").click();
    await p.waitForSelector(".loading[role=alert]");
    await button(p, "Menu Utama").click();
    log.engines[name].fallback = true;
  }
  await p.close();
}
for (const [name, engineType] of Object.entries({
  chromium,
  firefox,
  webkit,
})) {
  let b;
  try {
    b = await engineType.launch({
      headless: true,
      ...(name === "chromium" ? { channel: "chrome" } : {}),
    });
    if (name === "chromium") {
      const p = await prepare(b, log);
      await modules(p);
      await p.close();
      await migration(b);
      const q = await b.newPage();
      await q.goto(base + "/uji-rute");
      await q.reload();
      await q.waitForSelector("#student-name");
      log.passed.route = true;
      await q.close();
    }
    await engine(b, name);
    console.log(name, log.engines[name]);
  } catch (e) {
    log.errors.push(name + " " + String(e));
    console.error(name, e);
  } finally {
    await b?.close();
    writeFileSync("documentation/lobby.json", JSON.stringify(log, null, 2));
  }
}
assert.deepEqual(log.errors, []);
