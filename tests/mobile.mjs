import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import {
  chrome,
  prepare,
  metrics as pose,
  snap as screenshot,
  button,
  launch as start,
  record,
} from "./support.mjs";
const log = { errors: [], warnings: [], passed: {} };
const browser = await chrome();
let p;
const page = async (w, h, t) => {
  if (p) await p.close();
  p = await prepare(browser, log, w, h, t);
};
const btn = (n) => button(p, n).click(),
  wait = (ms) => p.waitForTimeout(ms),
  metrics = () => pose(p),
  launch = (g) => start(p, g),
  snap = (n) => screenshot(p, n);
const pass = (name, details = true) => {
  console.log(name);
  log.passed[name] = details;
};
const saved = async () => (await record(p)).progress;
async function framed(selector) {
  const b = await p.locator(selector).first().boundingBox(),
    v = p.viewportSize();
  assert(
    b &&
      b.x >= -1 &&
      b.y >= -1 &&
      b.x + b.width <= v.width + 1 &&
      b.y + b.height <= v.height + 1,
    selector + " " + JSON.stringify([b, v]),
  );
}
async function viewport(w, h, touch = true) {
  await p.setViewportSize({ width: w, height: h });
  await wait(350);
  for (const s of [
    "#waypoint",
    ".tl button",
    ".tr button:last-child",
    ".br button:first-child",
    ...(touch ? ["#stick", "#sprint"] : []),
  ])
    await framed(s);
  const fit = await p.evaluate(() =>
    Array.from(document.querySelectorAll(".hud button,#stick")).every((e) => {
      const r = e.getBoundingClientRect();
      return (
        !r.width ||
        e.contains(
          document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2),
        )
      );
    }),
  );
  assert(fit, "control obstructed " + w + "x" + h);
}
async function mobile() {
  await page(390, 844, true);
  await snap("06-lobby-mobile");
  const female = await launch("female");
  pass("C", female);
  await viewport(390, 844);
  await snap("07-portrait");
  const dev = await p.context().newCDPSession(p);
  const center = async (s, id) => {
    const b = await p.locator(s).boundingBox();
    return { x: b.x + b.width / 2, y: b.y + b.height / 2, id };
  };
  const point = await center("#stick", 1),
    cam = { x: 260, y: 468, id: 2 },
    run = await center("#sprint", 3);
  const send = (type, ...touchPoints) =>
    dev.send("Input.dispatchTouchEvent", { type, touchPoints });
  const before = await metrics();
  await send("touchStart", point, cam, run);
  for (let i = 1; i <= 6; i++) {
    await send(
      "touchMove",
      { ...point, x: point.x + 2 * i, y: point.y - 6 * i },
      { ...cam, x: cam.x + 12 * i, y: cam.y + 3 * i },
      run,
    );
    await wait(50);
  }
  await wait(480);
  const whileMoving = await metrics();
  await send("touchEnd");
  await wait(650);
  const after = await metrics();
  assert(Math.abs(whileMoving.yaw - before.yaw) > 0.1);
  assert(whileMoving.z > before.z + 0.5);
  assert.equal(whileMoving.clip, "Run_Loop");
  assert.equal(after.clip, "Idle_Loop");
  assert.equal(await p.locator("#sprint").getAttribute("data-on"), "false");
  pass("I", { before, whileMoving, after });
  await viewport(844, 390);
  await snap("08-landscape");
  const m = await metrics();
  assert(Math.abs(m.z - after.z) < 0.03);
  assert.equal(m.yaw, after.yaw);
  await viewport(390, 844);
  pass("J", m);
  await btn("Jeda");
  for (const [k, mode] of ["Low", "Medium", "High", "Auto"].entries()) {
    await btn(mode);
    await btn("Lanjutkan perjalanan");
    if (k !== 3)
      await p.waitForFunction(
        (k) =>
          JSON.parse(document.querySelector("canvas").dataset.metrics)
            .quality === k,
        k,
      );
    assert.equal((await saved()).quality, mode);
    assert(Math.abs((await metrics()).z - m.z) < 0.03);
    await btn("Jeda");
  }
  pass("Graphics modes");
  await btn("Lanjutkan perjalanan");
  await btn("Menu soal");
  await p.locator(".question-index button").nth(20).click();
  await btn("Lanjut ke soal");
  const steps = p.locator(".quiz-paper textarea").first(),
    result = p.locator(".quiz-paper input").first();
  await steps.fill("4+5=9");
  await result.fill("4,5 km");
  await p.setViewportSize({ width: 844, height: 390 });
  await wait(350);
  assert.equal(await steps.inputValue(), "4+5=9");
  assert.equal(await result.inputValue(), "4,5 km");
  assert.equal((await saved()).drafts[20][1], "4,5 km");
  await p.setViewportSize({ width: 390, height: 844 });
  await wait(300);
  await steps.fill(" ");
  await result.fill("");
  await btn("Next");
  assert((await p.locator(".quiz-prompt").textContent()).startsWith("U2"));
  await btn("Next");
  await p.waitForSelector(".quiz-result-page");
  assert.equal((await saved()).total, 0);
  assert.equal((await saved()).answers[21].length, 4);
  await btn("Kembali ke Menu Utama");
  pass("Orientation and blank essays");
}
async function devices() {
  for (const touch of [true, false]) {
    const sizes = touch
      ? [
          [360, 800],
          [390, 844],
          [412, 915],
          [800, 360],
          [844, 390],
          [915, 412],
          [768, 1024],
          [1024, 768],
        ]
      : [
          [1366, 768],
          [1920, 1080],
        ];
    await page(...sizes[0], touch);
    await p.locator("#student-name").fill("Uji");
    await p.locator("#student-class").fill("6A");
    for (const [width, height] of sizes) {
      await p.setViewportSize({ width, height });
      await wait(150);
      assert.equal(await p.locator("#student-name").inputValue(), "Uji");
      assert.equal(await p.locator("#student-class").inputValue(), "6A");
      assert(
        await p
          .locator(".lobby-page")
          .evaluate((e) => e.scrollWidth <= e.clientWidth + 1),
      );
      await p.locator(".lobby-page").evaluate((e) => (e.scrollTop = 0));
      if ([768, 844].includes(width)) await snap("layout-" + width);
      for (const sel of [
        ".student-choice button",
        "#student-name",
        "#student-class",
        ".student-form .lobby-primary",
      ]) {
        await p.locator(sel).first().scrollIntoViewIfNeeded();
        await framed(sel);
        assert(
          await p
            .locator(sel)
            .first()
            .evaluate((e) => {
              const r = e.getBoundingClientRect();
              return e.contains(
                document.elementFromPoint(
                  r.x + r.width / 2,
                  r.y + r.height / 2,
                ),
              );
            }),
          sel,
        );
      }
    }
    await launch("male");
    for (const [w, h] of sizes) {
      await viewport(w, h, touch);
      await btn("Baca materi");
      await p.locator("[role=dialog] .custom-scroll button").first().click();
      await framed("[role=dialog] .keraton-card");
      assert(
        await p
          .locator("[role=dialog] .keraton-card")
          .evaluate((e) => e.scrollWidth <= e.clientWidth + 1),
      );
      await btn("Tutup");
      pass(w + "x" + h, { touch });
    }
  }
}
async function matrix() {
  await mobile();
  await devices();
}

try {
  await matrix();
  assert.deepEqual(log.errors, []);
} catch (e) {
  log.failure = String(e);
  if (p && !p.isClosed()) await p.screenshot({ path: ".qa/matrix-error.png" });
  throw e;
} finally {
  await browser.close();
  writeFileSync("documentation/matrix.json", JSON.stringify(log, null, 2));
}
