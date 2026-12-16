# Integrasi situs utama

16 Desember 2026 · Cabang lokal `integration/student-world-v02` · Dasar `main` pada `8dc4edd`

## Ruang kerja dan keputusan

Integrasi dikerjakan langsung di repositori situs utama `Dhawuh_Ngarsa_Dalem`. Saat audit, `main` bersih dan menunjuk komit yang sama dengan referensi lokal `origin/main`. Cabang integrasi dibuat sebelum pengubahan situs. Prototipe `Dhawuh_Playable_Prototype`, arsip serah terima, PDF dan produksi Blender tetap terpisah. Tidak ada operasi tulis ke remote, publikasi atau pengiriman ke klien.

Acuan yang ditelaah meliputi `00_MULAI_DI_SINI.md`, `01_PROMPT_AKUN_BARU.txt`, Requirements Document (7 halaman), Bahan Ajar Rasio, Perbandingan, dan Skala (10 halaman), README kedua proyek, laporan pengujian, performa, izin dan pemeriksaan aset prototipe. Persyaratan terbaru mengutamakan dunia v02, stik analog dan dua tokoh. Instruksi lama tentang kendaraan dan profesi tambahan ditunda.

| Bagian | Situs ketika diaudit | Hasil integrasi |
| --- | --- | --- |
| Teknologi | React 18, TypeScript, Vite 5, Tailwind, Zustand 5, Three r169, Fiber 8, Drei 9 | Dependensi runtime dipertahankan. Perangkat uji dan pemeriksaan ditambahkan sebagai dependensi pengembangan. |
| Navigasi | `App.tsx` memilih layar dari Zustand, tanpa router eksternal. `vercel.json` mengarahkan SPA ke index. | Tetap satu aplikasi dan satu store. Lobi, cara bermain, materi, kuis, hasil dan dunia memakai alur yang sama. Muat ulang membuka lobi dengan sesi terakhir. |
| Lobi | Ilustrasi dua tokoh, judul, tombol mulai, materi, latihan, panel pilihan profesi dan kendaraan. Tidak ditemukan pasangan kontrol gender terpisah seperti asumsi brief. | Struktur pilihan yang ada dipakai ulang untuk dua tokoh aktif dan ditampilkan langsung di atas nama serta kelas. Satu pemilih terlihat pada satu waktu. Tombol mulai dari panduan melewati validasi yang sama. |
| Dunia | Adegan prosedural, avatar lama dan D-pad. | `src/game/Game.tsx` dimuat setelah mulai. Model GLB asli, rute, animasi, proksi tumbukan dan kamera dari v02. Kode adegan lama tetap berada di repositori dan tidak diimpor oleh alur aktif. |
| Materi | Kartu SVG, tabel, rumus, rangkuman dan glosarium dari situs. | Tata letak kartu dipertahankan. Isi dari `cards.json` dan `bank.json` yang telah diperiksa. Nilai dan pangkat berasal dari satu perhitungan di `lesson.ts`. |
| Musik dan transisi | Gamelan RTB45, pengaturan volume 0,28 dan transisi perjalanan. | Rekaman yang sama dalam salinan web mono. Transisi tetap menghormati pengurangan gerak. Audio berhenti saat kembali ke lobi. |
| Hasil build awal | TypeScript dan build lulus. Satu JS 1.156,82 kB, gzip 319,25 kB, CSS 39,00 kB. | Kode dunia ditunda. Lihat [angka build dan transfer](PERFORMANCE_REPORT.md). |

## Peta implementasi

