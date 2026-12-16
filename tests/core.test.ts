import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  bank,
  cards,
  lessons,
  grade,
  report,
  category,
  essay,
  short,
  shuffled,
  mapped,
} from "../src/game/lesson";
import {
  spawn,
  axis,
  zone,
  body,
  bearing,
  nearby,
  route,
  guideTo,
  floor,
  move,
  step,
  stop,
  Input,
  stations,
  zones,
  cameraRange,
  cameraView,
} from "../src/game/physics";
import {
  register,
  get,
  update,
  openCard,
  read,
  edit,
  submit,
  question,
} from "../src/store/useGameStore";
import { restore } from "../src/store/save";
const good = [
  [
    "4+5=9\n9×50000=450000\n450000/100000=4.5",
    "4,5 km",
    "450.000:100.000=4,5",
    "4,5 cm",
  ],
  [
    "30:5=6\n6x8=48",
    "48 rengginang",
    "20:5=4\n4x8=32",
    "32 ikat kacang panjang",
  ],
];
test("Keyboard and joystick direction, intensity and dead zone", () => {
  const input = new Input();
  input.keys.add("KeyW");
  input.keys.add("ArrowRight");
  const a = input.read();
  assert(Math.abs(Math.hypot(a.x, a.y) - 1) < 1e-9);
  assert.deepEqual(axis(0.05, 0.03, 0.12), [0, 0]);
  assert(Math.abs(axis(0.56, 0, 0.12)[0] - 0.5) < 1e-6);
  input.stick = [0.51, 0.81];
  input.sprint = true;
  input.reset();
  assert.deepEqual(input.read(), { x: 0, y: 0, run: false });
});
test("Playable GLB meshes, skins, atlas and named animations", () => {
  for (const name of ["male", "female"]) {
    const b = readFileSync("public/models/characters/" + name + ".glb");
    assert.equal(b.readUInt32LE(8), b.length);
    const g = JSON.parse(b.toString("utf8", 20, b.readUInt32LE(12) + 20));
    assert.equal(g.skins.length, 1);
    assert(g.images[0].bufferView >= 0);
    assert(g.meshes.length > 2);
    for (const clip of ["Idle_Loop", "Walk_Loop", "Run_Loop"])
      assert(g.animations.some((a: { name: string }) => a.name === clip));
  }
});
test("Frame-rate independent movement, rising steps, gravity, landmark collision", () => {
  const end = [];
  for (const fps of [20, 30, 60, 120]) {
    const p = spawn(),
      v = { x: 0, z: 0, y: 0 };
    for (let f = 0; f < fps * 4; f++)
      for (let sub = 0; sub < 120 / fps; sub++)
        step(p, v, 1 / 120, 0, -4.7, () => true);
    end.push(p.z);
    assert(Math.abs(p.y - 0.44) < 0.001);
    p.y += 1;
    for (let f = 0; f < 90; f++) step(p, v, 1 / 120, 0, 0, () => true);
    assert.equal(p.y, 0.44);
  }
  assert(Math.max(...end) - Math.min(...end) < 0.00001);
  assert.equal(floor(0, -222), -1);
  assert.equal(floor(0, 222), -1);
  assert.equal(floor(63, 0), -1);
  assert.equal(zone(300), -1);
  assert.equal(floor(9, 11), -1);
  assert(cameraRange({ ...spawn(), x: 0, z: -217, yaw: 0 }, 6) < 6);
});
test("Camera moves around nearby obstacles so the player stays in view", () => {
  const pose = { ...spawn(), x: -30, z: 0, yaw: 0 };
  assert(cameraRange(pose, 4) < 0.5);
  const view = cameraView(pose, 4);
  assert(view.distance >= 1.45);
  assert.notEqual(view.yaw, pose.yaw);
});
test("Continuous travel through all six seams on the actual centreline", () => {
  const p = { ...spawn(), z: -216 },
    v = { x: 0, z: 0, y: 0 };
  const passed = new Set<number>();
  for (let t = 0; t < 120 * 94; t++) {
    step(p, v, 1 / 120, 0, 4.7, () => true);
    assert(p.y >= 0);
    passed.add(zone(p.z));
  }
  assert.deepEqual([...passed], [0, 1, 2, 3, 4, 5, 6]);
  assert(p.z > 210 && p.z < 215);
  assert.equal(zones.flatMap((z) => z.boxes).length, 679);
});
test("Real controller reaches all 7 triggers in order across multiple dt values", () => {
  for (const dt of [1 / 60, 0.067, 0.15]) {
    stop();
    Object.assign(body, spawn());
    assert(bearing(body, 0).angle < 0);
    for (let i = 0; i < 7; i++) {
      assert(guideTo(i));
      let n = 0;
      while (nearby(body.x, body.z) !== i && route.length && n++ < 1000)
        move(dt, () => true);
      assert.equal(nearby(body.x, body.z), i);
      route.length = 0;
      stop();
    }
  }
});
test("Ordered stations, actual keys and shuffled choices", () => {
  assert(mapped);
  assert.equal(cards.length, 7);
  assert.equal(stations.length, 7);
  assert.deepEqual(lessons, [
    [],
    [0, 1, 2, 3, 4],
    [5, 6, 7, 8, 9],
    [],
    [10],
    [11, 12],
    [13, 14],
  ]);
  assert.equal(
    bank
      .slice(0, 15)
      .map((q) => "ABCD"[q.options.indexOf(q.correct)])
      .join(""),
    "CBCBCCBBCBBBBC A".replace(" ", ""),
  );
  for (let n = 0; n < 100; n++)
    assert.deepEqual(shuffled().sort(), [0, 1, 2, 3]);
});
test("Isian units, separators and malformed answers", () => {
  const samples = [
    [
      ["2 : 5", " 2:5 "],
      ["4:10", "14:35", "5 : 2", "2/5"],
    ],
    [
      ["1.050 g", "1,050 g", "1050", "1050 gram"],
      ["1050kg", "1.05 g", "1.050.0 g"],
    ],
    [
      ["15", "15 CM"],
      ["150mm", "15 m", "1 5 cm"],
    ],
    [
      ["20000", "1 : 20.000", "20.000", "20,000"],
      ["2:40000", "20.00", "0.2"],
    ],
    [
      ["7,5 cm", "7.5", "7.50cm"],
      ["75 cm", "7.500 m", "7.5.0", "7,5 km"],
    ],
  ];
  samples.forEach(([yes, no], i) => {
    for (const s of yes) assert(short(i + 15, s), s);
    for (const s of [...no, "", " ", "?", "1e2"]) assert(!short(i + 15, s), s);
  });
});
test("Essays, ambiguous reasoning, partial credit and missing units", () => {
  assert.equal(grade(20, good[0]), 10);
  assert.equal(grade(21, good[1]), 10);
  assert.equal(essay(1, "", "").points, 0);
  assert.equal(essay(0, "4+5=9", "").points, 2);
  assert.equal(essay(1, "450000/100000", "4.5").points, 4);
  assert.equal(essay(1, "450000/100000", "4.5 km").points, 3);
  assert.equal(essay(1, "", "4,5 cm").points, 3);
  assert(essay(1, "setengahnya", "4,5 cm").review);
  assert(essay(1, "2+2=5", "4,5 cm").points < 5);
  assert.equal(essay(1, "", "4,5 km").points, 0);
});
test("Score bounds and rank independent of accuracy", () => {
  assert.equal(report({}).total, 0);
  assert.deepEqual([0, 65, 66, 75, 76, 85, 86, 100].map(category), [
    "Perlu Bimbingan",
    "Perlu Bimbingan",
    "Cukup",
    "Cukup",
    "Baik",
    "Baik",
    "Sangat Baik",
    "Sangat Baik",
  ]);
  const a = Object.fromEntries(
    bank.map((q, i) => [i, i >= 20 ? good[i - 20] : [q.correct]]),
  );
  a[45] = ["999"];
  assert.equal(report(a).total, 100);
  assert.equal(
    report({ 0: [""], 1: [""], 2: [""], 3: [""], 4: [""] }).rank,
    "Abdi Dalem Teliti",
  );
});
test("Switch, drafts, repeats, empty U1/U2 Next and persistence", () => {
  register("Uji", "VI A", "male");
  openCard(0, true);
  read(false);
  openCard(0, true);
  read(false);
  assert.deepEqual(get().data.visited, [0]);
  assert.deepEqual(get().data.read, [0]);
  openCard(1, true);
  read(true);
  edit(0, 0, "3 : 2");
  update({ avatar: "female" });
  assert.equal(get().data.drafts[0][0], "3 : 2");
  assert(submit(0));
  assert(!submit(0));
  update({ avatar: "male" });
  const res = restore(
    JSON.stringify({ ...get().data, total: 999, pose: spawn() }),
  );
  assert.equal(report(res.data.answers).total, 4);
  question(20);
  read(true);
  edit(20, 0, "  ");
  assert(submit(20));
  assert.equal(get().i, 21);
  submit(21);
  assert.equal(get().page, "results");
  assert.equal(report(get().data.answers).total, 4);
});
test("Invalid saves, old schema, corrupt positions and unknown station ids", () => {
  for (const t of ["{", "null", "{}", '{"version":99}'])
    assert(restore(t).notice);
  const t = restore(
    JSON.stringify({
      ...get().data,
      visited: [-1, 2, 8],
      pose: { ...spawn(), x: 200 },
    }),
  );
  assert.deepEqual(t.pose, spawn());
  assert.deepEqual(t.data.visited, [2]);
});
