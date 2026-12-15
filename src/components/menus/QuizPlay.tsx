import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  CheckCircle2,
  XCircle,
  AlertCircle,
  SkipForward,
} from 'lucide-react';
import {
  ESSAY_QUESTIONS,
  EssayQuestion,
  MCQ_QUESTIONS,
  MCQQuestion,
  SHORT_QUESTIONS,
  ShortAnswerQuestion,
} from '../../data/questions';
import { useGameStore } from '../../store/useGameStore';
import {
  evaluateEssayQuestion,
  evaluateShortAnswer,
  shuffleArray,
} from '../../utils/scoring';

type AnyQuestion = MCQQuestion | ShortAnswerQuestion | EssayQuestion;

export const QuizPlay: React.FC = () => {
  const {
    activeQuizSection,
    activeQuizIndex,
    quizSessionSeed,
    mcqAnswers,
    shortAnswers,
    essayAnswers,
    setScreen,
    setActiveQuizIndex,
    submitMCQAnswer,
    submitShortAnswer,
    setEssayInput,
    finalizeEssayScore,
  } = useGameStore();

  const [shortDraft, setShortDraft] = useState('');
  const [shortChecked, setShortChecked] = useState<Record<string, boolean>>({});
  const [showEmptyConfirm, setShowEmptyConfirm] = useState(false);

  // Build ordered question list based on activeQuizSection
  const questionList: AnyQuestion[] = useMemo(() => {
    if (activeQuizSection === 'level1') return MCQ_QUESTIONS.filter((q) => q.level === 1);
    if (activeQuizSection === 'level2') return MCQ_QUESTIONS.filter((q) => q.level === 2);
    if (activeQuizSection === 'level3') return MCQ_QUESTIONS.filter((q) => q.level === 3);
    if (activeQuizSection === 'short') return SHORT_QUESTIONS;
    if (activeQuizSection === 'essay') return ESSAY_QUESTIONS;
    return [...MCQ_QUESTIONS, ...SHORT_QUESTIONS, ...ESSAY_QUESTIONS];
  }, [activeQuizSection]);

  // Shuffle MCQ options once per quiz session
  const shuffledMcqOptions = useMemo(() => {
    const map: Record<string, { id: string; text: string }[]> = {};
    MCQ_QUESTIONS.forEach((q) => {
      map[q.id] = shuffleArray(q.options);
    });
    return map;
  }, [quizSessionSeed]);

  const current = questionList[activeQuizIndex];
  const isLast = activeQuizIndex >= questionList.length - 1;

  if (!current) {
    setScreen('quiz-result');
    return null;
  }

  const goNext = () => {
    setShowEmptyConfirm(false);
    setShortDraft('');
    if (isLast) {
      setScreen('quiz-result');
    } else {
      setActiveQuizIndex(activeQuizIndex + 1);
    }
  };

  // Handler for Essay Next button (ALWAYS ENABLED; 0 points if empty!)
  const handleEssayNextClick = (q: EssayQuestion) => {
    const subInputs = essayAnswers[q.id] || {};
    const allEmpty = q.subQuestions.every((sub) => {
      const inp = subInputs[sub.subId];
      return !inp || (!inp.steps.trim() && !inp.result.trim());
    });

    if (allEmpty) {
      setShowEmptyConfirm(true);
      return;
    }

    const earned = evaluateEssayQuestion(q, subInputs);
    finalizeEssayScore(q.id, earned);
    goNext();
  };

  const confirmSkipEmptyEssay = (q: EssayQuestion) => {
    finalizeEssayScore(q.id, 0);
    goNext();
  };

  return (
    <main className="quiz-page custom-scroll">
      <div className="quiz-shell quiz-shell-narrow">
        {/* Top Bar */}
        <div className="quiz-topbar">
          <button
            onClick={() => setScreen('quiz-menu')}
            className="quiz-back"
          >
            <ArrowLeft className="w-4 h-4 text-marun" />
            <span>Menu Soal</span>
          </button>

          <div className="quiz-count">
            Soal {activeQuizIndex + 1} dari {questionList.length}
          </div>
        </div>
        <div className="quiz-progress-track" role="progressbar" aria-valuenow={activeQuizIndex + 1} aria-valuemin={1} aria-valuemax={questionList.length} aria-label="Progres soal"><span style={{ width: `${((activeQuizIndex + 1) / questionList.length) * 100}%` }} /></div>

        {/* Main Quiz Card */}
        <div className="quiz-paper">
          {/* Header Metadata */}
          <div className="quiz-question-meta">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-marun">
                {current.levelTitle}
              </span>
              <div className="text-xs font-semibold text-keraton">
                Pangkat: {current.rankTitle}
              </div>
            </div>
            <span className="rounded-full bg-emas/30 px-3 py-1 text-xs font-bold text-sogan">
              Bobot: {current.maxPoints} Poin
            </span>
          </div>

          {/* === TYPE 1: MULTIPLE CHOICE === */}
          {current.type === 'mcq' && (() => {
            const chosen = mcqAnswers[current.id];
            const isAnswered = Boolean(chosen);
            const isCorrect = chosen === current.correctOptionId;
            const opts = shuffledMcqOptions[current.id] || current.options;
            const letters = ['A', 'B', 'C', 'D'];

            return (
              <div className="space-y-4">
                <p className="quiz-prompt">
                  {current.number}. {current.prompt}
                </p>

                <div className="quiz-options">
                  {opts.map((opt, idx) => {
                    const isThisChosen = chosen === opt.id;
                    const isThisCorrect = opt.id === current.correctOptionId;
                    let btnStyle =
                      'border-emas/60 bg-white/85 text-sogan hover:border-marun';
                    if (isAnswered) {
                      if (isThisCorrect) {
                        btnStyle = 'border-emerald-700 bg-emerald-50 text-emerald-900';
                      } else if (isThisChosen && !isThisCorrect) {
                        btnStyle = 'border-marun bg-red-50 text-marun';
                      } else {
                        btnStyle = 'border-emas/30 bg-white/50 text-sogan/60';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        disabled={isAnswered}
                        onClick={() => submitMCQAnswer(current.id, opt.id)}
                        className={`quiz-option ${btnStyle}`}
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sogan/10 text-xs font-bold">
                          {letters[idx]}
                        </span>
                        <span className="text-sm sm:text-base">{opt.text}</span>
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div
                    className={`quiz-feedback rounded-xl border-2 p-4 text-sm space-y-1 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                        : 'bg-red-50 border-marun text-marun'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-5 h-5" />
                          <span>Jawaban Benar! (+{current.maxPoints} Poin)</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5" />
                          <span>Jawaban Belum Tepat (+0 Poin)</span>
                        </>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-sogan">
                      <strong>Pembahasan:</strong> {current.explanation}
                    </p>
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    onClick={goNext}
                    disabled={!isAnswered}
                    className={`inline-flex items-center gap-1.5 rounded-full px-7 py-2.5 text-sm font-bold transition ${
                      isAnswered
                        ? 'bg-marun text-krem hover:bg-sogan shadow-md'
                        : 'bg-sogan/25 text-sogan/50 cursor-not-allowed'
                    }`}
                  >
                    <span>{isLast ? 'Lihat Skor Akhir' : 'Soal Selanjutnya'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })()}

          {/* === TYPE 2: SHORT ANSWER === */}
          {current.type === 'short' && (() => {
            const savedVal = shortAnswers[current.id] ?? '';
            const isChecked = shortChecked[current.id] || Boolean(savedVal);
            const currentVal = isChecked ? savedVal : shortDraft;
            const isCorrect = isChecked && evaluateShortAnswer(current, savedVal);

            const handleCheckShort = () => {
              submitShortAnswer(current.id, shortDraft);
              setShortChecked((prev) => ({ ...prev, [current.id]: true }));
            };

            return (
              <div className="space-y-4">
                <p className="quiz-prompt">
                  {current.number}. {current.prompt}
                </p>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    disabled={isChecked}
                    value={currentVal}
                    onChange={(e) => setShortDraft(e.target.value)}
                    placeholder={current.placeholder}
                    className="quiz-input flex-1 rounded-xl border-2 border-emas bg-white px-4 py-3 text-sm sm:text-base font-semibold text-sogan focus:border-keraton focus:outline-none disabled:bg-krem/60"
                    aria-label={`Jawaban soal ${current.number}`}
                  />
                  {!isChecked && (
                    <button
                      onClick={handleCheckShort}
                      className="rounded-xl bg-keraton px-6 py-3 text-sm font-bold text-krem hover:bg-sogan transition"
                    >
                      Periksa Jawaban
                    </button>
                  )}
                </div>

                {isChecked && (
                  <div
                    className={`quiz-feedback rounded-xl border-2 p-4 text-sm space-y-1 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                        : 'bg-red-50 border-marun text-marun'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-5 h-5" />
                          <span>Benar! (+{current.maxPoints} Poin)</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-5 h-5" />
                          <span>Belum Tepat (+0 Poin) — Kunci: {current.displayAnswer}</span>
                        </>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-sogan">
                      <strong>Pembahasan:</strong> {current.explanation}
                    </p>
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => {
                      if (!isChecked) {
                        submitShortAnswer(current.id, shortDraft);
                      }
                      goNext();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-marun px-7 py-2.5 text-sm font-bold text-krem shadow-md hover:bg-sogan transition"
                  >
                    <span>{isLast ? 'Lihat Skor Akhir' : 'Soal Selanjutnya'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })()}

          {/* === TYPE 3: ESSAY (U1 & U2) WITH MANDATORY NEXT BUTTON (0 POINTS IF EMPTY) === */}
          {current.type === 'essay' && (() => {
            const subInputs = essayAnswers[current.id] || {};
            return (
              <div className="space-y-5">
                <div className="quiz-story rounded-xl bg-emas/15 border border-emas p-4">
                  <div className="text-xs font-bold uppercase text-marun mb-1">
                    Soal Uraian {current.code} (Maksimal {current.maxPoints} Poin)
                  </div>
                  <p className="font-serif text-sm sm:text-base font-bold text-sogan leading-relaxed">
                    {current.storyPrompt}
                  </p>
                </div>

                <div className="space-y-4">
                  {current.subQuestions.map((sub) => {
                    const inp = subInputs[sub.subId] || { steps: '', result: '' };
                    return (
                      <div
                        key={sub.subId}
                        className="quiz-subquestion rounded-xl bg-white/85 border-2 border-emas/60 p-4 space-y-3"
                      >
                        <div>
                          <span className="text-xs font-bold uppercase text-keraton">
                            {sub.label} (Maks. {sub.maxPoints} Poin)
                          </span>
                          <p className="text-sm font-semibold text-sogan mt-0.5">{sub.prompt}</p>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-sogan/80 mb-1">
                            Langkah Kerja / Cara Menghitung:
                          </label>
                          <textarea
                            rows={2}
                            value={inp.steps}
                            onChange={(e) =>
                              setEssayInput(current.id, sub.subId, 'steps', e.target.value)
                            }
                            placeholder="Tuliskan langkah perhitunganmu di sini..."
                            className="w-full rounded-lg border border-emas bg-krem/30 p-2.5 text-sm text-sogan focus:border-keraton focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-sogan/80 mb-1">
                            {sub.resultLabel}:
                          </label>
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={inp.result}
                              onChange={(e) =>
                                setEssayInput(current.id, sub.subId, 'result', e.target.value)
                              }
                              placeholder={`Masukkan angka (${sub.resultUnit})`}
                              className="w-48 rounded-lg border border-emas bg-white px-3 py-2 text-sm font-bold text-sogan focus:border-keraton focus:outline-none"
                            />
                            <span className="text-xs font-bold text-sogan/75">{sub.resultUnit}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="rounded-xl bg-amber-50 border border-amber-400 p-3 flex items-start gap-2 text-xs text-sogan">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>
                    Kamu dapat menekan tombol <strong>Next / Soal Selanjutnya</strong> kapan saja. Jika kotak jawaban dibiarkan kosong saat menekan Next, poin untuk soal ini otomatis tercatat <strong>0</strong>.
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                  <button
                    onClick={() => handleEssayNextClick(current)}
                    className="inline-flex items-center gap-2 rounded-full bg-marun px-7 py-3 text-sm font-bold text-krem border-2 border-emas shadow-md hover:bg-sogan transition"
                  >
                    <SkipForward className="w-4 h-4 text-emas" />
                    <span>{isLast ? 'Next & Lihat Skor Akhir' : 'Next / Soal Selanjutnya'}</span>
                  </button>
                </div>

                {/* Confirmation modal if user clicks Next with empty essay */}
                {showEmptyConfirm && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
                    <div className="keraton-card w-full max-w-md rounded-2xl p-6 space-y-4 text-center">
                      <AlertCircle className="w-10 h-10 text-marun mx-auto" />
                      <h3 className="font-serif text-lg font-bold text-sogan">
                        Jawaban Masih Kosong
                      </h3>
                      <p className="text-sm text-sogan/85">
                        Kamu belum mengisi jawaban pada soal uraian <strong>{current.code}</strong>. Jika kamu melanjutkan, poin soal ini akan bernilai <strong>0</strong>. Tetap lanjutkan?
                      </p>
                      <div className="flex items-center justify-center gap-3 pt-2">
                        <button
                          onClick={() => setShowEmptyConfirm(false)}
                          className="rounded-full border-2 border-sogan/40 px-5 py-2 text-xs sm:text-sm font-bold text-sogan hover:bg-sogan/10"
                        >
                          Isi Jawaban Dulu
                        </button>
                        <button
                          onClick={() => confirmSkipEmptyEssay(current)}
                          className="rounded-full bg-marun px-5 py-2 text-xs sm:text-sm font-bold text-krem hover:bg-sogan"
                        >
                          Ya, Lanjut (0 Poin)
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      </div>
    </main>
  );
};
