import { EssayQuestion, MCQQuestion, ShortAnswerQuestion } from '../data/questions';

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function normalizeShortAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/\./g, (match, offset, full) => {
      // Keep decimal point only if it looks like decimal (e.g., 7.5), remove thousand separator (1.050 or 20.000)
      const after = full.slice(offset + 1);
      if (/^\d{3}($|[^\d])/.test(after)) return '';
      return '.';
    })
    .replace(/,/g, '.');
}

export function evaluateShortAnswer(question: ShortAnswerQuestion, rawInput: string): boolean {
  if (!rawInput.trim()) return false;
  const normalized = normalizeShortAnswer(rawInput);
  return question.acceptedAnswers.some((ans) => normalizeShortAnswer(ans) === normalized);
}

export interface EssaySubInput {
  steps: string;
  result: string;
}

export function evaluateEssaySubQuestion(
  expectedNumeric: number,
  stepKeywords: string[],
  input: EssaySubInput | undefined
): number {
  if (!input) return 0;
  const stepsClean = input.steps.trim().toLowerCase();
  const resultClean = input.result.trim().toLowerCase();

  // If completely empty -> 0 points
  if (!stepsClean && !resultClean) return 0;

  // Parse numeric result
  const numMatch = resultClean.replace(/,/g, '.').match(/-?\d+(\.\d+)?/);
  const parsedNum = numMatch ? parseFloat(numMatch[0]) : NaN;
  const isResultCorrect = !isNaN(parsedNum) && Math.abs(parsedNum - expectedNumeric) < 0.01;

  // Check how many keywords appear in steps
  const matchedKeywords = stepKeywords.filter((kw) => stepsClean.includes(kw.toLowerCase())).length;
  const hasGoodSteps = stepsClean.length >= 6 && matchedKeywords >= 1;
  const hasAnySteps = stepsClean.length >= 3;

  if (isResultCorrect && hasGoodSteps) return 5;
  if (isResultCorrect && hasAnySteps) return 4;
  if (isResultCorrect && !hasAnySteps) return 4;
  if (!isResultCorrect && hasGoodSteps) return 3;
  if (!isResultCorrect && hasAnySteps) return 1;
  return 0;
}

export function evaluateEssayQuestion(
  question: EssayQuestion,
  subInputs: Record<string, EssaySubInput> | undefined
): number {
  if (!subInputs) return 0;
  return question.subQuestions.reduce((acc, sub) => {
    return acc + evaluateEssaySubQuestion(sub.expectedNumeric, sub.stepKeywords, subInputs[sub.subId]);
  }, 0);
}

export function getPredicate(score: number): {
  label: string;
  colorClass: string;
  message: string;
} {
  if (score >= 86) {
    return {
      label: 'Sangat Baik',
      colorClass: 'bg-emerald-700 text-white',
      message: 'Luar biasa! Kamu sangat menguasai materi rasio, perbandingan senilai, dan skala Keraton Yogyakarta.',
    };
  }
  if (score >= 76) {
    return {
      label: 'Baik',
      colorClass: 'bg-green-700 text-white',
      message: 'Bagus sekali! Pemahamanmu sudah kuat, tinggal pertajam lagi ketelitian pada satuan.',
    };
  }
  if (score >= 66) {
    return {
      label: 'Cukup',
      colorClass: 'bg-amber-600 text-white',
      message: 'Cukup baik! Coba baca kembali kartu materi dan rangkuman untuk meningkatkan skormu.',
    };
  }
  return {
    label: 'Perlu Bimbingan',
    colorClass: 'bg-marun text-white',
    message: 'Jangan menyerah! Pelajari lagi 7 titik materi di Keraton lalu ulangi misi latihan soalnya.',
  };
}

export function getFinalRank(score: number): string {
  if (score >= 80) return 'Juru Peta Keraton';
  if (score >= 60) return 'Juru Peta Muda';
  if (score >= 40) return 'Abdi Dalem Teliti';
  return 'Abdi Dalem Magang';
}

export function getMCQScore(
  questions: MCQQuestion[],
  answers: Record<string, string>
): number {
  return questions.reduce((total, q) => {
    return total + (answers[q.id] === q.correctOptionId ? q.maxPoints : 0);
  }, 0);
}
