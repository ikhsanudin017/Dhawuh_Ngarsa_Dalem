export type AvatarCategory = 'kejawen' | 'profesi';

export interface AvatarOption {
  id: string;
  name: string;
  category: AvatarCategory;
  gender: 'male' | 'female';
  description: string;
  shirtColor: string;
  accentColor: string;
  bottomColor: string;
  headwear: 'blangkon' | 'sanggul' | 'prajurit-hat' | 'peci-masak' | 'cap-polisi' | 'helmet-tentara' | 'pilot-cap' | 'caping' | 'none';
  prop?: 'keris' | 'tombak' | 'sendok' | 'sapu' | 'buku' | 'none';
}

export const AVATAR_OPTIONS: AvatarOption[] = [
  // PRIORITAS UTAMA: KEJAWEN / ABDI DALEM & KEBAYA
  {
    id: 'abdi-pasukan',
    name: 'Abdi Dalem Prajurit',
    category: 'kejawen',
    gender: 'male',
    description: 'Bregada pasukan Keraton dengan busana gagah dan ikat kepala khas.',
    shirtColor: '#8B261D',
    accentColor: '#C8A24A',
    bottomColor: '#3E2723',
    headwear: 'prajurit-hat',
    prop: 'tombak',
  },
  {
    id: 'abdi-masak',
    name: 'Abdi Dalem Bagian Masak',
    category: 'kejawen',
    gender: 'male',
    description: 'Pengabdi dapur Keraton (Pawon) yang menyiapkan ubarampe Grebeg.',
    shirtColor: '#4E7A5B',
    accentColor: '#FAF3DF',
    bottomColor: '#5D4037',
    headwear: 'blangkon',
    prop: 'sendok',
  },
  {
    id: 'abdi-kebersihan',
    name: 'Abdi Dalem Kebersihan',
    category: 'kejawen',
    gender: 'male',
    description: 'Penjaga keasrian pelataran Keraton berbusana surjan lurik & blangkon.',
    shirtColor: '#6D8B74',
    accentColor: '#C8A24A',
    bottomColor: '#4A3428',
    headwear: 'blangkon',
    prop: 'sapu',
  },
  {
    id: 'putri-kebaya',
    name: 'Putri Berkebaya',
    category: 'kejawen',
    gender: 'female',
    description: 'Karakter perempuan anggun mengenakan kebaya klasik, sanggul, dan jarik batik.',
    shirtColor: '#A63A50',
    accentColor: '#E8C56B',
    bottomColor: '#5C3A21',
    headwear: 'sanggul',
    prop: 'none',
  },
  // OPSIONAL TAMBAHAN: PROFESI UMUM
  {
    id: 'polisi',
    name: 'Polisi',
    category: 'profesi',
    gender: 'male',
    description: 'Petugas pengatur lalu lintas di sepanjang Sumbu Filosofi.',
    shirtColor: '#6B5B45',
    accentColor: '#E5C158',
    bottomColor: '#3A3228',
    headwear: 'cap-polisi',
    prop: 'none',
  },
  {
    id: 'tentara',
    name: 'Tentara',
    category: 'profesi',
    gender: 'male',
    description: 'Prajurit tangguh penjelajah peta wilayah.',
    shirtColor: '#3B5323',
    accentColor: '#253515',
    bottomColor: '#2E401C',
    headwear: 'helmet-tentara',
    prop: 'none',
  },
  {
    id: 'guru',
    name: 'Guru',
    category: 'profesi',
    gender: 'female',
    description: 'Pendidik ramah yang gemar membimbing hitung skala.',
    shirtColor: '#B5895A',
    accentColor: '#FAF3DF',
    bottomColor: '#4E3629',
    headwear: 'sanggul',
    prop: 'buku',
  },
  {
    id: 'pilot',
    name: 'Pilot',
    category: 'profesi',
    gender: 'male',
    description: 'Ahli navigasi udara yang mahir membaca peta dan skala.',
    shirtColor: '#F3F4F6',
    accentColor: '#1E3A8A',
    bottomColor: '#1E293B',
    headwear: 'pilot-cap',
    prop: 'none',
  },
  {
    id: 'petani',
    name: 'Petani',
    category: 'profesi',
    gender: 'male',
    description: 'Petani Nusantara bercaping penyedia hasil bumi Gunungan.',
    shirtColor: '#3F6212',
    accentColor: '#D97706',
    bottomColor: '#422006',
    headwear: 'caping',
    prop: 'none',
  },
  {
    id: 'nelayan',
    name: 'Nelayan',
    category: 'profesi',
    gender: 'male',
    description: 'Pelaut pesisir selatan yang tangguh membaca arah.',
    shirtColor: '#0284C7',
    accentColor: '#FDE047',
    bottomColor: '#1E3A5F',
    headwear: 'caping',
    prop: 'none',
  },
];

export type VehicleType = 'walk' | 'sepeda' | 'becak' | 'motor' | 'mobil';

export interface VehicleOption {
  id: VehicleType;
  name: string;
  speedMultiplier: number;
  description: string;
  color: string;
}

export const VEHICLE_OPTIONS: VehicleOption[] = [
  {
    id: 'walk',
    name: 'Jalan Kaki',
    speedMultiplier: 1.0,
    description: 'Cocok untuk berjalan santai di dalam pelataran Keraton.',
    color: '#8B261D',
  },
  {
    id: 'sepeda',
    name: 'Sepeda Onthel',
    speedMultiplier: 1.65,
    description: 'Kayuh santai menyusuri jalur Keraton menuju Alun-Alun.',
    color: '#1E5631',
  },
  {
    id: 'becak',
    name: 'Becak Jogja',
    speedMultiplier: 1.55,
    description: 'Transportasi ikonik Yogyakarta untuk berkeliling luar Keraton.',
    color: '#B45309',
  },
  {
    id: 'motor',
    name: 'Sepeda Motor',
    speedMultiplier: 2.25,
    description: 'Cepat dan lincah menuju Panggung Krapyak atau Tugu Jogja.',
    color: '#991B1B',
  },
  {
    id: 'mobil',
    name: 'Mobil',
    speedMultiplier: 2.6,
    description: 'Nyaman dan paling cepat untuk menjelajah seluruh Sumbu Filosofi.',
    color: '#1E3A8A',
  },
];
