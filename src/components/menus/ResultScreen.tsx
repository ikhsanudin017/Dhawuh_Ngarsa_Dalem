import React from 'react';
import { Home, ClipboardList, Award, RotateCcw } from 'lucide-react';
import { ESSAY_QUESTIONS, MCQ_QUESTIONS, SHORT_QUESTIONS } from '../../data/questions';
import { useGameStore } from '../../store/useGameStore';
import {
  evaluateShortAnswer,
  getFinalRank,
  getMCQScore,
  getPredicate,
} from '../../utils/scoring';

export const ResultScreen: React.FC = () => {
  const { mcqAnswers, shortAnswers, essayScores, setScreen, resetAllQuiz } = useGameStore();

  const mcqScore = getMCQScore(MCQ_QUESTIONS, mcqAnswers);
  const shortScore = SHORT_QUESTIONS.reduce(
    (acc, q) => acc + (evaluateShortAnswer(q, shortAnswers[q.id] || '') ? q.maxPoints : 0),
    0
  );
  const essayScore = ESSAY_QUESTIONS.reduce((acc, q) => acc + (essayScores[q.id] ?? 0), 0);
  const totalScore = mcqScore + shortScore + essayScore;

  const predicate = getPredicate(totalScore);
  const rank = getFinalRank(totalScore);

  return (
    <main className="quiz-page custom-scroll quiz-result-page">
      <div className="quiz-result-paper w-full max-w-2xl p-6 sm:p-8 text-center space-y-6 my-auto">
        <div className="space-y-1">
          <div className="text-xs font-bold uppercase tracking-widest text-marun">
            Hasil Akhir Misi Juru Peta
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-keraton">
            Skor yang Diperoleh
          </h1>
        </div>

        {/* Big Score Circle */}
        <div className="mx-auto flex h-36 w-36 flex-col items-center justify-center rounded-full bg-sogan text-krem border-4 border-emas shadow-xl">
          <span className="text-5xl font-extrabold text-emas leading-none">{totalScore}</span>
          <span className="text-xs font-semibold text-krem/80 mt-1">dari 100</span>
        </div>

        {/* Predicate & Final Rank */}
        <div className="space-y-2">
          <span
            className={`inline-block rounded-full px-5 py-1.5 text-sm font-bold shadow ${predicate.colorClass}`}
          >
            Predikat: {predicate.label}
          </span>
          <div className="flex items-center justify-center gap-2 font-serif text-lg font-bold text-sogan">
            <Award className="w-5 h-5 text-emas fill-emas" />
            <span>Pangkat Akhir: {rank}</span>
          </div>
          <p className="text-xs sm:text-sm text-sogan/80 max-w-md mx-auto">{predicate.message}</p>
        </div>

        {/* Breakdown Cards */}
        <div className="quiz-score-breakdown grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-white/85 border border-emas p-3">
            <div className="text-[11px] font-bold text-sogan/70">Pilihan Ganda</div>
            <div className="text-xl font-extrabold text-keraton mt-1">
              {mcqScore}
              <span className="text-xs font-normal text-sogan/60"> / 60</span>
            </div>
          </div>
          <div className="rounded-xl bg-white/85 border border-emas p-3">
            <div className="text-[11px] font-bold text-sogan/70">Isian Singkat</div>
            <div className="text-xl font-extrabold text-keraton mt-1">
              {shortScore}
              <span className="text-xs font-normal text-sogan/60"> / 20</span>
            </div>
          </div>
          <div className="rounded-xl bg-white/85 border border-emas p-3">
            <div className="text-[11px] font-bold text-sogan/70">Soal Uraian</div>
            <div className="text-xl font-extrabold text-keraton mt-1">
              {essayScore}
              <span className="text-xs font-normal text-sogan/60"> / 20</span>
            </div>
          </div>
        </div>

        {/* Essay Kunci & Pembahasan Reference */}
        <div className="quiz-result-explanations text-left text-xs text-sogan">
          <div className="font-bold text-marun uppercase">Pembahasan soal uraian</div>
          {ESSAY_QUESTIONS.map((eq) => (
            <details key={eq.id}>
              <summary>{eq.code} · Skor {essayScores[eq.id] ?? 0}/10</summary>
              <p>{eq.explanation}</p>
            </details>
          ))}
        </div>

        {/* MANDATORY NAVIGATION BUTTONS */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => setScreen('lobby')}
            className="inline-flex items-center gap-2 rounded-full bg-sogan px-6 py-3 text-sm font-bold text-krem border-2 border-emas shadow hover:bg-keraton transition"
          >
            <Home className="w-4 h-4 text-emas" />
            <span>Kembali ke Menu Utama</span>
          </button>

          <button
            onClick={() => setScreen('quiz-menu')}
            className="inline-flex items-center gap-2 rounded-full bg-marun px-6 py-3 text-sm font-bold text-krem border-2 border-emas shadow hover:bg-sogan transition"
          >
            <ClipboardList className="w-4 h-4 text-emas" />
            <span>Kembali ke Menu Soal</span>
          </button>

          <button
            onClick={() => {
              resetAllQuiz();
              setScreen('quiz-menu');
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-3 text-xs font-bold text-sogan border-2 border-sogan/30 hover:bg-emas/20 transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ulangi</span>
          </button>
        </div>
      </div>
    </main>
  );
};
