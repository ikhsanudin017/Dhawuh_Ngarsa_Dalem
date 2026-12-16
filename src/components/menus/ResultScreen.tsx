import React from "react";
import { Home, ClipboardList, Award, RotateCcw } from "lucide-react";
import { lobby, resetQuiz, show, useGameStore } from "../../store/useGameStore";
import { getPredicate } from "../../utils/scoring";
import { report, bank } from "../../game/lesson";
import { onboarding } from "../../store/locale";
import { tr } from "../../i18n";
import { localizedQuestion } from "../../data/translatedQuiz";

export const ResultScreen: React.FC = () => {
  const { student, data, language } = useGameStore();
  const t = (text: string) => tr(text, language);
  const {
    totals,
    total: totalScore,
    next,
    rank,
    category,
    review,
  } = report(data.answers);
  const [mcqScore, shortScore, u1, u2] = totals,
    essayScore = u1 + u2;
  const predicate = getPredicate(totalScore);
  return (
    <main className="quiz-page custom-scroll quiz-result-page">
      <div className="quiz-result-paper w-full max-w-2xl p-6 sm:p-8 text-center space-y-6 my-auto">
        <div className="space-y-1">
          <div className="text-xs font-bold uppercase tracking-widest text-marun">
            {next < 0
              ? t("Hasil Akhir Misi Juru Peta")
              : t("Hasil Sementara Misi Juru Peta")}
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-keraton">
            {student?.name}
          </h1>
          <img
            className="mx-auto h-16 w-16 rounded-full object-cover object-top border border-emas"
            src={"/illustrations/" + data.avatar + ".webp"}
            alt=""
          />
          <p className="font-semibold">
            {t("Karakter")}: {onboarding(language)[data.avatar]}
          </p>
          <p>
            {next < 0 ? t("Latihan selesai") : t("Latihan belum selesai")} ·{" "}
            {Object.keys(data.answers).length}/22 {t("soal")} · {data.read.length}/7 {t("materi dibaca")} · {data.visited.length}/7 {t("titik dikunjungi")}
          </p>
        </div>

        {/* Big Score Circle */}
        <div className="mx-auto flex h-36 w-36 flex-col items-center justify-center rounded-full bg-sogan text-krem border-4 border-emas shadow-xl">
          <span className="text-5xl font-extrabold text-emas leading-none">
            {totalScore}
          </span>
          <span className="text-xs font-semibold text-krem/80 mt-1">
            {t("dari")} 100
          </span>
        </div>

        {/* Predicate & Final Rank */}
        <div className="space-y-2">
          <span
            className={`inline-block rounded-full px-5 py-1.5 text-sm font-bold shadow ${predicate.colorClass}`}
          >
            {t("Predikat")} {t(category)}
          </span>
          <div className="flex items-center justify-center gap-2 font-serif text-lg font-bold text-sogan">
            <Award className="w-5 h-5 text-emas fill-emas" />
            <span>{t("Pangkat")} {t(rank)}</span>
          </div>
          <p className="text-xs sm:text-sm text-sogan/80 max-w-md mx-auto">
            {t(predicate.message)}
          </p>
        </div>

        {/* Breakdown Cards */}
        <div className="quiz-score-breakdown grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl bg-white/85 border border-emas p-3">
            <div className="text-[11px] font-bold text-sogan/70">
              {t("Pilihan Ganda")}
            </div>
            <div className="text-xl font-extrabold text-keraton mt-1">
              {mcqScore}
              <span className="text-xs font-normal text-sogan/60"> / 60</span>
            </div>
          </div>
          <div className="rounded-xl bg-white/85 border border-emas p-3">
            <div className="text-[11px] font-bold text-sogan/70">
              {t("Isian Singkat")}
            </div>
            <div className="text-xl font-extrabold text-keraton mt-1">
              {shortScore}
              <span className="text-xs font-normal text-sogan/60"> / 20</span>
            </div>
          </div>
          <div className="rounded-xl bg-white/85 border border-emas p-3">
            <div className="text-[11px] font-bold text-sogan/70">
              {t("Soal Uraian")}
            </div>
            <div className="text-xl font-extrabold text-keraton mt-1">
              {essayScore}
              <span className="text-xs font-normal text-sogan/60"> / 20</span>
            </div>
          </div>
        </div>

        {(data.answers[20] || data.answers[21]) && (
          <div className="quiz-result-explanations text-left text-xs text-sogan">
            <div className="font-bold text-marun uppercase">
              {t("Pembahasan soal uraian")}
            </div>
            {[20, 21].map(
              (i) =>
                data.answers[i] && (
                  <details key={i}>
                    <summary>
                      {bank[i].id} · {t("Skor")} {totals[i - 18]}/10
                    </summary>
                    <p>{localizedQuestion(i, language).explain}</p>
                  </details>
                ),
            )}
            <p>
              {review ? t("Ada langkah yang belum dikenali.") + " " : ""}{t("Mintalah guru memeriksa kembali penilaian otomatis uraian.")}
            </p>
          </div>
        )}
        {/* MANDATORY NAVIGATION BUTTONS */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={lobby}
            className="inline-flex items-center gap-2 rounded-full bg-sogan px-6 py-3 text-sm font-bold text-krem border-2 border-emas shadow hover:bg-keraton transition"
          >
            <Home className="w-4 h-4 text-emas" />
            <span>{t("Kembali ke Menu Utama")}</span>
          </button>

          <button
            onClick={() => show("menu")}
            className="inline-flex items-center gap-2 rounded-full bg-marun px-6 py-3 text-sm font-bold text-krem border-2 border-emas shadow hover:bg-sogan transition"
          >
            <ClipboardList className="w-4 h-4 text-emas" />
            <span>{t("Kembali ke Menu Soal")}</span>
          </button>

          <button
            onClick={resetQuiz}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-3 text-xs font-bold text-sogan border-2 border-sogan/30 hover:bg-emas/20 transition"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t("Ulangi")}</span>
          </button>
        </div>
      </div>
    </main>
  );
};
