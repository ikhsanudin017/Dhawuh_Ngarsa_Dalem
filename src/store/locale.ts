const id = {
  welcome: "Sugeng Rawuh!",
  description: "Pilih tokohmu, lalu isi nama dan kelas.",
  personalizedGreeting: "Halo, {studentName}! Siap memulai petualangan?",
  nameLabel: "Nama lengkap",
  namePlaceholder: "Masukkan nama lengkap",
  classLabel: "Kelas",
  classPlaceholder: "Contoh: 6A",
  startAdventure: "Mulai Perjalanan",
  help: "Cara bermain",
  male: "Laki-laki",
  female: "Perempuan",
  select: "Pilih karakter",
  profile: "Ganti siswa",
  fresh: "Siswa baru",
  choose: "Pilih sesi tersimpan",
  continue: "Lanjutkan",
  cancel: "Batal",
  close: "Tutup",
  other:
    "Mulai sebagai siswa baru? Progres sebelumnya tetap tersimpan di perangkat ini.",
  confirm: "Buka sesi siswa ini? Sesi saat ini akan disimpan.",
  changed:
    "Nama atau kelas berbeda. Buat sesi terpisah dengan skor awal nol? Sesi sebelumnya tetap tersimpan.",
  migrate:
    "Progres lama ditemukan. Isi nama dan kelas. Pilih hanya jika progres ini milikmu.",
  mine: "Saya pemilik progres ini",
  site: "Situs lama",
  prototype: "Prototipe",
  empty: "Mulai tanpa progres lama",
  consent: "Pindahkan salinan progres lama ke sesi siswa ini?",
  local: "Sesi siswa di perangkat ini",
  lessons: "Materi belajar",
  exam: "Latihan soal",
  points: "dari 7 titik dijelajahi",
  menu: "Menu utama",
  subtitle: "Petualangan skala ing Kraton Yogyakarta",
  malePreview: "Abdi Dalem dengan beskap, jarik dan blangkon",
  femalePreview: "Tokoh perempuan dengan kebaya, jarik dan sanggul",
  validation: {
    nameRequired: "Masukkan nama lengkap.",
    nameInvalid: "Gunakan huruf, spasi, titik, tanda hubung atau apostrof.",
    classRequired: "Masukkan kelas.",
    classInvalid: "Gunakan tingkat kelas 1–12 atau I–XII, misalnya VI A.",
    avatar: "Pilih salah satu karakter.",
  },
};
const messages = { id: { onboarding: id } };
export function onboarding(language: keyof typeof messages = "id") {
  const t = messages[language].onboarding;
  return {
    ...t,
    greeting: (studentName: string) =>
      t.personalizedGreeting.replace("{studentName}", () => studentName),
  };
}
