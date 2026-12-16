import React from 'react';
import { MaterialCard } from '../../data/materials';
import { tr } from '../../i18n';
import type { Language } from '../../store/locale';

interface Props {
  type: MaterialCard['svgType'];
  language: Language;
}

export const MaterialIllustration: React.FC<Props> = ({ type, language }) => {
  const label = (text: string) => tr(text, language);
  switch (type) {
    case 'sumbu':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-auto rounded-lg bg-[#FDFBF4] border border-emas/50">
          <rect width="320" height="200" fill="#FDFBF4" />
          {/* Dashed Sumbu Filosofi line */}
          <line x1="40" y1="105" x2="280" y2="105" stroke="#8B261D" strokeWidth="3" strokeDasharray="6 4" />
          {/* Panggung Krapyak (Selatan) */}
          <g transform="translate(32, 68)">
            <rect x="0" y="20" width="38" height="30" fill="#EFE4C8" stroke="#3E2723" strokeWidth="2" />
            <rect x="6" y="10" width="26" height="10" fill="#C8A24A" stroke="#3E2723" strokeWidth="1.5" />
            <rect x="14" y="32" width="10" height="18" rx="4" fill="#3E2723" />
            <text x="19" y="66" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3E2723">{label("Krapyak")}</text>
            <text x="19" y="77" textAnchor="middle" fontSize="8" fill="#6D4C41">{label("(Selatan)")}</text>
          </g>
          {/* Keraton Yogyakarta (Tengah) */}
          <g transform="translate(120, 52)">
            <polygon points="40,0 0,28 80,28" fill="#8B261D" stroke="#3E2723" strokeWidth="2" />
            <polygon points="40,8 12,28 68,28" fill="#A93226" />
            <rect x="8" y="28" width="64" height="36" fill="#FAF3DF" stroke="#3E2723" strokeWidth="2" />
            <rect x="18" y="28" width="6" height="36" fill="#1E5631" />
            <rect x="56" y="28" width="6" height="36" fill="#1E5631" />
            <rect x="33" y="42" width="14" height="22" fill="#C8A24A" stroke="#3E2723" strokeWidth="1.5" />
            <text x="40" y="82" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1E5631">{label("Keraton")}</text>
          </g>
          {/* Tugu Yogyakarta (Utara) */}
          <g transform="translate(245, 50)">
            <rect x="14" y="46" width="24" height="18" fill="#FAF3DF" stroke="#3E2723" strokeWidth="2" />
            <rect x="20" y="18" width="12" height="28" fill="#FAF3DF" stroke="#3E2723" strokeWidth="2" />
            <polygon points="26,2 21,18 31,18" fill="#C8A24A" stroke="#3E2723" strokeWidth="1.5" />
            <text x="26" y="82" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3E2723">{label("Tugu")}</text>
            <text x="26" y="93" textAnchor="middle" fontSize="8" fill="#6D4C41">{label("(Utara)")}</text>
          </g>
          <text x="160" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1E5631">{label("Garis Sumbu Filosofi Yogyakarta")}</text>
        </svg>
      );

    case 'rasio':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-auto rounded-lg bg-[#FDFBF4] border border-emas/50">
          <rect width="320" height="200" fill="#FDFBF4" />
          <text x="160" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1E5631">{label("Pola Kain Batik Parang (3 : 5)")}</text>
          {/* Kain Batik */}
          <rect x="30" y="40" width="260" height="90" rx="8" fill="#FAF3DF" stroke="#3E2723" strokeWidth="2" />
          {/* 3 garis merah */}
          <rect x="46" y="55" width="24" height="60" rx="3" fill="#8B261D" />
          <rect x="76" y="55" width="24" height="60" rx="3" fill="#8B261D" />
          <rect x="106" y="55" width="24" height="60" rx="3" fill="#8B261D" />
          {/* 5 garis cokelat */}
          <rect x="148" y="55" width="22" height="60" rx="3" fill="#6D4C41" />
          <rect x="175" y="55" width="22" height="60" rx="3" fill="#6D4C41" />
          <rect x="202" y="55" width="22" height="60" rx="3" fill="#6D4C41" />
          <rect x="229" y="55" width="22" height="60" rx="3" fill="#6D4C41" />
          <rect x="256" y="55" width="22" height="60" rx="3" fill="#6D4C41" />
          <text x="88" y="152" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#8B261D">{label("3 Garis Merah")}</text>
          <text x="213" y="152" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#5D4037">{label("5 Garis Cokelat")}</text>
          <rect x="95" y="164" width="130" height="24" rx="12" fill="#1E5631" />
          <text x="160" y="180" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#FAF3DF">{label("Rasio = 3 : 5")}</text>
        </svg>
      );

    case 'senilai':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-auto rounded-lg bg-[#FDFBF4] border border-emas/50">
          <rect width="320" height="200" fill="#FDFBF4" />
          <text x="160" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1E5631">{label("Grebeg Keraton: Gunungan & Rengginang")}</text>
          {/* 1 Gunungan */}
          <g transform="translate(36, 46)">
            <polygon points="36,4 6,84 66,84" fill="#1E5631" stroke="#3E2723" strokeWidth="2" />
            <circle cx="36" cy="30" r="6" fill="#C8A24A" />
            <circle cx="26" cy="52" r="6" fill="#FAF3DF" />
            <circle cx="46" cy="52" r="6" fill="#FAF3DF" />
            <circle cx="20" cy="72" r="6" fill="#C8A24A" />
            <circle cx="36" cy="72" r="6" fill="#8B261D" />
            <circle cx="52" cy="72" r="6" fill="#C8A24A" />
            <text x="36" y="102" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#3E2723">{label("1 Gunungan")}</text>
            <text x="36" y="116" textAnchor="middle" fontSize="10" fill="#8B261D">{label("= 6 Rengginang")}</text>
          </g>
          {/* Arrow */}
          <text x="148" y="96" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#C8A24A">{label("× 2 →")}</text>
          {/* 2 Gunungan */}
          <g transform="translate(182, 46)">
            <polygon points="28,14 4,84 52,84" fill="#1E5631" stroke="#3E2723" strokeWidth="2" />
            <polygon points="78,14 54,84 102,84" fill="#1E5631" stroke="#3E2723" strokeWidth="2" />
            <circle cx="28" cy="48" r="5" fill="#C8A24A" />
            <circle cx="78" cy="48" r="5" fill="#C8A24A" />
            <text x="53" y="102" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#3E2723">{label("2 Gunungan")}</text>
            <text x="53" y="116" textAnchor="middle" fontSize="10" fill="#8B261D">{label("= 12 Rengginang")}</text>
          </g>
          <rect x="45" y="170" width="230" height="22" rx="11" fill="#EFE4C8" stroke="#C8A24A" />
          <text x="160" y="185" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#3E2723">{label("Bertambah dengan perbandingan tetap!")}</text>
        </svg>
      );

    case 'skala-peta':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-auto rounded-lg bg-[#FDFBF4] border border-emas/50">
          <rect width="320" height="200" fill="#FDFBF4" />
          <text x="160" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1E5631">{label("Membaca Skala Peta (1 : 50.000)")}</text>
          {/* Map paper */}
          <rect x="34" y="42" width="110" height="90" rx="6" fill="#FAF3DF" stroke="#C8A24A" strokeWidth="2.5" />
          <line x1="52" y1="88" x2="124" y2="88" stroke="#8B261D" strokeWidth="4" />
          <circle cx="52" cy="88" r="5" fill="#1E5631" />
          <circle cx="124" cy="88" r="5" fill="#1E5631" />
          <text x="89" y="75" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#8B261D">{label("1 cm di Peta")}</text>
          <text x="89" y="114" textAnchor="middle" fontSize="9" fill="#5D4037">{label("Peta Jogja")}</text>
          {/* Equals */}
          <text x="168" y="92" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#C8A24A">{label("=")}</text>
          {/* Real World */}
          <rect x="192" y="42" width="100" height="90" rx="6" fill="#E8F5E9" stroke="#1E5631" strokeWidth="2" />
          <text x="242" y="72" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#1E5631">{label("50.000 cm")}</text>
          <text x="242" y="92" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#3E2723">{label("= 500 m")}</text>
          <text x="242" y="112" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#8B261D">{label("= 0,5 km")}</text>
          <text x="160" y="168" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#3E2723">{label("Skala = Jarak Peta : Jarak Sesungguhnya")}</text>
        </svg>
      );

    case 'jarak-sesungguhnya':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-auto rounded-lg bg-[#FDFBF4] border border-emas/50">
          <rect width="320" height="200" fill="#FDFBF4" />
          <text x="160" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1E5631">{label("Mencari Jarak Sesungguhnya")}</text>
          <rect x="24" y="42" width="272" height="44" rx="8" fill="#FAF3DF" stroke="#C8A24A" strokeWidth="2" />
          <text x="160" y="61" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#3E2723">{label("Jarak Tugu – Keraton di Peta = 4 cm")}</text>
          <text x="160" y="77" textAnchor="middle" fontSize="10" fill="#8B261D">{label("Skala 1 : 50.000 → 4 × 50.000 = 200.000 cm = 2 km")}</text>
          {/* Tangga satuan */}
          <g transform="translate(36, 102)">
            <rect x="0" y="40" width="70" height="26" rx="4" fill="#8B261D" />
            <text x="35" y="57" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FAF3DF">{label("cm")}</text>
            <text x="86" y="45" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3E2723">{label("÷100")}</text>
            <rect x="100" y="22" width="70" height="26" rx="4" fill="#C8A24A" />
            <text x="135" y="39" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#3E2723">{label("m")}</text>
            <text x="186" y="27" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#3E2723">{label("÷1.000")}</text>
            <rect x="200" y="4" width="60" height="26" rx="4" fill="#1E5631" />
            <text x="230" y="21" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#FAF3DF">{label("km")}</text>
          </g>
          <text x="160" y="188" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#1E5631">{label("Tips Cepat: cm ke km langsung dibagi 100.000")}</text>
        </svg>
      );

    case 'jarak-peta-skala':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-auto rounded-lg bg-[#FDFBF4] border border-emas/50">
          <rect width="320" height="200" fill="#FDFBF4" />
          <text x="160" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1E5631">{label("Segitiga Rumus Jarak & Skala")}</text>
          {/* Segitiga JP - S - JS */}
          <polygon points="160,38 78,158 242,158" fill="#FAF3DF" stroke="#3E2723" strokeWidth="2.5" />
          <line x1="114" y1="106" x2="206" y2="106" stroke="#C8A24A" strokeWidth="2.5" />
          <line x1="160" y1="106" x2="160" y2="158" stroke="#C8A24A" strokeWidth="2.5" />
          <text x="160" y="92" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#8B261D">{label("JP")}</text>
          <text x="128" y="142" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#1E5631">{label("S")}</text>
          <text x="192" y="142" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#3E2723">{label("JS")}</text>
          <text x="160" y="182" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#3E2723">{label("JP = Jarak Peta | S = Skala | JS = Jarak Sesungguhnya")}</text>
        </svg>
      );

    case 'maket-denah':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-auto rounded-lg bg-[#FDFBF4] border border-emas/50">
          <rect width="320" height="200" fill="#FDFBF4" />
          <text x="160" y="24" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#1E5631">{label("Maket Pendapa Keraton (Skala 1 : 100)")}</text>
          {/* Pendapa roof & pillars */}
          <polygon points="160,44 76,92 244,92" fill="#8B261D" stroke="#3E2723" strokeWidth="2" />
          <rect x="96" y="92" width="128" height="44" fill="#FAF3DF" stroke="#3E2723" strokeWidth="2" />
          <rect x="108" y="92" width="8" height="44" fill="#1E5631" />
          <rect x="156" y="92" width="8" height="44" fill="#1E5631" />
          <rect x="204" y="92" width="8" height="44" fill="#1E5631" />
          {/* Dimension line */}
          <line x1="96" y1="150" x2="224" y2="150" stroke="#C8A24A" strokeWidth="2.5" />
          <text x="160" y="168" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#3E2723">{label("Lebar Maket 30 cm → Lebar Asli 30 m")}</text>
          <text x="160" y="186" textAnchor="middle" fontSize="9.5" fill="#1E5631">{label("Semakin kecil penyebut skala, semakin detail gambarnya!")}</text>
        </svg>
      );
  }
};
