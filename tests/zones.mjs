import assert from "node:assert/strict";
import { writeFileSync } from "node:fs";
import {
  chrome,
  prepare,
  metrics as pose,
  snap as screenshot,
  button,
  launch as start,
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
async function zones() {
  await page(960, 540);
  await launch("male");
  await p.mouse.move(490, 265);
  await p.mouse.down();
  await p.mouse.move(615, 300, { steps: 5 });
  await p.mouse.up();
  await p.mouse.wheel(0, 110);
  await wait(600);
  const mouse = await metrics();
  assert(mouse.yaw > 0.2 && mouse.pitch > 0.23 && mouse.zoom > 4.1);
  pass("Mouse", mouse);
  await btn("Luruskan kamera");
  await wait(240);
  await p.keyboard.down("ArrowDown");
  await wait(900);
  const walking = await metrics();
  assert.equal(walking.clip, "Walk_Loop");
  await p.keyboard.down("Shift");
  await wait(800);
  assert.equal((await metrics()).clip, "Run_Loop");
  const samples = [];
  async function reach(index, limit, direction) {
    await p.waitForFunction(
      ({ index, limit, direction }) => {
        const p = JSON.parse(document.querySelector("canvas").dataset.metrics);
        return p.zone === index && (direction < 0 ? p.z < limit : p.z > limit);
      },
      { index, limit, direction },
      { timeout: 62000 },
    );
    const m = await metrics();
    samples.push(m);
    assert(m.loaded.includes(index));
    assert(m.loaded.length <= 3);
    assert(m.y >= 0);
    console.log("zone", m.zone, m.z);
  }
  for (const [k, z] of [
    [2, -54],
    [1, -154],
    [0, -214],
  ])
    await reach(k, z, -1);
  await p.keyboard.up("ArrowDown");
  await p.keyboard.down("w");
  for (const [k, z] of [
    [1, -190],
    [2, -150],
    [3, -49],
    [4, 54],
    [5, 154],
    [6, 209],
  ])
    await reach(k, z, 1);
  await p.keyboard.up("w");
  await p.keyboard.up("Shift");
  await wait(800);
  const end = await metrics();
  assert(end.z < 213);
  await snap("10-krapyak");
  pass("Whole world", { samples, end });
}

try {
  await zones();
  assert.deepEqual(log.errors, []);
} catch (e) {
  log.failure = String(e);
  if (p && !p.isClosed()) await p.screenshot({ path: ".qa/zones-error.png" });
  throw e;
} finally {
  await browser.close();
  writeFileSync("documentation/zones.json", JSON.stringify(log, null, 2));
}
