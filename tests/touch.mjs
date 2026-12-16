import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import {
  chrome,
  prepare,
  launch,
  button,
  record,
  metrics,
  bank,
} from "./support.mjs";
const b = await chrome();
const log = { passed: [], errors: [], warnings: [] };
try {
  const p = await prepare(b, log, 390, 844, true);
  const tap = (name) => button(p, name).tap();
  const wait = (ms) => p.waitForTimeout(ms);
  await launch(p, "female");
  await p.keyboard.down("Shift");
  await p.keyboard.down("a");
  await p.waitForFunction(
    () => JSON.parse(document.querySelector("canvas").dataset.metrics).x > 3.1,
  );
  await wait(420);
  const m = await metrics(p);
  await wait(520);
  const n = await metrics(p);
  assert(m.x < 3.18 && m.x > 3.1);
  assert.equal(m.x, n.x);
  assert.equal(n.clip, "Idle_Loop");
  await p.keyboard.up("a");
  await p.keyboard.up("Shift");
  log.wallX = n.x;
  log.passed.push("Female stops at the obstacle");
  await tap("Jeda");
  await tap("Kembali ke titik awal");
  await p.locator("#waypoint").tap();
  await tap("Selesai baca");
  await p.locator("#interact").tap();
  await tap("Selesai baca");
  await p.locator("#waypoint").tap();
  await tap("Lanjut ke soal");
  assert.equal(await p.locator(".quiz-prompt").innerText(), "1. " + bank[0].q);
  const wrong = bank[0].options.find((t) => t !== bank[0].correct);
  await p.locator(".quiz-option").getByText(wrong, { exact: true }).tap();
  await tap("Periksa jawaban");
  assert.equal((await record(p)).progress.total, 0);
  assert(
    (await p.locator(".quiz-feedback").textContent()).includes(bank[0].explain),
  );
  await tap("Lanjutkan");
  await p
    .locator(".quiz-option")
    .getByText(bank[1].correct, { exact: true })
    .tap();
  await tap("Periksa jawaban");
  assert.equal((await record(p)).progress.total, 4);
  log.passed.push(
    "Tap waypoint, revisit, wrong answer feedback, correct answer",
  );
  await tap("Menu soal");
  await p.locator(".question-index button").nth(20).tap();
  await tap("Lanjut ke soal");
  await p.locator(".quiz-paper textarea").first().fill("4+5=9");
  await tap("Next");
  await tap("Next");
  const saved = await record(p);
  assert.deepEqual(saved.progress.totals, [4, 0, 2, 0]);
  assert.equal(saved.progress.total, 6);
  log.passed.push("Partial U1, empty U2");
  assert.deepEqual(log.errors, []);
} catch (e) {
  log.failure = String(e);
  throw e;
} finally {
  await b.close();
  writeFileSync("documentation/touch.json", JSON.stringify(log, null, 2));
  console.log(log);
}
