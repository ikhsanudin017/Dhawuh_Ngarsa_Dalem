export type QuestionType = 'mcq' | 'short' | 'essay';

export interface MCQQuestion {
  id: string;
  number: number;
  type: 'mcq';
  level: 1 | 2 | 3;
  levelTitle: string;
  rankTitle: string;
  prompt: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation: string;
  maxPoints: number;
}

export interface ShortAnswerQuestion {
  id: string;
  number: number;
  type: 'short';
  level: 4;
  levelTitle: string;
  rankTitle: string;
  prompt: string;
  unitHint?: string;
  placeholder: string;
  acceptedAnswers: string[];
  displayAnswer: string;
  explanation: string;
  maxPoints: number;
}

export interface EssaySubQuestion {
  subId: string;
  label: string;
  prompt: string;
  resultLabel: string;
  resultUnit: string;
  expectedNumeric: number;
  stepKeywords: string[];
  maxPoints: number;
}

export interface EssayQuestion {
  id: string;
  code: string; // U1, U2
  type: 'essay';
  level: 5;
  levelTitle: string;
  rankTitle: string;
  storyPrompt: string;
  subQuestions: EssaySubQuestion[];
  explanation: string;
  maxPoints: number;
}

export const MCQ_QUESTIONS: MCQQuestion[] = [
  // LEVEL 1: RASIO (1-5)
  {
    id: 'q1',
    number: 1,
    type: 'mcq',
    level: 1,
    levelTitle: 'Level 1: Rasio',
    rankTitle: 'Abdi Dalem Magang',
    prompt: 'Sehelai kain batik memuat 6 garis merah dan 4 garis cokelat. Rasio paling sederhana merah terhadap cokelat adalah ....',
    options: [
      { id: 'A', text: '6 : 4' },
      { id: 'B', text: '2 : 3' },
      { id: 'C', text: '3 : 2' },
      { id: 'D', text: '4 : 6' },
    ],
    correctOptionId: 'C',
    explanation: '6 : 4 dibagi 2 menjadi 3 : 2.',
    maxPoints: 4,
  },
  {
    id: 'q2',
    number: 2,
    type: 'mcq',
    level: 1,
    levelTitle: 'Level 1: Rasio',
    rankTitle: 'Abdi Dalem Magang',
    prompt: 'Panjang pita 30 cm dan 1,5 m. Rasio paling sederhana panjang pertama terhadap kedua adalah ....',
    options: [
      { id: 'A', text: '20 : 1' },
      { id: 'B', text: '1 : 5' },
      { id: 'C', text: '1 : 50' },
      { id: 'D', text: '5 : 1' },
    ],
    correctOptionId: 'B',
    explanation: '1,5 m = 150 cm. 30 : 150 dibagi 30 menjadi 1 : 5.',
    maxPoints: 4,
  },
  {
    id: 'q3',
    number: 3,
    type: 'mcq',
    level: 1,
    levelTitle: 'Level 1: Rasio',
    rankTitle: 'Abdi Dalem Magang',
    prompt: 'Di sebuah kelas ada 18 murid putri dan 12 murid putra. Rasio murid putri terhadap seluruh murid adalah ....',
    options: [
      { id: 'A', text: '3 : 2' },
      { id: 'B', text: '2 : 3' },
      { id: 'C', text: '3 : 5' },
      { id: 'D', text: '2 : 5' },
    ],
    correctOptionId: 'C',
    explanation: 'Seluruh murid = 18 + 12 = 30. Rasio 18 : 30 dibagi 6 menjadi 3 : 5.',
    maxPoints: 4,
  },
  {
    id: 'q4',
    number: 4,
    type: 'mcq',
    level: 1,
    levelTitle: 'Level 1: Rasio',
    rankTitle: 'Abdi Dalem Magang',
    prompt: 'Rasio 1 jam terhadap 20 menit adalah ....',
    options: [
      { id: 'A', text: '1 : 20' },
      { id: 'B', text: '3 : 1' },
      { id: 'C', text: '1 : 3' },
      { id: 'D', text: '20 : 1' },
    ],
    correctOptionId: 'B',
    explanation: '1 jam = 60 menit. 60 : 20 dibagi 20 menjadi 3 : 1.',
    maxPoints: 4,
  },
  {
    id: 'q5',
    number: 5,
    type: 'mcq',
    level: 1,
    levelTitle: 'Level 1: Rasio',
    rankTitle: 'Abdi Dalem Magang',
    prompt: 'Rasio yang senilai dengan 15 : 25 adalah ....',
    options: [
      { id: 'A', text: '5 : 3' },
      { id: 'B', text: '1 : 5' },
      { id: 'C', text: '3 : 5' },
      { id: 'D', text: '3 : 2' },
    ],
    correctOptionId: 'C',
    explanation: '15 : 25 dibagi 5 menjadi 3 : 5.',
    maxPoints: 4,
  },

  // LEVEL 2: PERBANDINGAN SENILAI (6-10)
  {
    id: 'q6',
    number: 6,
    type: 'mcq',
    level: 2,
    levelTitle: 'Level 2: Perbandingan Senilai',
    rankTitle: 'Abdi Dalem Teliti',
    prompt: '3 gunungan memerlukan 18 rengginang. Untuk 8 gunungan diperlukan ... rengginang.',
    options: [
      { id: 'A', text: '24' },
      { id: 'B', text: '42' },
      { id: 'C', text: '48' },
      { id: 'D', text: '54' },
    ],
    correctOptionId: 'C',
    explanation: '18 : 3 = 6 rengginang per gunungan. Untuk 8 gunungan: 6 × 8 = 48.',
    maxPoints: 4,
  },
  {
    id: 'q7',
    number: 7,
    type: 'mcq',
    level: 2,
    levelTitle: 'Level 2: Perbandingan Senilai',
    rankTitle: 'Abdi Dalem Teliti',
    prompt: 'Membuat 4 porsi gudeg memerlukan 1 kg nangka muda. Untuk 10 porsi diperlukan ....',
    options: [
      { id: 'A', text: '2 kg' },
      { id: 'B', text: '2,5 kg' },
      { id: 'C', text: '3 kg' },
      { id: 'D', text: '4 kg' },
    ],
    correctOptionId: 'B',
    explanation: '1 kg : 4 = 0,25 kg per porsi. 0,25 × 10 = 2,5 kg.',
    maxPoints: 4,
  },
  {
    id: 'q8',
    number: 8,
    type: 'mcq',
    level: 2,
    levelTitle: 'Level 2: Perbandingan Senilai',
    rankTitle: 'Abdi Dalem Teliti',
    prompt: '5 m kain batik harganya Rp250.000. Harga 8 m kain yang sama adalah ....',
    options: [
      { id: 'A', text: 'Rp350.000' },
      { id: 'B', text: 'Rp400.000' },
      { id: 'C', text: 'Rp450.000' },
      { id: 'D', text: 'Rp500.000' },
    ],
    correctOptionId: 'B',
    explanation: 'Rp250.000 : 5 = Rp50.000 per meter. Rp50.000 × 8 = Rp400.000.',
    maxPoints: 4,
  },
  {
    id: 'q9',
    number: 9,
    type: 'mcq',
    level: 2,
    levelTitle: 'Level 2: Perbandingan Senilai',
    rankTitle: 'Abdi Dalem Teliti',
    prompt: 'Delman menempuh 9 km dalam 45 menit (kecepatan tetap). Waktu untuk 27 km adalah ....',
    options: [
      { id: 'A', text: '90 menit' },
      { id: 'B', text: '120 menit' },
      { id: 'C', text: '135 menit' },
      { id: 'D', text: '150 menit' },
    ],
    correctOptionId: 'C',
    explanation: '45 : 9 = 5 menit per km. 5 × 27 = 135 menit.',
    maxPoints: 4,
  },
  {
    id: 'q10',
    number: 10,
    type: 'mcq',
    level: 2,
    levelTitle: 'Level 2: Perbandingan Senilai',
    rankTitle: 'Abdi Dalem Teliti',
    prompt: 'Tabel senilai: 3 menjadi 21. Maka 5 menjadi ....',
    options: [
      { id: 'A', text: '30' },
      { id: 'B', text: '35' },
      { id: 'C', text: '40' },
      { id: 'D', text: '45' },
    ],
    correctOptionId: 'B',
    explanation: '21 : 3 = 7. Maka 7 × 5 = 35.',
    maxPoints: 4,
  },

  // LEVEL 3: SKALA (11-15)
  {
    id: 'q11',
    number: 11,
    type: 'mcq',
    level: 3,
    levelTitle: 'Level 3: Skala',
    rankTitle: 'Juru Peta Muda',
    prompt: 'Skala 1 : 50.000, jarak pada peta 9 cm. Jarak sesungguhnya adalah ....',
    options: [
      { id: 'A', text: '450 m' },
      { id: 'B', text: '4,5 km' },
      { id: 'C', text: '45 km' },
      { id: 'D', text: '9 km' },
    ],
    correctOptionId: 'B',
    explanation: '9 × 50.000 = 450.000 cm = 4,5 km.',
    maxPoints: 4,
  },
  {
    id: 'q12',
    number: 12,
    type: 'mcq',
    level: 3,
    levelTitle: 'Level 3: Skala',
    rankTitle: 'Juru Peta Muda',
    prompt: 'Jarak sesungguhnya 3 km digambar 12 cm pada peta. Skala peta tersebut adalah ....',
    options: [
      { id: 'A', text: '1 : 2.500' },
      { id: 'B', text: '1 : 25.000' },
      { id: 'C', text: '1 : 250.000' },
      { id: 'D', text: '1 : 30.000' },
    ],
    correctOptionId: 'B',
    explanation: '3 km = 300.000 cm. 300.000 : 12 = 25.000, jadi skalanya 1 : 25.000.',
    maxPoints: 4,
  },
  {
    id: 'q13',
    number: 13,
    type: 'mcq',
    level: 3,
    levelTitle: 'Level 3: Skala',
    rankTitle: 'Juru Peta Muda',
    prompt: 'Skala 1 : 25.000. Jarak sesungguhnya 5 km. Jarak pada peta adalah ....',
    options: [
      { id: 'A', text: '2 cm' },
      { id: 'B', text: '20 cm' },
      { id: 'C', text: '200 cm' },
      { id: 'D', text: '12,5 cm' },
    ],
    correctOptionId: 'B',
    explanation: '5 km = 500.000 cm. 500.000 : 25.000 = 20 cm.',
    maxPoints: 4,
  },
  {
    id: 'q14',
    number: 14,
    type: 'mcq',
    level: 3,
    levelTitle: 'Level 3: Skala',
    rankTitle: 'Juru Peta Muda',
    prompt: 'Maket bangsal berskala 1 : 200 memiliki lebar 15 cm. Lebar bangsal sebenarnya adalah ....',
    options: [
      { id: 'A', text: '3 m' },
      { id: 'B', text: '7,5 m' },
      { id: 'C', text: '30 m' },
      { id: 'D', text: '300 m' },
    ],
    correctOptionId: 'C',
    explanation: '15 × 200 = 3.000 cm = 30 m.',
    maxPoints: 4,
  },
  {
    id: 'q15',
    number: 15,
    type: 'mcq',
    level: 3,
    levelTitle: 'Level 3: Skala',
    rankTitle: 'Juru Peta Muda',
    prompt: 'Peta A berskala 1 : 25.000, peta B berskala 1 : 50.000. Jarak yang sama pada peta A adalah 10 cm. Jarak itu pada peta B adalah ....',
    options: [
      { id: 'A', text: '5 cm' },
      { id: 'B', text: '10 cm' },
      { id: 'C', text: '20 cm' },
      { id: 'D', text: '2,5 cm' },
    ],
    correctOptionId: 'A',
    explanation: 'Jarak sesungguhnya = 10 × 25.000 = 250.000 cm. Pada peta B: 250.000 : 50.000 = 5 cm.',
    maxPoints: 4,
  },
];

