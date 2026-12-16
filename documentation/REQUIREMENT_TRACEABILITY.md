# Pemetaan persyaratan integrasi

Sumber **PRD** merujuk Requirements Document, **BA** merujuk Bahan Ajar Rasio, Perbandingan, dan Skala, **v02** merujuk prototipe yang disetujui. Nomor bab di bawah mengacu pada bab brief integrasi 16 Desember 2026. Bukti A–L ada pada [laporan uji](TEST_REPORT.md). Status berlaku pada cakupan yang diuji.

## Antarmuka dan sesi

| Persyaratan dan sumber | Arahan terbaru | Kondisi awal | Implementasi | Validasi dan hasil | Status | Batasan |
| --- | --- | --- | --- | --- | --- | --- |
| Situs utama dan tema, PRD 2–3 | Bab 10–13, tetap satu lobi | Ilustrasi dan panel profesi | App, LobbyMenu dan CSS asli dengan penyesuaian lokal | A, satu grup aktif dan urutan input benar | Implemented and Verified | Pemilih lama di panel dipindah ke atas formulir |
| Nama, kelas, avatar wajib | Bab 14, 17, 21 | Avatar tanpa identitas | students.ts, LobbyMenu, validasi saat mulai termasuk dari panduan | A/B, spasi, kelas salah dan submit ganda ditolak | Implemented and Verified | Kelas menggunakan tingkat 1–12 atau angka Romawi |
| Sapaan dan bahasa | Bab 15–16 | Teks lobi statis | locale.ts, sapaan dari input dan bahasa sesi | A, teks bawaan dan nama setelah jeda muncul | Implemented and Verified | Bahasa aktif hanya Indonesia |
| Satu sumber sesi | Bab 18–19 | Store Zustand anonim | useGameStore, save, students. ID, nama, kelas, status, bahasa, avatar dan referensi progres | H, identitas, posisi, zona, kualitas, jawaban dan nilai pulih | Implemented and Verified | Satu profil dan origin |
| Migrasi v0 situs dan v1 prototipe | Bab 19 | Dua format tanpa pemilik | readLegacy, validasi dan persetujuan, kunci lama utuh | Uji impor kedua sumber, pembatalan dan data rusak lulus | Implemented and Verified | Format asing dipisahkan. Tidak ada impor otomatis lintas port |
| Perangkat bersama | Bab 20 | Satu progres | Ganti siswa, Siswa baru, konfirmasi nama dan kelas, sesi terpisah | H, skor 100 lalu 0 lalu 100. Pembatalan lulus | Implemented and Verified | Tanpa autentikasi |
| Privasi dan lisensi | Bab 48 | Kredit terpisah | localStorage, kredit aset, daftar file build, tanpa pelacak | 52 respons sesuai hash, tidak ada permintaan luar di alur normal | Implemented but Not Fully Verified | Hak publikasi keseluruhan masih memerlukan konfirmasi |

## Pembelajaran

| Persyaratan dan sumber | Arahan terbaru | Kondisi awal | Implementasi | Validasi dan hasil | Status | Batasan |
| --- | --- | --- | --- | --- | --- | --- |
| Modul 1–3, Sumbu Filosofi, Rasio, Senilai, PRD 2 dan BA | Bab 32–35 | Daftar dan SVG | Kartu 1–3, tabel Grebeg dan contoh | K, E. Ketiga kartu sesuai teks | Implemented and Verified | Jarak latihan ilustratif |
| Modul 4, Skala pada Peta, PRD 2 dan BA | Bab 32–36 | Dua kartu | Titik 4 berisi konsep, 5 jarak sesungguhnya | K, E. Contoh dan soal 11 benar | Implemented and Verified | Dua kartu satu modul |
| Modul 5–6, Jarak Peta dan Skala, Maket dan Denah, BA | Bab 32–36 | Daftar materi | Titik 6–7, soal 12–15 | K, E. Kedua judul dan alur benar | Implemented and Verified | Ukuran virtual berbeda dari jarak resmi |
| Modul 7, petunjuk, PRD 2 | Bab 32 | Instruksi D-pad dan kendaraan | InfoScreens, stik, kamera, Shift, E, jeda, catatan jarak | K, kembali dan mulai dengan validasi lulus | Implemented and Verified | Kendaraan ditunda |
| Modul 8, menu soal dan misi, PRD 4 | Bab 32, 36–40 | Pilihan bagian dan hasil | QuizMenu dengan lima bagian, misi lengkap dan tinjauan | E–G, K. Jawaban dan navigasi dapat diakses | Implemented and Verified | Skor tersimpan lokal |
| Modul 9–10, rangkuman dan glosarium, PRD 2 | Bab 32 | Layar isi situs | Lima rangkuman, empat kesalahan umum, delapan istilah | K, buka dan kembali lulus | Implemented and Verified | Isi sesuai situs dan materi |
| Modul 11, biodata, PRD 2 | Bab 32, dilarang membuat data | Contoh isian kosong | Judul, mata pelajaran, topik dan pemberitahuan | K, halaman terbuka, contoh identitas disembunyikan | Partially Implemented | Nama, foto, NIM, instansi dan pembimbing belum tersedia |
| Tujuh pemicu EDU, PRD 3 | Bab 33–36 | Papan prosedural dan proksi v02 terpisah | physics, Game, MaterialCardModal, kartu awal dan kunjungan ulang | E, tujuh judul dan isi, berhenti, E, tombol sentuh dan lanjut lulus | Implemented and Verified | Wilayah 3D dan jumlah modul berbeda |
| 15 PG, BA | Bab 36–38 | Dua bank | bank.json, opsi per sesi, 4 poin per soal | 15 kunci dan opsi cocok, jawaban salah mendapat pembahasan, 60/60 | Implemented and Verified | Kunci ikut aplikasi |
| Lima isian, BA | Bab 39 | Normalisasi terpisah | lesson.short khusus per nomor, soal 16–20 | Format valid, salah, kosong dan rusak diuji, 20/20 | Implemented and Verified | Tidak menilai semua cara penulisan |
| U1 dan U2, BA dan PRD 4.2 | Bab 40 | Rubrik v02 | Empat subbagian dengan langkah dan hasil, tombol Next selalu aktif | F, I, 10+10, parsial 2 dan kosong 0. Tidak macet | Implemented and Verified | Penjelasan bebas memerlukan guru |
| Skor, predikat, pangkat, PRD 4.3 | Bab 38, 41 | Pangkat situs berdasarkan nilai | report, total 60+20+10+10, pangkat dari kemajuan | F, batas kategori dan pangkat independen akurasi lulus | Implemented and Verified | Urutan mengikuti soal pertama yang belum terkirim |
| Hasil siswa dan dua tombol, PRD 4.3 | Bab 42 | Kartu skor anonim | ResultScreen memakai profil, potret, status, rincian dan peringkat | G, nilai 100 dan kedua jalur kembali lulus | Implemented and Verified | Data di gambar adalah sesi uji |

