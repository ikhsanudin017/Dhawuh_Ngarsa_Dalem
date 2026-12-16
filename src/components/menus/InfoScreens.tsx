import type { ReactNode } from "react";
import { ArrowLeft, AlertTriangle, CheckCircle2, BookOpen, Gamepad2 } from "lucide-react";
import { AUTHOR_BIODATA, MATERIAL_CARDS } from "../../data/materials";
import { localizedSummary, localizedMistakes, localizedGlossary, localizedDisclaimer } from "../../data/translatedMaterials";
import { tr } from "../../i18n";
import { useGameStore } from "../../store/useGameStore";
import type { Language } from "../../store/locale";

function ScreenWrapper({ title, subtitle, onBack, children }: { title: string; subtitle: string; onBack: () => void; children: ReactNode }) {
  const language = useGameStore((s) => s.language);
  return <div className="batik-bg h-full w-full overflow-y-auto custom-scroll p-4 sm:p-6"><div className="mx-auto max-w-4xl space-y-4">
    <button onClick={onBack} className="inline-flex items-center gap-2 rounded-full bg-krem px-4 py-2 text-xs sm:text-sm font-bold text-sogan border-2 border-emas shadow hover:bg-emas/30 transition"><ArrowLeft className="w-4 h-4 text-marun"/>{tr("Kembali ke Menu Utama", language)}</button>
    <div className="keraton-card rounded-2xl p-6 sm:p-8 space-y-5"><div className="border-b border-emas/50 pb-4 text-center"><div className="text-xs font-bold uppercase tracking-widest text-marun">{tr(subtitle, language)}</div><h1 className="font-serif text-2xl sm:text-3xl font-bold text-keraton mt-1">{tr(title, language)}</h1></div>{children}</div>
  </div></div>;
}
const guide = {
  id: [
    ["1. Kontrol gerakan tokoh 3D", "Laptop/PC: Gunakan W A S D atau tombol panah untuk berjalan. Tahan Shift untuk lari, seret untuk melihat sekitar, gulir untuk mengatur jarak kamera. Esc membuka menu jeda.", "HP/Tablet: Geser stik analog kiri. Sambil berjalan, seret area kosong untuk melihat sekitar dan tahan tombol Lari."],
    ["2. Membuka 7 titik materi", "Ketuk penunjuk di tengah atas untuk mengikuti rute ke titik belajar atau menghentikannya.", "Dekati papan untuk membaca materi. Untuk membukanya lagi, tekan E atau ketuk Buka materi. Daftar kartu tersedia di ikon buku."],
    ["3. Mengganti karakter", "Pilih karakter di lobi. Di perjalanan, gunakan ikon dua orang untuk berganti karakter tanpa kehilangan posisi atau nilai.", "Perjalanan dilakukan dengan berjalan atau berlari."],
    ["4. Aturan soal dan skor", "Kerjakan 22 soal: 15 pilihan ganda, 5 isian singkat, dan 2 uraian. Skor maksimal 100.", "Pada soal uraian, lanjut tanpa menjawab akan memberi nilai 0 untuk bagian kosong."],
  ],
  jv: [
    ["1. Nggerakake paraga 3D", "Laptop/PC: Gunakna W A S D utawa tombol panah kanggo mlaku. Tahan Shift kanggo mlayu, seret kanggo ndeleng sakupenge, gulir kanggo ngatur kamera. Esc mbukak menu ngaso.", "HP/Tablet: Geser stik analog kiwa. Sambil mlaku, seret papan kosong kanggo ndeleng sakupenge lan tahan tombol Mlayu."],
    ["2. Mbukak 7 titik materi", "Tutul panunjuk ing tengah ndhuwur kanggo ngetutake dalan menyang titik sinau utawa mandheg.", "Cedhaka papan kanggo maca materi. Kanggo mbukak maneh, pencet E utawa tutul Bukak materi. Dhaptar kertu ana ing ikon buku."],
    ["3. Ngganti paraga", "Pilih paraga ing lobi. Nalika lelampahan, gunakna ikon wong loro kanggo ngganti paraga tanpa ilang posisi utawa biji.", "Kowe bisa mlaku utawa mlayu."],
    ["4. Aturan pitakon lan biji", "Garapen 22 pitakon: 15 pilihan ganda, 5 isian cekak, lan 2 uraian. Biji maksimal 100.", "Ing pitakon uraian, yen diterusake tanpa wangsulan, bagean kosong bijine 0."],
  ],
  en: [
    ["1. Move your 3D character", "Laptop/PC: Use W A S D or the arrow keys to walk. Hold Shift to run, drag to look around, scroll to change the camera distance. Esc opens the pause menu.", "Phone/Tablet: Move the left joystick. Drag an empty area to look around while walking, and hold Run to sprint."],
    ["2. Open the seven lesson stops", "Tap the marker at the top center to follow or stop the route to the next learning stop.", "Approach a sign to read its lesson. Press E or tap Open lesson to open it again. Use the book icon for the card list."],
    ["3. Change characters", "Choose a character in the lobby. During the journey, use the two-person icon to switch without losing your position or score.", "You can walk or run through the journey."],
    ["4. Questions and scoring", "Answer 22 questions: 15 multiple choice, 5 short answer, and 2 written response. The maximum score is 100.", "In written questions, continuing without an answer gives the blank part 0 points."],
  ],
} satisfies Record<Language, string[][]>;

