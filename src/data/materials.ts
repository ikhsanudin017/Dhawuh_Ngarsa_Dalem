export interface MaterialCard {
  id: number;
  pointNumber: number; // 1 to 7
  slug: string;
  title: string;
  shortTitle: string;
  levelLabel?: string;
  svgType:
    | 'sumbu'
    | 'rasio'
    | 'senilai'
    | 'skala-peta'
    | 'jarak-sesungguhnya'
    | 'jarak-peta-skala'
    | 'maket-denah';
  position3D: [number, number, number]; // x, y, z on Keraton / Sumbu Filosofi path
  side: 'left' | 'right';
  paragraphs: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
  highlights?: string[];
  formulaBox?: string[];
}

export const DISCLAIMER_NOTE =
  'Catatan: Seluruh angka jarak dan ukuran dalam game ini adalah data ilustratif yang dibulatkan untuk keperluan pembelajaran Matematika Kelas VI (Fase C, Kurikulum Merdeka), bukan ukuran resmi.';

export const MATERIAL_CARDS: MaterialCard[] = [
  {
    id: 1,
    pointNumber: 1,
    slug: 'sumbu-filosofi',
    title: 'Mengenal Sumbu Filosofi',
    shortTitle: 'Sumbu Filosofi',
    levelLabel: 'Pengantar Petualangan',
    svgType: 'sumbu',
    position3D: [-5.5, 0, 26],
    side: 'left',
    paragraphs: [
      'Di Yogyakarta ada garis lurus imajiner dari Panggung Krapyak di selatan, melewati Keraton Yogyakarta, sampai Tugu Yogyakarta di utara. Garis lurus ini disebut Sumbu Filosofi.',
      'Tata kota yang rapi dan teratur seperti ini dapat digambar kecil pada peta, dan kita dapat menghitung jarak sebenarnya dengan matematika.',
      'Dalam game "Dhawuh Ngarsa Dalem": Petualangan Skala ing Kraton Yogyakarta, kamu memulai perjalanan sebagai Abdi Dalem Magang dan naik pangkat hingga menjadi Juru Peta Keraton yang bertugas menghitung jarak dan ukuran di Keraton.',
    ],
    highlights: [
      'Pangkat Level 1: Abdi Dalem Magang (Materi Rasio)',
      'Pangkat Level 2: Abdi Dalem Teliti (Materi Perbandingan Senilai)',
      'Pangkat Level 3: Juru Peta Muda (Materi Skala)',
      'Tantangan Akhir: Juru Peta Keraton (Soal Uraian Gabungan)',
    ],
  },
  {
    id: 2,
    pointNumber: 2,
    slug: 'rasio',
    title: 'Materi Rasio',
    shortTitle: 'Materi Rasio',
    levelLabel: 'Level 1: Abdi Dalem Magang',
    svgType: 'rasio',
    position3D: [5.5, 0, 14],
    side: 'right',
    paragraphs: [
      'Rasio adalah cara membandingkan dua besaran. Rasio ditulis dengan tanda titik dua (a : b) atau sebagai pecahan (a/b).',
      'Contoh: Sehelai kain batik parang memuat 3 garis merah dan 5 garis cokelat. Rasio garis merah terhadap garis cokelat adalah 3 : 5. Ingat, urutan itu penting: rasio cokelat terhadap merah adalah 5 : 3.',
      'Menyederhanakan rasio dilakukan dengan membagi kedua bilangan dengan bilangan yang sama (FPB). Contoh: 8 : 12 dibagi 4 menjadi 2 : 3.',
    ],
    formulaBox: [
      'Penulisan Rasio: a : b atau a/b',
      'Menyederhanakan: 8 : 12 = (8 ÷ 4) : (12 ÷ 4) = 2 : 3',
      'Samakan satuan dulu: 40 cm : 2 m = 40 cm : 200 cm = 1 : 5',
    ],
    highlights: [
      'Urutan penulisan rasio harus sesuai dengan yang ditanyakan terlebih dahulu.',
      'Jika satuannya berbeda (misal cm dan m, atau jam dan menit), samakan dulu satuannya sebelum menyederhanakan!',
    ],
  },
  {
    id: 3,
    pointNumber: 3,
    slug: 'perbandingan-senilai',
    title: 'Perbandingan Senilai',
    shortTitle: 'Perbandingan Senilai',
    levelLabel: 'Level 2: Abdi Dalem Teliti',
    svgType: 'senilai',
    position3D: [-5.5, 0, 2],
    side: 'left',
    paragraphs: [
      'Dua besaran disebut senilai jika satu besaran bertambah (atau berkurang), maka besaran lainnya ikut bertambah (atau berkurang) dengan perbandingan yang tetap.',
      'Contoh (Upacara Grebeg di Keraton): 2 gunungan memerlukan 12 rengginang. Perhatikan tabel berikut agar terlihat pola perbandingannya:',
    ],
    table: {
      headers: ['Banyak Gunungan', '1', '2', '4', '5'],
      rows: [['Banyak Rengginang', '6', '12', '24', '30']],
    },
    formulaBox: [
      'Cara Cepat (Cari nilai satu satuan):',
      '12 ÷ 2 = 6 rengginang untuk 1 gunungan',
      'Untuk 5 gunungan: 6 × 5 = 30 rengginang',
    ],
    highlights: [
      'Langkah 1: Cari nilai untuk 1 satuan terlebih dahulu.',
      'Langkah 2: Kalikan nilai 1 satuan tersebut dengan jumlah yang ditanyakan.',
    ],
  },
  {
    id: 4,
    pointNumber: 4,
    slug: 'skala-peta',
    title: 'Skala pada Peta',
    shortTitle: 'Skala pada Peta',
    levelLabel: 'Level 3: Juru Peta Muda',
    svgType: 'skala-peta',
    position3D: [5.5, 0, -10],
    side: 'right',
    paragraphs: [
      'Skala adalah perbandingan jarak pada peta dengan jarak sesungguhnya di lapangan. Skala selalu dibaca: jarak pada peta : jarak sesungguhnya.',
      'Contoh: Skala 1 : 50.000 artinya setiap 1 cm pada peta mewakili 50.000 cm di lapangan.',
      'Karena 50.000 cm = 500 m = 0,5 km, maka 1 cm pada peta tersebut sama dengan 0,5 km jarak sebenarnya.',
    ],
    formulaBox: [
      'Skala = Jarak pada Peta : Jarak Sesungguhnya',
      '1 : 50.000 artinya 1 cm di peta = 50.000 cm (500 m atau 0,5 km) sebenarnya',
    ],
    highlights: [
      'Hati-hati! Skala 1 : 50.000 bukan berarti 1 cm = 50.000 m, melainkan 50.000 cm.',
    ],
  },
  {
    id: 5,
    pointNumber: 5,
    slug: 'jarak-sesungguhnya',
    title: 'Mencari Jarak Sesungguhnya',
    shortTitle: 'Jarak Sesungguhnya',
    levelLabel: 'Level 3: Juru Peta Muda',
    svgType: 'jarak-sesungguhnya',
    position3D: [-5.5, 0, -22],
    side: 'left',
    paragraphs: [
      'Untuk mencari jarak sesungguhnya dari sebuah peta, kalikan jarak pada peta dengan penyebut skala, lalu ubah satuannya ke meter (m) atau kilometer (km).',
      'Contoh: Jarak Tugu Yogyakarta ke Keraton pada peta adalah 4 cm dengan skala 1 : 50.000.',
      'Langkah 1 (Kalikan): 4 × 50.000 = 200.000 cm. Langkah 2 (Ubah satuan): 200.000 cm = 2.000 m = 2 km.',
    ],
    formulaBox: [
      'Jarak Sesungguhnya = Jarak pada Peta × Penyebut Skala',
      'Tips Satuan: cm → m dibagi 100 | m → km dibagi 1.000 | cm → km dibagi 100.000',
    ],
    highlights: [
      'Selalu periksa satuan akhir yang diminta pada soal (cm, m, atau km).',
    ],
  },
  {
    id: 6,
    pointNumber: 6,
    slug: 'jarak-peta-dan-skala',
    title: 'Mencari Jarak pada Peta & Mencari Skala',
    shortTitle: 'Jarak Peta & Skala',
    levelLabel: 'Level 3: Juru Peta Muda',
    svgType: 'jarak-peta-skala',
    position3D: [5.5, 0, -34],
    side: 'right',
    paragraphs: [
      '1) Mencari Jarak pada Peta: ubah jarak sesungguhnya ke dalam cm terlebih dahulu, lalu bagi dengan penyebut skala. Contoh: Jarak sesungguhnya 2 km, skala 1 : 25.000. Ubah 2 km = 200.000 cm. Maka Jarak Peta = 200.000 ÷ 25.000 = 8 cm.',
      '2) Mencari Skala: bandingkan jarak pada peta dengan jarak sesungguhnya (keduanya dalam cm), lalu sederhanakan hingga angka depan menjadi 1.',
      'Contoh: Jarak 3 km digambar 6 cm pada peta. Ubah 3 km = 300.000 cm. Skala = 6 : 300.000. Bagi kedua bilangan dengan 6 sehingga menjadi 1 : 50.000.',
    ],
    formulaBox: [
      'Jarak pada Peta = Jarak Sesungguhnya (cm) ÷ Penyebut Skala',
      'Skala = Jarak pada Peta (cm) : Jarak Sesungguhnya (cm)',
    ],
  },
  {
    id: 7,
    pointNumber: 7,
    slug: 'maket-denah',
    title: 'Skala pada Maket dan Denah',
    shortTitle: 'Maket & Denah',
    levelLabel: 'Level 3: Juru Peta Muda',
    svgType: 'maket-denah',
    position3D: [-5.5, 0, -46],
    side: 'left',
    paragraphs: [
      'Skala tidak hanya digunakan pada peta wilayah, tetapi juga dipakai untuk maket bangunan dan denah ruangan. Skala 1 : 100 artinya 1 cm pada maket sama dengan 100 cm (1 m) pada bangunan sebenarnya.',
      'Contoh: Lebar maket pendapa Keraton adalah 30 cm dengan skala 1 : 100. Lebar sebenarnya = 30 × 100 = 3.000 cm = 30 m.',
      'Membandingkan dua peta: semakin kecil penyebut skala, semakin besar gambar dan semakin detail petanya. Jadi, peta berskala 1 : 25.000 lebih detail daripada peta 1 : 50.000.',
    ],
    formulaBox: [
      'Ukuran Sebenarnya = Ukuran Maket × Penyebut Skala',
      'Contoh: 30 cm × 100 = 3.000 cm = 30 m',
      'Peta 1 : 25.000 lebih detail daripada 1 : 50.000',
    ],
  },
];

