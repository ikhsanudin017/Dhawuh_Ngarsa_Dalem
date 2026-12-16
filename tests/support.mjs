import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
export const base = process.env.GAME_URL ?? "http://127.0.0.1:4191";
export const chrome = () =>
  chromium.launch({
    channel: "chrome",
    headless: true,
    args: ["--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
  });
export const bank = JSON.parse(readFileSync("src/game/bank.json")),
  cards = JSON.parse(readFileSync("src/game/cards.json"));
export const user = "Siswa Uji";
export const button = (p, name) => p.getByRole("button", { name, exact: true });
export const metrics = (p) =>
  p.locator("canvas").evaluate((e) => JSON.parse(e.dataset.metrics));
export const record = (p) =>
  p.evaluate(() =>
    JSON.parse(
      localStorage.getItem(
        "dhawuh.students.v2." + localStorage.getItem("dhawuh.active.v2"),
      ),
    ),
  );
export const snap = (p, name) =>
  p.screenshot({
    path: "documentation/evidence/" + name + ".png",
    animations: "disabled",
  });
export async function identity(p, gender = "male") {
  await button(p, gender === "male" ? "Laki-laki" : "Perempuan").click();
  await p.locator("#student-name").fill(user);
  await p.locator("#student-class").fill("VI A");
}
export async function prepare(
  b,
  log,
  width = 1366,
  height = 768,
  touch = false,
) {
  const p = await b.newPage({
    viewport: { width, height },
    hasTouch: touch,
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(15000);
  p.on("pageerror", (e) => log.errors.push(String(e)));
  p.on("console", (m) => {
    if (m.type() === "error") log.errors.push(m.text());
    if (m.type() === "warning") log.warnings.push(m.text());
  });
  p.on("response", (r) => {
    if (r.status() >= 400) log.errors.push([r.status(), r.url()]);
  });
  p.on("request", (r) => {
    if (r.url().startsWith("http") && !r.url().startsWith(base + "/"))
      log.errors.push("unexpected origin");
  });
  await p.goto(base);
  await p.waitForSelector(".lobby-hero");
  return p;
}
export async function launch(p, gender) {
  if (gender) await identity(p, gender);
  await p.locator(".student-form .lobby-primary").click();
  await p.waitForSelector("canvas[data-metrics]", { timeout: 40000 });
  await p.waitForSelector("#waypoint");
  await p.waitForTimeout(400);
  const m = await metrics(p);
  if (gender) assert.equal(m.avatar, gender);
  assert.equal(m.actor, 1);
  return m;
}