- `src/components/menus/LobbyMenu.tsx` menggunakan kontrol `.lobby-choice-list`, warna, tipografi, ornamen, gambar dan aksi lobi. Komponen yang sama dipakai saat mengganti tokoh di dunia. `src/student.css` menangani susunan input, area aman dan layar kecil. `src/store/locale.ts` menyediakan teks Indonesia dan interpolasi sapaan setelah jeda 420 ms. Kamus dipilih dari bahasa sesi. Hanya `id` yang tersedia.
- `src/store/useGameStore.ts` mengatur navigasi, sesi dan kemajuan. `useGame` dan `useGameStore` merujuk instance Zustand yang sama. `data.avatar` menentukan GLB dan tampilan hasil. Jika nama atau kelas sedang diganti, pilihan calon siswa ditahan sampai konfirmasi. Pergantian tokoh di dunia membersihkan mixer lama, mempertahankan pose, kamera dan nilai, lalu memasang satu tokoh pada pengendali yang sama.
- `src/game/physics.ts` dan `world.json` berisi gerak, gravitasi, pemeriksaan lantai, 679 kotak tumbukan dan pemicu EDU. Zona berjalan dari Tugu, Koridor Utara, Alun-Alun Utara, Keraton termasuk Bangsal Pagelaran, Alun-Alun Selatan, Koridor Selatan hingga Panggung Krapyak. Tujuh papan belajar berada di kawasan Keraton. Ketujuh berkas zona berbeda fungsi dari tujuh papan.
- `src/game/input.ts` mengelola keyboard, mouse dan ID pointer per sentuhan. Membuka materi atau kuis menghentikan rute, mengosongkan input dan menjeda render kontinu. Resize, kehilangan fokus, pembatalan pointer dan perpindahan tab melepaskan kontrol. `src/game/assets.ts` memeriksa klip dan tekstur serta mengelola cache dan pelepasan geometri.
- `src/components/menus/QuizPlay.tsx` menyimpan draf, mengunci jawaban terkirim dan menampilkan pembahasan. `QuizMenu.tsx` menyediakan bagian, nomor soal dan tinjauan. `ResultScreen.tsx` memakai identitas, potret dan nilai sesi. Fungsi pangkat berbasis nilai dari situs lama tidak dipanggil.
- [Pemeriksaan aset](asset-check.json) mencatat SHA-256 yang cocok dengan sumber untuk 9 GLB, 33 tekstur, 2 potret, manifest, fisika, kartu, bank dan logika penilaian. Manifest produksi dunia merujuk SHA-256 berawalan `90d61b05`. Tidak ada ekspor ulang dari berkas render Blender. [Catatan historis](baseline/TEST_REPORT.md) tetap terpisah dari [uji integrasi](TEST_REPORT.md).

## Data lokal dan migrasi

`dhawuh.active.v2` menunjuk ID acak 128 bit. Setiap kunci `dhawuh.students.v2.<id>` menyimpan pembungkus versi 2, identitas, kelas, bahasa, status dan referensi progres. Sesi yang dipilih ditentukan oleh kunci aktif. Muatan progres versi 1 berisi avatar, kualitas, posisi, sudut, zona, kunjungan, bacaan, urutan opsi, draf, jawaban terkirim dan ringkasan nilai. Nilai dihitung ulang dari jawaban saat dipulihkan. Perubahan disimpan saat terjadi, pose diperbarui berkala sekitar 1,5 detik dan saat meninggalkan tampilan. Tidak ada pengiriman data siswa ke server.

| Sumber | Cara menangani |
| --- | --- |
| `dhawuh-ngarsa-dalem-storage-v1` versi Zustand 0 | Menyalin kunjungan 1–7 ke indeks 0–6, menerjemahkan opsi A–D berdasarkan isi asli dan menyalin isian. Uraian tanpa skor final menjadi draf. Lokasi dunia lama tidak ikut tersimpan di kunci ini. |
| `dhawuh.playable` versi 1 | Memvalidasi urutan opsi, jawaban, draf, posisi dan kualitas. Posisi di luar lantai dikembalikan ke awal. |
| Progres anonim | Sumber ditawarkan saat membuat sesi baru. Pilihan awal kosong. Pengguna harus memilih dan mengonfirmasi kepemilikan. Sumber yang sudah disalin tidak ditawarkan lagi di profil peramban itu. Tidak ada penggabungan otomatis. |
| Data rusak atau versi asing | Muncul pemberitahuan. Rekaman yang ditolak tetap pada kunci awal. Jika penyimpanan diblokir, sesi berjalan di memori tab. |
| Perangkat bersama | Siswa baru mendapat ID dan progres baru. Pemilik sebelumnya bisa dipilih kembali. Mengganti nama atau kelas berarti membuat sesi terpisah setelah konfirmasi. Pergantian tokoh tidak mengganti identitas. |

## Lanjutan produksi

Jalankan pemeriksaan di [README](../README.md). Aset aktif dilayani dari `/models`, `/images`, `/illustrations` dan `/audio`. Build Vite membatasi isi publik, memakai jalur relatif di dalam GLB, dan tidak memerlukan sumber privat. Pratinjau Vite menegosiasikan Brotli untuk file yang didukung. Konfigurasi pratinjau itu tidak otomatis dipakai oleh layanan hosting statis. Prioritas sebelum uji kelas tercatat di [batasan](KNOWN_LIMITATIONS.md).
