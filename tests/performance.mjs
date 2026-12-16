import { base, chrome, identity } from "./support.mjs";
import { readdirSync } from "node:fs";
import { writeFileSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";

const data = { samples: [], errors: [] };
const files = readdirSync("dist", { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => {
    const route =
      "/" + (f.parentPath + "/" + f.name).replaceAll("\\", "/").slice(5);
    const body = readFileSync("dist" + route);
    return {
      route,
      hash: createHash("sha256").update(body).digest("hex"),
      bytes: body.length,
    };
  });
for (const file of files) {
  const { route, hash } = file;
  const req = await fetch(base + route, {
    headers: { "Accept-Encoding": "br" },
  });
  assert(req.ok, route);
  file.encoding = req.headers.get("content-encoding") || "identity";
  file.br = Number(req.headers.get("content-length"));
  assert(file.br > 0, route);
  if (/\.glb$/.test(route)) assert.equal(file.encoding, "br");

  assert.equal(
    createHash("sha256")
      .update(new Uint8Array(await req.arrayBuffer()))
      .digest("hex"),
    hash,
    route,
  );
}
data.verified = files.length;
const measure = (pattern) =>
  files
    .filter((row) => pattern.test(row.route))
    .reduce((a, f) => [a[0] + f.bytes, a[1] + f.br], [0, 0]);
data.sizes = {
  runtime: measure(/^\/(models|audio|images|illustrations)\//),
  js: measure(/\.js$/),
  all: measure(/./),
  env: measure(/environments/),
  textures: measure(/\/textures\//),
  male: measure(/\/male\.glb$/),
  female: measure(/female\.glb$/),
  keraton: measure(/04_keraton/),
};
writeFileSync("documentation/transfers.json", JSON.stringify(files, null, 2));
const browser = await chrome();
data.browser = browser.version();
try {
  for (const [width, height, gender] of [
    [1366, 768, "male"],
    [390, 844, "female"],
  ]) {
    const p = await browser.newPage({
      viewport: { width, height },
      hasTouch: width < 600,
      deviceScaleFactor: 1,
    });
    p.on("pageerror", (e) => data.errors.push(String(e)));
    p.on("console", (m) => {
      if (m.type() === "error") data.errors.push(m.text());
    });
    await p.goto(base);
    await identity(p, gender);
    const sum = () =>
      p.evaluate(() =>
        [
          ...performance.getEntriesByType("resource"),
          ...performance.getEntriesByType("navigation"),
        ]
          .filter((e) => e.name.startsWith("http"))
          .reduce(
            (acc, r) => [
              acc[0] + r.encodedBodySize,
              acc[1] + r.decodedBodySize,
              acc[2] + r.transferSize,
            ],
            [0, 0, 0],
          ),
      );
    const lobby = await sum();
    const start = Date.now();
    await p.click(".student-form .lobby-primary");
    await p.waitForSelector("canvas[data-metrics]");
    const ready = Date.now() - start;
    await p.waitForTimeout(3900);
    const total = await sum();
    const initial = await p.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .filter((r) => r.name.includes("/models/"))
        .map((r) => [
          new URL(r.name).pathname,
          r.encodedBodySize,
          r.decodedBodySize,
        ]),
    );
    const environment = initial
      .filter(([path]) => path.includes("environments"))
      .reduce((a, b) => [a[0] + b[1], a[1] + b[2]], [0, 0]);
    const character = initial.filter(([path]) => path.includes("characters"));

    const gpu = await p.evaluate(() => {
      const g = document.querySelector("canvas").getContext("webgl2");
      return g.getParameter(
        g.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL,
      );
    });
    const interval = await p.evaluate(async () => {
      const canvas = document.querySelector("canvas"),
        frames = [],
        ticks = [];
      const read = () => JSON.parse(canvas.dataset.metrics);
      const start = performance.now();
      const key = (type, code) =>
        window.dispatchEvent(new KeyboardEvent(type, { code, bubbles: true }));
      key("keydown", "KeyW");
      let before = 0,
        phase = 0;
      await new Promise((resolve) => {
        function sample(now) {
          const d = now - start;
          if (before > 0) frames.push(now - before);
          before = now;
          if (phase === 0 && d >= 2750) {
            key("keyup", "KeyW");
            key("keydown", "KeyS");
            phase++;
          }
          if (phase === 1 && d >= 5400) {
            key("keyup", "KeyS");
            phase++;
          }
          if (d >= 7800) {
            resolve();
            return;
          }
          ticks.push(read());
          requestAnimationFrame(sample);
        }
        requestAnimationFrame(sample);
      });
      const sorted = frames.sort((a, b) => a - b);
      const percentile = (p) =>
        +sorted[Math.floor(sorted.length * p)].toFixed(1);
      const metric = (k) => [
        Math.min(...ticks.map((t) => t[k])),
        Math.max(...ticks.map((t) => t[k])),
      ];
      return {
        frames: frames.length,
        fps: +(
          (1000 * frames.length) /
          frames.reduce((x, y) => x + y, 0)
        ).toFixed(2),
        p50: percentile(0.5),
        p95: percentile(0.95),
        max: percentile(0.999999),
        draw: metric("draw"),
        triangles: metric("tri"),
        quality: metric("quality"),
        textures: metric("tex"),
        distanceZ: metric("z"),
        render: [canvas.width, canvas.height],
      };
    });
    data.samples.push({
      width,
      height,
      gender,
      gpu,
      environment,
      character,
      ready,
      lobby,
      total,
      ...interval,
    });
    console.log(data.samples.at(-1));
    await p.close();
  }
} finally {
  await browser.close();
  writeFileSync(
    "documentation/performance.json",
    JSON.stringify(data, null, 2),
  );
}
assert.deepEqual(data.errors, []);
