import React from "react";
import { ArrowLeft, ArrowRight, Play, Trophy, RotateCcw } from "lucide-react";
import {
  close,
  question,
  resetQuiz,
  set,
  show,
  useGameStore,
} from "../../store/useGameStore";
import { bank, report } from "../../game/lesson";
const groups = {
  level1: [0, 5],
  level2: [5, 10],
  level3: [10, 15],
  short: [15, 20],
  essay: [20, 22],
};
type QuizSection = keyof typeof groups;
export const QuizMenu: React.FC = () => {
  const { data, student, active } = useGameStore();
  const { total: totalScore, next, rank } = report(data.answers);
  function startQuiz(section: QuizSection | "all") {
    set({ mode: section === "all" ? "all" : "section" });
    if (section === "all") return next < 0 ? show("results") : question(next);
    const [from, to] = groups[section];
    const open = bank.findIndex(
      (_, i) => i >= from && i < to && !data.answers[i],
    );
    question(open < 0 ? from : open);
  }
  const sections: {
    id: QuizSection;
    badge: string;
    title: string;
    desc: string;
    maxPoints: number;
  }[] = [
    {
      id: "level1",
      badge: "Level 1 • No. 1–5",
      title: "Pilihan Ganda: Rasio",
      desc: "5 soal pilihan ganda menyederhanakan rasio dan menyamakan satuan.",
      maxPoints: 20,
    },
    {
      id: "level2",
      badge: "Level 2 • No. 6–10",
      title: "Pilihan Ganda: Perbandingan Senilai",
      desc: "5 soal pilihan ganda konteks Gunungan Grebeg, Gudeg, Batik, dan Delman.",
      maxPoints: 20,
    },
    {
      id: "level3",
      badge: "Level 3 • No. 11–15",
      title: "Pilihan Ganda: Skala & Maket",
      desc: "5 soal pilihan ganda jarak peta, jarak sesungguhnya, skala, dan maket.",
      maxPoints: 20,
    },
    {
      id: "short",
      badge: "Ronde Isian • No. 16–20",
      title: "Isian Singkat: Ronde Juru Peta",
      desc: "5 soal isian singkat menguji ketelitian perhitungan dan satuan.",
      maxPoints: 20,
    },
    {
      id: "essay",
      badge: "Tantangan Akhir • U1 & U2",
      title: "Soal Uraian: Tantangan Juru Peta Keraton",
      desc: "2 soal uraian langkah kerja & hasil akhir (tersedia tombol Next; kosong = 0 poin).",
      maxPoints: 20,
    },
  ];

  return (
    <main className="quiz-page custom-scroll">
      <div className="quiz-shell">
        <header className="quiz-topbar">
          <button onClick={close}>
            <ArrowLeft size={17} /> {active ? "Ke perjalanan" : "Ke lobi"}
          </button>
          <div>
            <button onClick={() => show("results")}>
              <Trophy size={16} /> Skor {totalScore}/100
            </button>
            <button onClick={resetQuiz}>
              <RotateCcw size={16} /> Ulangi
            </button>
          </div>
        </header>
        <section className="quiz-menu-hero">
          <span className="quiz-kicker">MISI BERHITUNG KERATON YOGYAKARTA</span>
          <p>
            {student?.name} · {student?.classroom} · {rank}
          </p>
          <h1>Latihan & tantangan</h1>
          <p>
            Kerjakan 22 soal untuk menuntaskan misi, atau pilih satu bagian
            untuk berlatih.
          </p>
          <button className="quiz-main-cta" onClick={() => startQuiz("all")}>
            <Play size={17} fill="currentColor" />{" "}
            {next === -1
              ? "Lihat hasil"
              : next > 0
                ? "Lanjutkan misi"
                : "Mulai misi lengkap"}{" "}
            <ArrowRight size={17} />
          </button>
        </section>
        <section className="quiz-menu-sections" aria-label="Pilih bagian soal">
          <div className="quiz-section-title">
            <h2>Pilih bagian</h2>
            <span>5 bagian · 100 poin</span>
          </div>
          <div className="quiz-section-list">
            {sections.map((sec, index) => (
              <button key={sec.id} onClick={() => startQuiz(sec.id)}>
                <span className="quiz-section-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="quiz-section-copy">
                  <small>{sec.badge}</small>
                  <strong>{sec.title}</strong>
                  <span>{sec.desc}</span>
                </span>
                <span className="quiz-section-points">
                  {sec.maxPoints} poin
                </span>
                <ArrowRight size={20} />
              </button>
            ))}
          </div>
        </section>
        <section className="mt-6">
          <h2 className="font-serif text-xl">
            Pilih nomor untuk mengerjakan atau meninjau
          </h2>
          <div className="question-index">
            {bank.map((q, i) => (
              <button
                key={i}
                className={data.answers[i] ? "answered" : ""}
                onClick={() => {
                  set({ mode: "section" });
                  question(i);
                }}
                aria-label={
                  "Soal " + q.id + (data.answers[i] ? ", sudah dijawab" : "")
                }
              >
                {q.id}
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