export const SHORT_QUESTIONS: ShortAnswerQuestion[] = [
  {
    id: 'q16',
    number: 16,
    type: 'short',
    level: 4,
    levelTitle: 'Ronde Isian Singkat',
    rankTitle: 'Ronde Juru Peta',
    prompt: 'Sederhanakan rasio 14 : 35.',
    placeholder: 'Contoh: 2 : 5',
    acceptedAnswers: ['2:5'],
    displayAnswer: '2 : 5',
    explanation: '14 : 35 dibagi 7 menjadi 2 : 5.',
    maxPoints: 4,
  },
  {
    id: 'q17',
    number: 17,
    type: 'short',
    level: 4,
    levelTitle: 'Ronde Isian Singkat',
    rankTitle: 'Ronde Juru Peta',
    prompt: '3 porsi jadah memerlukan 450 g ketan. Untuk 7 porsi diperlukan ... g ketan.',
    unitHint: 'g',
    placeholder: 'Masukkan angka (gram)',
    acceptedAnswers: ['1050', '1050g', '1050gram'],
    displayAnswer: '1.050 g',
    explanation: '450 : 3 = 150 g per porsi. 150 × 7 = 1.050 g.',
    maxPoints: 4,
  },
  {
    id: 'q18',
    number: 18,
    type: 'short',
    level: 4,
    levelTitle: 'Ronde Isian Singkat',
    rankTitle: 'Ronde Juru Peta',
    prompt: 'Skala 1 : 20.000, jarak sesungguhnya 3 km. Jarak pada peta adalah ... cm.',
    unitHint: 'cm',
    placeholder: 'Masukkan angka (cm)',
    acceptedAnswers: ['15', '15cm'],
    displayAnswer: '15 cm',
    explanation: '3 km = 300.000 cm. 300.000 : 20.000 = 15 cm.',
    maxPoints: 4,
  },
  {
    id: 'q19',
    number: 19,
    type: 'short',
    level: 4,
    levelTitle: 'Ronde Isian Singkat',
    rankTitle: 'Ronde Juru Peta',
    prompt: 'Jarak sesungguhnya 800 m digambar 4 cm pada peta. Skalanya adalah 1 : ....',
    placeholder: 'Masukkan penyebut skala (misal: 20.000)',
    acceptedAnswers: ['20000', '1:20000'],
    displayAnswer: '20.000 (Skala 1 : 20.000)',
    explanation: '800 m = 80.000 cm. 80.000 : 4 = 20.000, jadi skalanya 1 : 20.000.',
    maxPoints: 4,
  },
  {
    id: 'q20',
    number: 20,
    type: 'short',
    level: 4,
    levelTitle: 'Ronde Isian Singkat',
    rankTitle: 'Ronde Juru Peta',
    prompt: 'Maket berskala 1 : 100. Tinggi sebenarnya sebuah tiang 7,5 m. Tinggi pada maket adalah ... cm.',
    unitHint: 'cm',
    placeholder: 'Masukkan angka (cm)',
    acceptedAnswers: ['7.5', '7,5', '7.5cm', '7,5cm'],
    displayAnswer: '7,5 cm',
    explanation: '7,5 m = 750 cm. 750 : 100 = 7,5 cm.',
    maxPoints: 4,
  },
];

