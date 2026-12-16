const id = {
  welcome: "Sugeng Rawuh!",
  description: "Silakan pilih karakter dan masukkan namamu.",
  personalizedGreeting: "Halo, {studentName}! Siap memulai petualangan?",
  nameLabel: "Nama lengkap",
  namePlaceholder: "Masukkan nama lengkap",
  classLabel: "Kelas",
  classPlaceholder: "Contoh: 6A",
  startAdventure: "Mulai Perjalanan",
  resume: "Lanjutkan Perjalanan",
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
  subject: "Matematika Kelas VI · Etnomatematika Yogyakarta",
  subtitle: "Petualangan skala ing Kraton Yogyakarta",
  preview:
    "Sepasang tokoh Jawa mengenakan beskap dan kebaya di pendopo Kraton Yogyakarta",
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