## Permainan dan teknik

| Persyaratan dan sumber | Arahan terbaru | Kondisi awal | Implementasi | Validasi dan hasil | Status | Batasan |
| --- | --- | --- | --- | --- | --- | --- |
| Dunia dan sumber Blender, v02 | Bab 22–23 | Dunia terpisah | GLB tujuh zona dan manifest dipakai langsung | SHA-256 sama, lintas batas dan 33 tekstur lulus | Implemented and Verified | Tidak mengubah sumber produksi |
| Tokoh dan klip, v02 | Bab 24 | Dua GLB terverifikasi | Rig 81 sendi, atlas dan animasi asli, satu mixer aktif | B/C, Idle, Walk dan Run kedua tokoh. Hash identik | Implemented but Not Fully Verified | Deformasi pakaian semua frame tidak diaudit ulang |
| Ganti tokoh | Bab 25 | Pilihan awal | Ganti tokoh dalam dunia, pose dan kamera tetap | D, tiga pergantian, satu aktor dan skor 20 tetap | Implemented and Verified | Penggantian pertama dapat menunggu unduhan |
| Desktop dan kamera, PRD 3 | Bab 26, 29 | Input lama dan pengendali v02 | WASD, panah, Shift, E, Esc, seret dan gulir | Kontrol dan lintas dunia, tabrakan, tangga, gravitasi lulus | Implemented and Verified | Tidak semua sudut ruang diuji |
| Stik dan multisentuh, v02 | Bab 27–28 | D-pad | Pointer terpisah, zona mati, arah 360°, lari, kamera, lepas | I, tiga sentuhan, pembatalan, putar layar, tombol papan lulus | Implemented but Not Fully Verified | Emulasi sentuh Chrome |
| Layar dan formulir | Bab 30–31, 54 | Lobi responsif tanpa input | student.css, tinggi dinamis dan scroller | J, sepuluh ukuran, orientasi dan fokus lulus | Implemented but Not Fully Verified | Papan ketik HP nyata belum diuji |
| Kualitas dan pemuatan | Bab 43–45 | Kode dunia dimuat di awal situs | Lazy import, culling, cache, tetangga zona dan mode grafis | L, Auto, Low, Medium, High dan batas tiga zona lulus | Implemented but Not Fully Verified | Sesi panjang dan penurunan otomatis saat beban ekstrem belum diuji |
| Target performa dan ukuran, PRD teknik | Bab 46 | Angka prototipe historis | Brotli, salinan web audio dan gambar | 60,01 FPS desktop, 60,00 emulasi, 4,97 MB transfer dan 15,98 MB mentah | Partially Implemented | Batas mentah dan HP fisik belum terpenuhi atau terukur |
| Kendaraan, PRD | Bab 47 | Ada komponen lama | Tidak dimuat | Panduan menyebut penundaan | Deferred | Sesuai keputusan pengguna |
| Profesi lain, PRD | Bab 47 | Ada daftar lama | Hanya dua tokoh aktif | A, satu pemilih dua tokoh | Deferred | Sesuai keputusan pengguna |
| Build, jalur SPA dan pemulihan | Bab 49–53 | Vite dan rewrite tersedia | Paket, pemuatan lokal, penanganan error, skrip pengujian | L, build dan refresh lulus, delapan kasus pemulihan | Implemented and Verified | Hanya host lokal |
| Rilis publik | Bab 50 | Konfigurasi Vercel ada | Dipertahankan, tanpa publikasi | Tidak dijalankan sesuai lingkup | Deferred | Memerlukan izin tersendiri |