export function HowToPlayScreen({ onBack, onStart3D }: { onBack: () => void; onStart3D: () => void }) {
  const language = useGameStore((s) => s.language);
  return <ScreenWrapper title="Cara Penggunaan Games" subtitle="Panduan Bermain" onBack={onBack}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-sogan">{guide[language].map(([title, first, second], i) => <div key={i} className="rounded-xl bg-white/80 border border-emas/60 p-4 space-y-2"><div className="flex items-center gap-2 font-bold text-keraton">{i === 0 ? <Gamepad2 className="w-5 h-5"/> : <BookOpen className="w-5 h-5"/>}{title}</div><p>{first}</p><p>{second}</p></div>)}</div>
    <p className="text-xs italic text-sogan/70">{localizedDisclaimer(language)}</p>
    <div className="text-center pt-2"><button onClick={onStart3D} className="rounded-full bg-marun px-8 py-3 text-sm font-bold text-krem border-2 border-emas shadow-md hover:bg-sogan transition">{tr("Mulai Perjalanan", language)}</button></div>
    <p className="text-center text-xs text-sogan/70"><a className="underline" href="/kredit.txt" target="_blank" rel="noreferrer">{tr("Kredit aset", language)}</a> · {tr("Musik perjalanan oleh", language)} <a className="underline" href="https://commons.wikimedia.org/wiki/File:Gamelan_angka_1_Kraton_Ngayogyakarta.ogg" target="_blank" rel="noopener noreferrer">RTB45, Gamelan angka 1 Kraton Ngayogyakarta</a> (<a className="underline" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>).</p>
  </ScreenWrapper>;
}
export function SummaryScreen({ onBack }: { onBack: () => void }) {
  const language = useGameStore((s) => s.language);
  return <ScreenWrapper title="Rangkuman Materi" subtitle="Intisari Rasio, Senilai & Skala" onBack={onBack}>
    <h2 className="font-serif text-lg font-bold text-keraton">{tr("5 Poin Utama yang Wajib Diingat", language)}</h2>
    <div className="space-y-2.5">{localizedSummary(language).map((point, i) => <div key={i} className="flex items-start gap-3 rounded-xl bg-white/80 border border-emas/60 p-3.5 text-sm text-sogan"><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-keraton text-krem text-xs font-bold">{i + 1}</span><p className="leading-relaxed">{point}</p></div>)}</div>
    <div className="rounded-2xl bg-marun/10 border-2 border-marun/40 p-5 space-y-3"><div className="flex items-center gap-2 font-serif text-lg font-bold text-marun"><AlertTriangle className="w-5 h-5"/>{tr("Kesalahan yang Sering Terjadi (Waspadai!)", language)}</div><ul className="space-y-2 text-sm text-sogan">{localizedMistakes(language).map((m, i) => <li key={i}>• {m}</li>)}</ul></div>
    <p className="text-xs italic text-sogan/70">{localizedDisclaimer(language)}</p>
  </ScreenWrapper>;
}
export function GlossaryScreen({ onBack }: { onBack: () => void }) {
  const language = useGameStore((s) => s.language);
  return <ScreenWrapper title="Glosarium" subtitle="Kamus Istilah Matematika & Budaya Keraton" onBack={onBack}><div className="overflow-hidden rounded-xl border-2 border-emas"><table className="w-full text-left text-sm"><thead className="bg-keraton text-krem"><tr><th className="px-4 py-3 font-serif w-1/3">{tr("Istilah", language)}</th><th className="px-4 py-3 font-serif">{tr("Arti / Penjelasan", language)}</th></tr></thead><tbody className="divide-y divide-emas/40 bg-white/85">{localizedGlossary(language).map((item, i) => <tr key={i}><td className="px-4 py-3 font-bold text-marun">{item.term}</td><td className="px-4 py-3 text-sogan">{item.definition}</td></tr>)}</tbody></table></div></ScreenWrapper>;
}
export function BiodataScreen({ onBack }: { onBack: () => void }) {
  const language = useGameStore((s) => s.language);
  const subject = language === "en" ? "Grade 6 Mathematics (Phase C, Merdeka Curriculum)" : language === "jv" ? "Matematika Kelas VI (Fase C, Kurikulum Merdeka)" : AUTHOR_BIODATA.subject;
  const topic = language === "en" ? "Ratios, direct proportion, and scale through Yogyakarta Palace culture" : language === "jv" ? "Rasio, perbandingan senilai, lan skala adhedhasar budaya Kraton Yogyakarta" : AUTHOR_BIODATA.topic;
  return <ScreenWrapper title="Biodata Penyusun" subtitle="Tim Pengembang & Penyusun Bahan Ajar" onBack={onBack}><div className="rounded-xl bg-keraton/10 border border-keraton/30 p-4 text-center space-y-1"><div className="font-serif text-base font-bold text-keraton">Dhawuh Ngarsa Dalem</div><div className="text-xs font-semibold text-sogan">{subject}</div><div className="text-xs text-sogan/80">{topic}</div></div><p>{tr("Identitas penyusun dan pembimbing belum tersedia dalam bahan yang diterima.", language)}</p></ScreenWrapper>;
}
export function MaterialListDrawer({ visitedPoints, onSelectCard, onClose }: { visitedPoints: number[]; onSelectCard: (id: number) => void; onClose: () => void }) {
  const language = useGameStore((s) => s.language);
  return <div role="dialog" aria-modal="true" aria-label={tr("Daftar Kartu Materi", language)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"><div className="keraton-card w-full max-w-xl rounded-2xl overflow-hidden"><div className="flex items-center justify-between px-5 py-4 border-b border-emas/40"><div><div className="text-[11px] font-bold uppercase tracking-wider text-marun">{tr("Daftar Kartu Materi", language)}</div><h3 className="font-serif text-lg font-bold text-keraton">{tr("7 Titik Belajar Keraton Yogyakarta", language)}</h3></div><button onClick={onClose} className="rounded-full bg-marun px-3.5 py-1 text-xs font-bold text-krem">{tr("Tutup", language)}</button></div><div className="p-4 space-y-2 max-h-[min(70dvh,calc(100dvh-140px))] overflow-y-auto custom-scroll">{MATERIAL_CARDS.map((card) => <button key={card.id} onClick={() => onSelectCard(card.id)} className="w-full flex items-center justify-between rounded-xl border border-emas/60 bg-white/80 p-3 text-left hover:border-marun transition"><div><div className="text-[10px] font-bold uppercase text-marun">{tr("Titik", language)} {card.pointNumber} {tr("dari", language)} 7</div><div className="font-serif font-bold text-sm text-sogan">{tr(card.title, language)}</div></div>{visitedPoints.includes(card.pointNumber) ? <CheckCircle2 className="w-5 h-5 text-keraton shrink-0"/> : <span className="text-[11px] font-semibold text-sogan/60">{tr("Belum dibaca", language)}</span>}</button>)}</div></div></div>;
}