export const SUMMARY_POINTS: string[] = [
  'Rasio membandingkan dua besaran; selalu samakan satuannya terlebih dahulu sebelum menyederhanakan.',
  'Perbandingan senilai: cari nilai untuk satu satuan terlebih dahulu, lalu kalikan dengan jumlah yang ditanyakan.',
  'Skala = jarak pada peta : jarak sesungguhnya (keduanya dalam satuan cm).',
  'Jarak sesungguhnya = jarak pada peta × penyebut skala. Jarak pada peta = jarak sesungguhnya (cm) ÷ penyebut skala.',
  'Selalu cek satuan akhir yang diminta soal (cm, m, atau km).',
];

export const COMMON_MISTAKES: string[] = [
  'Lupa menyamakan satuan sebelum membuat atau menyederhanakan rasio.',
  'Membalik urutan rasio (besaran yang ditanya lebih dulu harus ditulis di depan).',
  'Lupa mengubah cm ke m (÷ 100) atau cm ke km (÷ 100.000) setelah mengalikan dengan skala.',
  'Mengira skala 1 : 50.000 berarti 1 cm = 50.000 m (yang benar adalah 50.000 cm).',
];

export interface GlossaryItem {
  term: string;
  definition: string;
}

export const GLOSSARY_ITEMS: GlossaryItem[] = [
  { term: 'Rasio', definition: 'Perbandingan dua besaran, ditulis a : b atau a/b.' },
  { term: 'Perbandingan senilai', definition: 'Dua besaran yang berubah naik atau turun dengan perbandingan tetap.' },
  { term: 'Skala', definition: 'Perbandingan jarak pada peta dengan jarak sesungguhnya.' },
  { term: 'Jarak sesungguhnya', definition: 'Jarak sebenarnya di lapangan (biasanya dalam m atau km).' },
  { term: 'Maket', definition: 'Tiruan bangunan dalam ukuran kecil yang dibuat secara berskala.' },
  { term: 'Sumbu Filosofi', definition: 'Garis lurus imajiner yang menghubungkan Panggung Krapyak, Keraton Yogyakarta, dan Tugu Yogyakarta.' },
  { term: 'Gunungan', definition: 'Tumpukan hasil bumi dan penganan dalam upacara Grebeg di Keraton Yogyakarta.' },
  { term: 'Abdi dalem', definition: 'Pegawai atau pengabdi budaya di lingkungan Keraton Yogyakarta.' },
];

export const AUTHOR_BIODATA = {
  gameTitle: '"Dhawuh Ngarsa Dalem": Petualangan Skala ing Kraton Yogyakarta',
  subject: 'Matematika Kelas VI SD (Fase C, Kurikulum Merdeka)',
  topic: 'Rasio, Perbandingan Senilai, dan Skala Berbasis Etnomatematika Keraton Yogyakarta',
  authors: [
    {
      role: 'Penyusun Bahan Ajar & Pengembang Media',
      name: '[Nama Penyusun / Mahasiswa]',
      nim: '[NIM / Nomor Induk]',
      institution: '[Program Studi Pendidikan Guru Sekolah Dasar / Universitas]',
      email: '[email@instansi.ac.id]',
    },
    {
      role: 'Dosen Pembimbing / Validator Materi',
      name: '[Nama Dosen Pembimbing]',
      nim: '[NIP / NIDN]',
      institution: '[Fakultas / Universitas]',
      email: '[dosen@instansi.ac.id]',
    },
  ],
};