export const ESSAY_QUESTIONS: EssayQuestion[] = [
  {
    id: 'u1',
    code: 'U1',
    type: 'essay',
    level: 5,
    levelTitle: 'Tantangan Akhir (Uraian)',
    rankTitle: 'Juru Peta Keraton',
    storyPrompt:
      'Pada peta berskala 1 : 50.000, jarak Tugu ke Keraton adalah 4 cm dan jarak Keraton ke Panggung Krapyak adalah 5 cm.',
    subQuestions: [
      {
        subId: 'u1a',
        label: 'Poin (a)',
        prompt: 'Berapa jarak sesungguhnya Tugu ke Panggung Krapyak melalui Keraton dalam km?',
        resultLabel: 'Hasil Akhir (km)',
        resultUnit: 'km',
        expectedNumeric: 4.5,
        stepKeywords: ['4+5', '4 + 5', '9', '50000', '50.000', '450000', '450.000', '4500', '4.500'],
        maxPoints: 5,
      },
      {
        subId: 'u1b',
        label: 'Poin (b)',
        prompt: 'Berapa cm panjang jalur itu jika digambar pada peta berskala 1 : 100.000?',
        resultLabel: 'Hasil Akhir (cm)',
        resultUnit: 'cm',
        expectedNumeric: 4.5,
        stepKeywords: ['450000', '450.000', '100000', '100.000', ':', '/', 'bagi'],
        maxPoints: 5,
      },
    ],
    explanation:
      '(a) Jarak total pada peta = 4 + 5 = 9 cm. Jarak sesungguhnya = 9 × 50.000 = 450.000 cm = 4.500 m = 4,5 km. (b) Pada peta skala 1 : 100.000: 450.000 cm : 100.000 = 4,5 cm.',
    maxPoints: 10,
  },
  {
    id: 'u2',
    code: 'U2',
    type: 'essay',
    level: 5,
    levelTitle: 'Tantangan Akhir (Uraian)',
    rankTitle: 'Juru Peta Keraton',
    storyPrompt:
      'Panitia Grebeg membuat 5 gunungan yang memerlukan 30 rengginang dan 20 ikat kacang panjang. Berapa rengginang dan berapa ikat kacang panjang yang diperlukan untuk 8 gunungan? Tuliskan langkahmu.',
    subQuestions: [
      {
        subId: 'u2a',
        label: 'Bagian 1: Rengginang',
        prompt: 'Hitung banyak rengginang yang diperlukan untuk 8 gunungan.',
        resultLabel: 'Hasil Akhir (buah)',
        resultUnit: 'rengginang',
        expectedNumeric: 48,
        stepKeywords: ['30', '5', '6', '8', 'x', '×', '*'],
        maxPoints: 5,
      },
      {
        subId: 'u2b',
        label: 'Bagian 2: Kacang Panjang',
        prompt: 'Hitung banyak ikat kacang panjang yang diperlukan untuk 8 gunungan.',
        resultLabel: 'Hasil Akhir (ikat)',
        resultUnit: 'ikat',
        expectedNumeric: 32,
        stepKeywords: ['20', '5', '4', '8', 'x', '×', '*'],
        maxPoints: 5,
      },
    ],
    explanation:
      'Rengginang untuk 1 gunungan: 30 : 5 = 6, jadi 8 gunungan memerlukan 6 × 8 = 48 rengginang. Kacang panjang untuk 1 gunungan: 20 : 5 = 4 ikat, jadi 8 gunungan memerlukan 4 × 8 = 32 ikat.',
    maxPoints: 10,
  },
];
