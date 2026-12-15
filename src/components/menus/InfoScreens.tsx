import React from 'react';
import { ArrowLeft, AlertTriangle, CheckCircle2, BookOpen, Gamepad2, User } from 'lucide-react';
import {
  AUTHOR_BIODATA,
  COMMON_MISTAKES,
  DISCLAIMER_NOTE,
  GLOSSARY_ITEMS,
  MATERIAL_CARDS,
  SUMMARY_POINTS,
} from '../../data/materials';

interface ScreenWrapperProps {
  title: string;
  subtitle: string;
  onBack: () => void;
  children: React.ReactNode;
}

const ScreenWrapper: React.FC<ScreenWrapperProps> = ({ title, subtitle, onBack, children }) => (
  <div className="batik-bg h-full w-full overflow-y-auto custom-scroll p-4 sm:p-6">
    <div className="mx-auto max-w-4xl space-y-4">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-full bg-krem px-4 py-2 text-xs sm:text-sm font-bold text-sogan border-2 border-emas shadow hover:bg-emas/30 transition"
      >
        <ArrowLeft className="w-4 h-4 text-marun" />
        <span>Kembali ke Menu Utama</span>
      </button>

      <div className="keraton-card rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="border-b border-emas/50 pb-4 text-center">
          <div className="text-xs font-bold uppercase tracking-widest text-marun">{subtitle}</div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-keraton mt-1">{title}</h1>
        </div>
        {children}
      </div>
    </div>
  </div>
);

export const HowToPlayScreen: React.FC<{ onBack: () => void; onStart3D: () => void }> = ({
  onBack,
  onStart3D,
}) => (
  <ScreenWrapper title="Cara Penggunaan Games" subtitle="Panduan Bermain" onBack={onBack}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-sogan">
      <div className="rounded-xl bg-white/80 border border-emas/60 p-4 space-y-2">
        <div className="flex items-center gap-2 font-bold text-keraton">
          <Gamepad2 className="w-5 h-5" />
          <span>1. Kontrol Gerakan Avatar 3D</span>
        </div>
        <p>
          • <strong>Laptop/PC:</strong> Gunakan tombol keyboard <code>W A S D</code> atau{' '}
          <code>Panah Atas/Bawah/Kiri/Kanan</code> untuk berjalan dan berbelok.
        </p>
        <p>
          • <strong>HP/Tablet:</strong> Tekan dan tahan tombol <strong>D-Pad 4 Arah</strong> di pojok kiri bawah layar.
        </p>
      </div>

      <div className="rounded-xl bg-white/80 border border-emas/60 p-4 space-y-2">
        <div className="flex items-center gap-2 font-bold text-keraton">
          <BookOpen className="w-5 h-5" />
          <span>2. Membuka 7 Titik Materi</span>
        </div>
        <p>
          • Ikuti panah <strong>Waypoint</strong> di tengah atas layar untuk menuju 7 papan informasi di sepanjang pelataran Keraton.
        </p>
        <p>
          • Masuki lingkaran cahaya di depan papan untuk membuka kartu materi secara otomatis, atau klik tombol <strong>Baca Materi</strong> di kanan bawah.
        </p>
      </div>

      <div className="rounded-xl bg-white/80 border border-emas/60 p-4 space-y-2">
        <div className="font-bold text-keraton">3. Avatar &amp; Kendaraan Luar Keraton</div>
        <p>
          • Pilih avatar favoritmu di Lobby (Abdi Dalem Prajurit, Bagian Masak, Kebersihan, Putri Berkebaya, atau profesi lainnya).
        </p>
        <p>
          • Tekan tombol <strong>Kendaraan</strong> di pojok kanan bawah untuk berganti antara Jalan Kaki, Sepeda, Becak, Motor, atau Mobil saat menjelajah menuju Panggung Krapyak, Alun-Alun, dan Tugu Yogyakarta.
        </p>
      </div>

      <div className="rounded-xl bg-white/80 border border-emas/60 p-4 space-y-2">
        <div className="font-bold text-keraton">4. Aturan Soal, Tombol Next &amp; Skor</div>
        <p>
          • Kerjakan 22 soal berjenjang (15 Pilihan Ganda, 5 Isian Singkat, 2 Uraian) untuk meraih skor maksimal <strong>100</strong>.
        </p>
        <p>
          • Pada <strong>Soal Uraian (U1 &amp; U2)</strong>, tersedia tombol <strong>Next / Soal Selanjutnya</strong>. Jika kamu menekan Next tanpa menjawab, soal tersebut otomatis bernilai <strong>0 poin</strong>.
        </p>
      </div>
    </div>

    <div className="text-center pt-2">
      <button
        onClick={onStart3D}
        className="rounded-full bg-marun px-8 py-3 text-sm font-bold text-krem border-2 border-emas shadow-md hover:bg-sogan transition"
      >
        Siap! Mulai Petualangan 3D Sekarang
      </button>
    </div>
    <p className="text-center text-xs text-sogan/70">
      Musik perjalanan: <a className="underline" href="https://commons.wikimedia.org/wiki/File:Gamelan_angka_1_Kraton_Ngayogyakarta.ogg" target="_blank" rel="noopener noreferrer">RTB45, Gamelan angka 1 Kraton Ngayogyakarta</a> (<a className="underline" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>).
    </p>
  </ScreenWrapper>
);

