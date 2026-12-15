import React from 'react';
import { ArrowLeft, ArrowRight, Play, Trophy, RotateCcw } from 'lucide-react';
import { QuizSection, useGameStore } from '../../store/useGameStore';
import { ESSAY_QUESTIONS, MCQ_QUESTIONS, SHORT_QUESTIONS } from '../../data/questions';
import { evaluateShortAnswer, getMCQScore } from '../../utils/scoring';

export const QuizMenu: React.FC = () => {
  const {
    mcqAnswers,
    shortAnswers,
    essayScores,
    setScreen,
    startQuiz,
    resetAllQuiz,
  } = useGameStore();

  const mcqScore = getMCQScore(MCQ_QUESTIONS, mcqAnswers);
  const shortScore = SHORT_QUESTIONS.reduce(
    (acc, q) => acc + (evaluateShortAnswer(q, shortAnswers[q.id] || '') ? q.maxPoints : 0),
    0
  );
  const essayScore = ESSAY_QUESTIONS.reduce((acc, q) => acc + (essayScores[q.id] ?? 0), 0);
  const totalScore = mcqScore + shortScore + essayScore;

  const sections: {
    id: QuizSection;
    badge: string;
    title: string;
    rank: string;
    desc: string;
    maxPoints: number;
  }[] = [
    {
      id: 'level1',
      badge: 'Level 1 • No. 1–5',
      title: 'Pilihan Ganda: Rasio',
      rank: 'Pangkat: Abdi Dalem Magang',
      desc: '5 soal pilihan ganda menyederhanakan rasio dan menyamakan satuan.',
      maxPoints: 20,
    },
    {
      id: 'level2',
      badge: 'Level 2 • No. 6–10',
      title: 'Pilihan Ganda: Perbandingan Senilai',
      rank: 'Pangkat: Abdi Dalem Teliti',
      desc: '5 soal pilihan ganda konteks Gunungan Grebeg, Gudeg, Batik, dan Delman.',
      maxPoints: 20,
    },
    {
      id: 'level3',
      badge: 'Level 3 • No. 11–15',
      title: 'Pilihan Ganda: Skala & Maket',
      rank: 'Pangkat: Juru Peta Muda',
      desc: '5 soal pilihan ganda jarak peta, jarak sesungguhnya, skala, dan maket.',
      maxPoints: 20,
    },
    {
      id: 'short',
      badge: 'Ronde Isian • No. 16–20',
      title: 'Isian Singkat: Ronde Juru Peta',
      rank: 'Pangkat: Calon Juru Peta Keraton',
      desc: '5 soal isian singkat menguji ketelitian perhitungan dan satuan.',
      maxPoints: 20,
    },
    {
      id: 'essay',
      badge: 'Tantangan Akhir • U1 & U2',
      title: 'Soal Uraian: Tantangan Juru Peta Keraton',
      rank: 'Pangkat: Juru Peta Keraton',
      desc: '2 soal uraian langkah kerja & hasil akhir (tersedia tombol Next; kosong = 0 poin).',
      maxPoints: 20,
    },
  ];

  return (
    <main className="quiz-page custom-scroll">
      <div className="quiz-shell">
        <header className="quiz-topbar">
          <button onClick={() => setScreen('lobby')}><ArrowLeft size={17} /> Kembali ke lobi</button>
          <div><button onClick={() => setScreen('quiz-result')}><Trophy size={16} /> Skor {totalScore}/100</button><button onClick={resetAllQuiz}><RotateCcw size={16} /> Ulangi</button></div>
        </header>
        <section className="quiz-menu-hero">
          <span className="quiz-kicker">MISI BERHITUNG KERATON YOGYAKARTA</span>
          <h1>Latihan & tantangan</h1>
          <p>Kerjakan 22 soal untuk menuntaskan misi, atau pilih satu bagian untuk berlatih.</p>
          <button className="quiz-main-cta" onClick={() => startQuiz('all')}><Play size={17} fill="currentColor" /> Mulai misi lengkap <ArrowRight size={17} /></button>
        </section>
        <section className="quiz-menu-sections" aria-label="Pilih bagian soal">
          <div className="quiz-section-title"><h2>Pilih bagian</h2><span>5 bagian · 100 poin</span></div>
          <div className="quiz-section-list">{sections.map((sec, index) => <button key={sec.id} onClick={() => startQuiz(sec.id)}>
            <span className="quiz-section-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="quiz-section-copy"><small>{sec.badge}</small><strong>{sec.title}</strong><span>{sec.desc}</span></span>
            <span className="quiz-section-points">{sec.maxPoints} poin</span><ArrowRight size={20} />
          </button>)}</div>
        </section>
      </div>
    </main>
  );
};
