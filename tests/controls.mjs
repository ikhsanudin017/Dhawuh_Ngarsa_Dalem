import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import {
  chrome,
  prepare,
  metrics,
  record,
  identity,
  button,
} from "./support.mjs";
const b = await chrome();
const log = { passed: [], errors: [], warnings: [] };
try {
  const p = await prepare(b, log, 390, 844, true);
  await p.addInitScript(() => {
    const Audio = window.Audio;
    window.Audio = class extends Audio {
      constructor(...args) {
        super(...args);
        window.qaSound = this;
      }
    };
  });
  await p.reload();
  await identity(p, "female");
  const wait = (ms) => p.waitForTimeout(ms),
    click = (name) => button(p, name).click();
  await p.locator("#student-name").focus();
  await p.setViewportSize({ width: 390, height: 465 });
  await wait(280);
  assert.equal(await p.locator("#student-name").inputValue(), "Siswa Uji");
  await p.keyboard.press("Enter");
  assert(
    await p
      .locator("#student-class")
      .evaluate((e) => e === document.activeElement),
  );
  await p.setViewportSize({ width: 1366, height: 768 });
  await wait(260);
  await p.locator(".student-form").evaluate((e) => {
    e.requestSubmit();
    e.requestSubmit();
  });
  await p.waitForSelector("#waypoint");
  assert.equal(await p.locator("canvas").count(), 1);
  assert.equal(
    await p.evaluate(
      () =>
        Object.keys(localStorage).filter((k) =>
          k.startsWith("dhawuh.students.v2."),
        ).length,
    ),
    1,
  );
  log.passed.push("Reduced viewport while typing, Enter, duplicate submit");
  await p.waitForFunction(() => window.qaSound?.currentTime > 0);
  assert.equal(await p.evaluate(() => window.qaSound.loop), true);
  await p.keyboard.press("Escape");
  await click("Matikan gamelan");
  assert(await p.evaluate(() => window.qaSound.paused));
  await click("Nyalakan gamelan");
  await p.waitForFunction(() => !window.qaSound.paused);
  await p.keyboard.press("Escape");
  log.passed.push("Music playback, pause menu and toggle");
  await p.waitForSelector("#waypoint");
  for (const key of [
    "a",
    "ArrowRight",
    "s",
    "ArrowUp",
    "d",
    "ArrowLeft",
    "w",
    "ArrowDown",
  ]) {
    const prev = await metrics(p);
    await p.keyboard.down(key);
    await wait(400);
    const now = await metrics(p);
    await p.keyboard.up(key);
    assert.equal(now.clip, "Walk_Loop");
    const dir = ["a", "ArrowLeft"].includes(key)
      ? now.x - prev.x
      : ["d", "ArrowRight"].includes(key)
        ? prev.x - now.x
        : ["w", "ArrowUp"].includes(key)
          ? now.z - prev.z
          : prev.z - now.z;
    assert(dir > 0.12, key + " direction");
    await wait(420);
  }
  log.passed.push("Female walk, WASD, all four arrows");
  await p.keyboard.down("Shift");
  await p.keyboard.down("w");
  await wait(500);
  assert.equal((await metrics(p)).clip, "Run_Loop");
  await p.keyboard.press("Escape");
  await p.keyboard.up("w");
  await p.keyboard.up("Shift");
  const paused = await record(p);
  await wait(420);
  assert.deepEqual((await record(p)).progress.pose, paused.progress.pose);
  await p.keyboard.press("Escape");
  await wait(450);
  assert.equal((await metrics(p)).clip, "Idle_Loop");
  log.passed.push("Female sprint, stop and idle");
  await p.setViewportSize({ width: 390, height: 844 });
  await wait(450);
  const cdp = await p.context().newCDPSession(p);
  const stick = await p.locator("#stick").boundingBox();
  const pt = {
    id: 1,
    x: stick.x + stick.width / 2,
    y: stick.y + stick.height / 2,
  };
  const touch = (type, ...touchPoints) =>
    cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
  await touch("touchStart", pt);
  await touch("touchMove", { ...pt, y: pt.y - 33 });
  await wait(430);
  assert((await metrics(p)).speed > 0.5);
  await touch("touchCancel");
  await wait(510);
  assert.equal((await metrics(p)).clip, "Idle_Loop");
  await touch("touchStart", pt);
  await touch("touchMove", { ...pt, y: pt.y - 31 });
  await wait(330);
  await p.setViewportSize({ width: 844, height: 390 });
  await wait(520);
  await touch("touchEnd");
  assert.equal((await metrics(p)).clip, "Idle_Loop");
  log.passed.push("Touch cancel and resize during a drag");
  await click("Lobi");
  await p.waitForFunction(() => window.qaSound.paused);
  await p.locator("#student-name").fill("Siswa Uji Lain");
  p.once("dialog", (d) => d.dismiss());
  await click("Latihan soal");
  assert.equal((await record(p)).student.id, paused.student.id);
  p.once("dialog", (d) => d.accept());
  await click("Latihan soal");
  const other = await record(p);
  assert.notEqual(other.student.id, paused.student.id);
  assert.deepEqual(other.progress.answers, {});
  log.passed.push("Identity change cancelled, confirmed and isolated");
  assert.deepEqual(log.errors, []);
} catch (e) {
  log.failure = String(e);
  throw e;
} finally {
  await b.close();
  writeFileSync("documentation/controls.json", JSON.stringify(log, null, 2));
  console.log(log);
}