export const SummaryScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <ScreenWrapper title="Rangkuman Materi" subtitle="Intisari Rasio, Senilai & Skala" onBack={onBack}>
    <div className="space-y-3">
      <h2 className="font-serif text-lg font-bold text-keraton">5 Poin Utama yang Wajib Diingat</h2>
      <div className="space-y-2.5">
        {SUMMARY_POINTS.map((point, idx) => (
          <div
            key={idx}
            className="flex items-start gap-3 rounded-xl bg-white/80 border border-emas/60 p-3.5 text-sm text-sogan"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-keraton text-krem text-xs font-bold">
              {idx + 1}
            </span>
            <p className="leading-relaxed">{point}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="rounded-2xl bg-marun/10 border-2 border-marun/40 p-5 space-y-3">
      <div className="flex items-center gap-2 font-serif text-lg font-bold text-marun">
        <AlertTriangle className="w-5 h-5" />
        <span>Kesalahan yang Sering Terjadi (Waspadai!)</span>
      </div>
      <ul className="space-y-2 text-sm text-sogan">
        {COMMON_MISTAKES.map((m, idx) => (
          <li key={idx} className="flex items-start gap-2">
            <span className="font-bold text-marun">•</span>
            <span>{m}</span>
          </li>
        ))}
      </ul>
    </div>

    <p className="text-xs italic text-sogan/70">{DISCLAIMER_NOTE}</p>
  </ScreenWrapper>
);

export const GlossaryScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <ScreenWrapper title="Glosarium" subtitle="Kamus Istilah Matematika & Budaya Keraton" onBack={onBack}>
    <div className="overflow-hidden rounded-xl border-2 border-emas">
      <table className="w-full text-left text-sm">
        <thead className="bg-keraton text-krem">
          <tr>
            <th className="px-4 py-3 font-serif w-1/3">Istilah</th>
            <th className="px-4 py-3 font-serif">Arti / Penjelasan</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-emas/40 bg-white/85">
          {GLOSSARY_ITEMS.map((item, idx) => (
            <tr key={idx} className="hover:bg-krem/70">
              <td className="px-4 py-3 font-bold text-marun">{item.term}</td>
              <td className="px-4 py-3 text-sogan">{item.definition}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </ScreenWrapper>
);

export const BiodataScreen: React.FC<{ onBack: () => void }> = ({ onBack }) => (
  <ScreenWrapper title="Biodata Penyusun" subtitle="Tim Pengembang & Penyusun Bahan Ajar" onBack={onBack}>
    <div className="rounded-xl bg-keraton/10 border border-keraton/30 p-4 text-center space-y-1">
      <div className="font-serif text-base font-bold text-keraton">{AUTHOR_BIODATA.gameTitle}</div>
      <div className="text-xs font-semibold text-sogan">{AUTHOR_BIODATA.subject}</div>
      <div className="text-xs text-sogan/80">{AUTHOR_BIODATA.topic}</div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {AUTHOR_BIODATA.authors.map((a, idx) => (
        <div
          key={idx}
          className="rounded-2xl bg-white/85 border-2 border-emas/60 p-5 flex items-start gap-4"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-sogan text-emas border-2 border-emas">
            <User className="w-7 h-7" />
          </div>
          <div className="space-y-1 text-sm text-sogan">
            <div className="text-[11px] font-bold uppercase tracking-wider text-marun">
              {a.role}
            </div>
            <div className="font-serif text-base font-bold text-keraton">{a.name}</div>
            <div className="text-xs text-sogan/80">NIM/NIP: {a.nim}</div>
            <div className="text-xs text-sogan/80">{a.institution}</div>
            <div className="text-xs text-sogan/70">{a.email}</div>
          </div>
        </div>
      ))}
    </div>

    <p className="text-xs text-center text-sogan/70">
      *Edit data profil penyusun secara langsung pada file <code>src/data/materials.ts</code> (konstanta <code>AUTHOR_BIODATA</code>).
    </p>
  </ScreenWrapper>
);

export const MaterialListDrawer: React.FC<{
  visitedPoints: number[];
  onSelectCard: (id: number) => void;
  onClose: () => void;
}> = ({ visitedPoints, onSelectCard, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
    <div className="keraton-card w-full max-w-xl rounded-2xl overflow-hidden">
      <div className="flex items-center justify-between px-5 py-4 border-b border-emas/40">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-marun">
            Daftar Kartu Materi
          </div>
          <h3 className="font-serif text-lg font-bold text-keraton">
            7 Titik Belajar Keraton Yogyakarta
          </h3>
        </div>
        <button
          onClick={onClose}
          className="rounded-full bg-marun px-3.5 py-1 text-xs font-bold text-krem"
        >
          Tutup
        </button>
      </div>
      <div className="p-4 space-y-2 max-h-[70vh] overflow-y-auto custom-scroll">
        {MATERIAL_CARDS.map((card) => {
          const visited = visitedPoints.includes(card.pointNumber);
          return (
            <button
              key={card.id}
              onClick={() => onSelectCard(card.id)}
              className="w-full flex items-center justify-between rounded-xl border border-emas/60 bg-white/80 p-3 text-left hover:border-marun transition"
            >
              <div>
                <div className="text-[10px] font-bold uppercase text-marun">
                  Titik {card.pointNumber} dari 7
                </div>
                <div className="font-serif font-bold text-sm text-sogan">{card.title}</div>
              </div>
              {visited ? (
                <CheckCircle2 className="w-5 h-5 text-keraton shrink-0" />
              ) : (
                <span className="text-[11px] font-semibold text-sogan/60">Belum dibaca</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  </div>
);
