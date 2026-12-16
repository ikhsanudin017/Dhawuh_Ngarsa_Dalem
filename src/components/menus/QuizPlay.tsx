import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  advance,
  blank,
  edit,
  get,
  show,
  submit,
  useGameStore,
} from "../../store/useGameStore";
import { bank, grade, prompts, essay, report, levels } from "../../game/lesson";
import { localizedQuestion, localizedOption } from "../../data/translatedQuiz";
import { tr } from "../../i18n";

export function QuizPlay() {
  const { i, data, student, language } = useGameStore();
  const t = (text: string) => tr(text, language);
  const q = bank[i],
    translated = localizedQuestion(i, language),
    submitted = data.answers[i],
    values = submitted ?? data.drafts[i] ?? blank(i);
  const [error, setError] = useState(false);
  const { total, rank } = report(data.answers);
  function send() {
    if (get().i !== i || get().page !== "quiz") return;
    if (submitted || i >= 20) {
      if (!submitted && !submit(i)) return;
      if (get().page === "quiz" && get().i === i) advance(i);
    } else if (!submit(i)) setError(true);
    else
      requestAnimationFrame(() =>
        document
          .querySelector(".quiz-feedback")
          ?.scrollIntoView({ block: "nearest" }),
      );
  }
  return (
    <main className="quiz-page custom-scroll">
      <div className="quiz-shell quiz-shell-narrow">
        <header className="quiz-topbar">
          <button onClick={() => show("menu")}>
            <ArrowLeft size={17} /> {t("Menu soal")}
          </button>
          <span>
            {t(rank)} · {total}/100
          </span>
        </header>
        <div className="quiz-kicker">
          {student?.name} · {t(levels[Math.floor(i / 5)])}
        </div>
        <progress
          aria-label={t("Jumlah soal dijawab")}
          className="w-full my-4 accent-marun"
          max={22}
          value={Object.keys(data.answers).length}
        />
        <section className="quiz-paper">
          <h1 className="quiz-prompt">
            {q.id}. {translated.q}
          </h1>
          {i < 15 ? (
            <div className="quiz-options">
              {data.order[i].map((idx, j) => {
                const text = q.options[idx],
                  picked = values[0] === text;
                return (
                  <button
                    key={idx}
                    disabled={!!submitted}
                    aria-pressed={picked}
                    className={
                      "quiz-option " +
                      (submitted && text === q.correct
                        ? "border-keraton bg-green-100"
                        : picked
                          ? "border-marun bg-orange-100"
                          : "border-emas/50")
                    }
                    onClick={() => {
                      edit(i, 0, text);
                      setError(false);
                    }}
                  >
                    <span className="rounded-full px-3 py-1">{"ABCD"[j]}</span>
                    <span>{localizedOption(text, language)}</span>
                  </button>
                );
              })}
            </div>
          ) : i < 20 ? (
            <label>
              {t("Jawabanmu")}
              <input
                className="quiz-input"
                maxLength={650}
                autoComplete="off"
                value={values[0]}
                readOnly={!!submitted}
                onChange={(e) => {
                  edit(i, 0, e.target.value);
                  setError(false);
                }}
              />
            </label>
          ) : (
            <>
              <p className="text-sm">
                {t("Tulis satu hitungan per baris dan sertakan satuan di hasil akhir. Bagian yang dikosongkan bernilai 0. Guru dapat meninjau langkah yang belum dikenali.")}
              </p>
              {prompts[i - 20].map((label, p) => (
                <fieldset className="my-4 min-w-0" key={label}>
                  <legend className="font-bold text-keraton">
                    {p ? "b" : "a"}. {t(label)}
                  </legend>
                  <label>
                    {t("Langkah pengerjaan")}
                    <textarea
                      maxLength={650}
                      className="quiz-input"
                      rows={3}
                      readOnly={!!submitted}
                      value={values[p * 2]}
                      onChange={(e) => edit(i, p * 2, e.target.value)}
                    />
                  </label>
                  <label>
                    {t("Hasil akhir")}
                    <input
                      className="quiz-input"
                      maxLength={650}
                      autoComplete="off"
                      readOnly={!!submitted}
                      value={values[p * 2 + 1]}
                      onChange={(e) => edit(i, p * 2 + 1, e.target.value)}
                    />
                  </label>
                  {submitted && (
                    <strong>
                      {
                        essay(
                          (i - 20) * 2 + p,
                          values[p * 2],
                          values[p * 2 + 1],
                        ).points
                      }
                      /5 {t("poin")}
                    </strong>
                  )}
                </fieldset>
              ))}
            </>
          )}
          {error && (
            <p role="alert" className="text-marun mt-3">
              {i < 15 ? t("Pilih satu jawaban.") : t("Isi jawaban terlebih dahulu.")}
            </p>
          )}
          {submitted && (
            <div
              role="status"
              className="quiz-feedback p-4 rounded-lg border-emas bg-krem"
            >
              <strong>
                {grade(i, values)}/{i < 20 ? 4 : 10} {t("poin")} · {t("Jawaban benar")}{" "}
                {localizedOption(q.correct, language)}
              </strong>
              <p>{translated.explain}</p>
            </div>
          )}
          <button className="quiz-main-cta" onClick={send}>
            {i >= 20 ? t("Lanjutkan") : submitted ? t("Lanjutkan") : t("Periksa jawaban")}
            <ArrowRight size={16} />
          </button>
        </section>
      </div>
    </main>
  );
}
