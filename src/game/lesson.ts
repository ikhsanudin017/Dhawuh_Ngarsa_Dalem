import bank from "./bank.json";
import cards from "./cards.json";
export { bank, cards };
export const lessons = [
  [],
  [0, 1, 2, 3, 4],
  [5, 6, 7, 8, 9],
  [],
  [10],
  [11, 12],
  [13, 14],
];
export const levels = [
  "Rasio",
  "Perbandingan senilai",
  "Skala",
  "Isian singkat",
  "Tantangan akhir",
];
export const ranks = [
  "Abdi Dalem Magang",
  "Abdi Dalem Teliti",
  "Juru Peta Muda",
  "Juru Peta Keraton",
];
export const prompts = [
  ["Jarak sebenarnya (km)", "Jarak pada peta (cm)"],
  ["Jumlah rengginang", "Jumlah ikat kacang panjang"],
];
export const category = (n: number) =>
  n >= 86
    ? "Sangat Baik"
    : n >= 76
      ? "Baik"
      : n >= 66
        ? "Cukup"
        : "Perlu Bimbingan";
export function shuffled() {
  const a = [0, 1, 2, 3];
  for (let i = 3; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const format = (v: string) => v.trim().toLowerCase().replace(/\s+/g, " ");
export function short(i: number, v: string) {
  const tests = [
    /^2\s*:\s*5$/,
    /^(?:1050|1[., ]050)(?: ?(?:g|gram|grams))?$/,
    /^15(?: ?cm)?$/,
    /^(?:1\s*:\s*)?(?:20000|20[., ]000)$/,
    /^7[.,]50*(?: ?cm)?$/,
  ];
  return tests[i - 15]?.test(format(v)) ?? false;
}
// Each recognized expression has to describe an entire line of work.
const operations = [
  [
    /^(4\+5|5\+4)(=9)?$/,
    /^(9\*50000|50000\*9|\(4\+5\)\*50000)(=450000)?$/,
    /^(450000(\/100000|=4500)?|4500\/1000)=4\.5$/,
  ],
  [/^(450000\/100000|4\.5\*100000\/100000|9\/2|9\*50000\/100000)(=4\.5)?$/],
  [/^30\/5(=6)?$/, /^(6\*8|8\*6|30\/5\*8|8\*30\/5|30\*8\/5)(=48)?$/],
  [/^20\/5(=4)?$/, /^(4\*8|8\*4|20\/5\*8|8\*20\/5|20\*8\/5)(=32)?$/],
];
const results = [
  /^4[.,]50* ?(km)?$/,
  /^4[.,]50* ?(cm)?$/,
  /^48 ?(rengginang)?$/,
  /^32 ?(ikat(?: kacang panjang)?|iket(?: kacang dawa)?|bundles?(?: of long beans)?)?$/,
];
export function essay(part: number, steps = "", final = "") {
  const result = results[part].exec(format(final));
  const lines = steps
    .toLowerCase()
    .replace(/(\d)[.,](?=\d{3}\b)/g, "$1")
    .replace(/(\d),(\d)/g, "$1.$2")
    .replace(/[×x]/g, "*")
    .replace(/[:÷]/g, "/")
    .split(/[\n;,→]+/)
    .map((l) =>
      l
        .replace(/(?:km|cm|m|rengginang|ikat(?: kacang panjang)?|iket(?: kacang dawa)?|bundles?(?: of long beans)?)\b/g, "")
        .replace(/\s/g, ""),
    )
    .filter(Boolean);
  const rules = operations[part];
  const hits = rules.map((re) => lines.some((l) => re.test(l)));
  const unknown = lines.some((l) => !rules.some((re) => re.test(l)));
  const method =
    part === 0
      ? hits[1] &&
        (hits[0] || hits[2] || lines.some((l) => l.startsWith("(4+5)")))
      : part === 1
        ? hits[0]
        : hits[1] && (hits[0] || lines.some((l) => l.includes("/5")));
  const points = method
    ? result?.[1] && !unknown
      ? 5
      : result
        ? 4
        : 3
    : result
      ? 3
      : hits.some(Boolean)
        ? 2
        : 0;
  const review =
    unknown ||
    (!method && !!steps.trim() && !hits.some(Boolean)) ||
    (!result && /\d/.test(final) && !method);
  return { points, review, method };
}
export type Answers = Record<number, string[]>;
export function grade(i: number, a: string[] = []) {
  if (!bank[i]) return 0;
  if (i < 15) return a[0] === bank[i].correct ? 4 : 0;
  if (i < 20) return short(i, a[0] ?? "") ? 4 : 0;
  return [0, 1].reduce(
    (sum, p) => sum + essay((i - 20) * 2 + p, a[p * 2], a[p * 2 + 1]).points,
    0,
  );
}
export function report(a: Answers) {
  const scores = bank.map((_, i) => grade(i, a[i]));
  const totals = [
    scores.slice(0, 15),
    scores.slice(15, 20),
    [scores[20]],
    [scores[21]],
  ].map((s) => s.reduce((x, y) => x + y, 0));
  const total = totals.reduce((x, y) => x + y, 0);
  const next = bank.findIndex((_, i) => !a[i]);
  const review = [20, 21].some(
    (i) =>
      a[i] &&
      [0, 1].some(
        (p) => essay((i - 20) * 2 + p, a[i][p * 2], a[i][p * 2 + 1]).review,
      ),
  );
  return {
    total,
    totals,
    review,
    category: category(total),
    next,
    rank: ranks[next === -1 ? 3 : Math.min(3, Math.floor(next / 5))],
  };
}
export const mapped =
  cards.length === 7 &&
  lessons.flat().every((n, i) => n === i) &&
  lessons.flat().length === 15 &&
  bank.length === 22 &&
  bank.every(
    (q, i) =>
      q.id === (i < 20 ? String(i + 1) : "U" + (i - 19)) &&
      q.explain &&
      (i >= 15 || q.options.includes(q.correct)),
  );
