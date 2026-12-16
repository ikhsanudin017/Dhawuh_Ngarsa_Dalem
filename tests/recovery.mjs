import { base, chrome, identity, record } from "./support.mjs";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const browser = await chrome();
const results = { pass: [], unhandled: [], injected: [] };
const uri = base;
try {
  const p = await browser.newPage();
  p.on("pageerror", (e) => results.unhandled.push(String(e)));
  await p.addInitScript(() => {
    if (!sessionStorage.seeded) {
      sessionStorage.seeded = "yes";
      localStorage.setItem("dhawuh.playable", "{invalid");
    }
  });
  await p.goto(uri);

  await p.waitForSelector(".toast");
  results.pass.push("Invalid save rejected");
  await identity(p, "female");
  for (const [pattern, id] of [
    ["**/characters/female.glb", "missing avatar"],
    ["**/04_keraton.glb", "invalid zone"],
    ["**/textures/pathN_*.jpg", "missing texture"],
  ]) {
    const handler = (r) =>
      r.fulfill(
        id === "invalid zone"
          ? { status: 200, body: "wrong-model" }
          : { status: 404, body: "missing" },
      );
    await p.route(pattern, handler);
    await p.click(".student-form .lobby-primary");
    await p.waitForSelector(".loading[role=alert]");
    const text = await p.locator(".loading[role=alert]").innerText();
    assert(text.includes("Muat ulang"));
    results.injected.push({ id, text });
    await p.unroute(pattern, handler);
    await p.reload();
    assert.equal(
      await p.getAttribute(".student-choice button:last-child", "aria-pressed"),
      "true",
    );
    results.pass.push(id);
  }
  await p.click(".student-form .lobby-primary");
  await p.waitForSelector("canvas[data-metrics]");
  await p.evaluate(() =>
    document
      .querySelector("canvas")
      .getContext("webgl2")
      .getExtension("WEBGL_lose_context")
      .loseContext(),
  );
  await p.waitForSelector(".loading[role=alert]");
  const issue = await p.locator(".loading[role=alert]").innerText();
  assert(issue.includes("GPU"));
  results.pass.push("WebGL context loss signalled");
  await p.reload();
  await p.click(".student-form .lobby-primary");
  await p.waitForSelector("canvas[data-metrics]");
  assert.equal((await record(p)).progress.avatar, "female");
  results.pass.push("Selection restored after reload");
  assert.equal(
    await p.evaluate(() => localStorage.getItem("dhawuh.playable")),
    "{invalid",
  );
  await p.close();
  const q = await browser.newPage();
  q.on("pageerror", (e) => results.unhandled.push(String(e)));
  await q.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw Error("blocked");
      },
    }),
  );
  await q.goto(base);
  await identity(q);
  await q.getByRole("button", { name: "Latihan soal" }).click();
  await q.waitForSelector(".quiz-section-list");
  await q.waitForSelector(".toast");
  results.pass.push("Unavailable storage keeps the session in memory");
  await q.close();
  const r = await browser.newPage({ reducedMotion: "reduce" });
  r.on("pageerror", (e) => results.unhandled.push(String(e)));
  await r.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...options) {
      return kind.startsWith("webgl")
        ? null
        : original.call(this, kind, ...options);
    };
  });
  await r.goto(base);
  await identity(r);
  await r.click(".student-form .lobby-primary");
  await r.waitForSelector(".loading[role=alert]");
  assert((await r.locator(".loading").innerText()).includes("WebGL 2"));
  await r.getByRole("button", { name: "Menu Utama" }).click();
  await r.waitForSelector("#student-name");
  results.pass.push("Blocked GPU allocation returns to lobby");
  assert.deepEqual(results.unhandled, []);
} finally {
  await browser.close();
  writeFileSync(
    "documentation/fault-tests.json",
    JSON.stringify(results, null, 2),
  );
  console.log(results.pass);
}
