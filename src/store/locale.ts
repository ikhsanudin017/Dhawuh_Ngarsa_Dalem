export type Language = "id" | "jv" | "en";
export const languageKey = "dhawuh.language";
export const languages: { code: Language; label: string }[] = [
  { code: "id", label: "Bahasa Indonesia" },
  { code: "jv", label: "Basa Jawa" },
  { code: "en", label: "English" },
];
export function initialLanguage(): Language {
  try {
    const saved = localStorage.getItem(languageKey);
    return saved === "jv" || saved === "en" ? saved : "id";
  } catch { return "id"; }
}
const copy = {
  id: {
    welcome: "Selamat datang!", description: "Pilih tokohmu, lalu isi nama.",
    personalizedGreeting: "Halo, {studentName}! Siap memulai petualangan?",
    nameLabel: "Nama", namePlaceholder: "Masukkan namamu",
    startAdventure: "Mulai petualangan", help: "Cara bermain", male: "Laki-laki", female: "Perempuan",
    select: "Pilih tokohmu", profile: "Ganti pemain", fresh: "Pemain baru", choose: "Pilih sesi tersimpan",
    continue: "Lanjutkan", cancel: "Batal", close: "Tutup", remove: "Hapus",
    removeConfirm: "Hapus sesi {name}? Semua progres dan jawaban pemain ini akan hilang dari perangkat ini.",
    removeFailed: "Sesi tidak dapat dihapus dari perangkat ini.",
    other: "Mulai sebagai pemain baru? Progres sebelumnya tetap tersimpan di perangkat ini.",
    confirm: "Buka sesi pemain ini? Sesi saat ini akan disimpan.",
    changed: "Nama berbeda. Buat sesi baru? Progres sebelumnya tetap tersimpan.",
    local: "Sesi tersimpan di perangkat ini", lessons: "Baca materi", exam: "Menu soal",
    points: "dari 7 titik dijelajahi", menu: "Menu utama", subtitle: "Petualangan Skala di Keraton Yogyakarta",
    malePreview: "Tokoh laki-laki memakai beskap dan blangkon", femalePreview: "Tokoh perempuan memakai kebaya dan jarik",
    validation: { nameRequired: "Masukkan nama.", nameInvalid: "Gunakan huruf, spasi, titik, tanda hubung, atau apostrof.", avatar: "Pilih salah satu tokoh." },
  },
  jv: {
    welcome: "Sugeng rawuh!", description: "Pilih paraganmu, banjur isinen jeneng.",
    personalizedGreeting: "Halo, {studentName}! Wis siyap miwiti lelampahan?",
    nameLabel: "Jeneng", namePlaceholder: "Isinen jenengmu",
    startAdventure: "Miwiti lelampahan", help: "Tata cara dolanan", male: "Kakung", female: "Putri",
    select: "Pilih paraganmu", profile: "Ganti pemain", fresh: "Pemain anyar", choose: "Pilih sesi sing kasimpen",
    continue: "Terusake", cancel: "Batal", close: "Tutup", remove: "Busak",
    removeConfirm: "Busak sesi {name}? Kabeh progres lan wangsulane pemain iki bakal ilang saka piranti iki.",
    removeFailed: "Sesi iki ora bisa dibusak saka piranti iki.",
    other: "Miwiti dadi pemain anyar? Progres sadurunge tetep kasimpen ing piranti iki.",
    confirm: "Bukak sesi pemain iki? Sesi saiki bakal disimpen.",
    changed: "Jenenge beda. Gawe sesi anyar? Progres sadurunge tetep kasimpen.",
    local: "Sesi kasimpen ing piranti iki", lessons: "Waca materi", exam: "Menu pitakon",
    points: "saka 7 titik wis dijelajah", menu: "Menu utama", subtitle: "Lelampahan Skala ing Kraton Yogyakarta",
    malePreview: "Paraga kakung nganggo beskap lan blangkon", femalePreview: "Paraga putri nganggo kebaya lan jarik",
    validation: { nameRequired: "Isinen jeneng.", nameInvalid: "Gunakna aksara, spasi, titik, garis, utawa apostrof.", avatar: "Pilih salah siji paraga." },
  },
  en: {
    welcome: "Welcome!", description: "Choose your character, then enter your name.",
    personalizedGreeting: "Hello, {studentName}! Ready for an adventure?",
    nameLabel: "Name", namePlaceholder: "Enter your name",
    startAdventure: "Start adventure", help: "How to play", male: "Boy", female: "Girl",
    select: "Choose your character", profile: "Switch player", fresh: "New player", choose: "Choose a saved session",
    continue: "Continue", cancel: "Cancel", close: "Close", remove: "Delete",
    removeConfirm: "Delete {name}'s session? All of this player's progress and answers will be removed from this device.",
    removeFailed: "This session could not be deleted from this device.",
    other: "Start as a new player? Previous progress stays on this device.",
    confirm: "Open this player's session? Your current session will be saved.",
    changed: "This is a different name. Create a new session? Previous progress stays saved.",
    local: "Sessions saved on this device", lessons: "Read lessons", exam: "Questions",
    points: "of 7 stops explored", menu: "Main menu", subtitle: "A Scale Adventure at Yogyakarta Palace",
    malePreview: "Boy wearing a beskap and blangkon", femalePreview: "Girl wearing a kebaya and jarik",
    validation: { nameRequired: "Enter your name.", nameInvalid: "Use letters, spaces, periods, hyphens, or apostrophes.", avatar: "Choose a character." },
  },
};
export function onboarding(language: Language = "id") {
  const t = copy[language];
  return { ...t, greeting: (studentName: string) => t.personalizedGreeting.replace("{studentName}", studentName) };
}
