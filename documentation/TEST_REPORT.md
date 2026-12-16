# Hasil pengujian situs terintegrasi

16 Desember 2026 · Windows · Node.js 24.15.0 · Build produksi Vite di `http://127.0.0.1:4191/`

**16 dari 16 uji inti lulus, 0 gagal, 0 dilewati oleh pelaksana uji.** Tujuh skrip peramban dijalankan bertahap dan semuanya keluar dengan kode 0. Pengukuran terpisah memverifikasi 52 dari 52 berkas. Delapan pemeriksaan pemulihan lulus. Profil peramban sementara dan data siswa sintetis digunakan. Skenario HP fisik dan keyboard sistem tetap terbuka.

## Pemeriksaan teknis

| Pemeriksaan | Hasil |
| --- | --- |
| `npm ci` | 308 paket terpasang dari lockfile. Dua peringatan deprecasi dicatat di [batasan](KNOWN_LIMITATIONS.md). |
| `npm run check` | Lulus. TypeScript aplikasi serta konfigurasi Vite diperiksa. |
| `npm run lint` | Lulus untuk src, tes dan konfigurasi Vite. |
| `npm test` | 11 uji bawaan diadaptasi dan 5 uji baru lulus. [Log](unit.txt). |
| `npm run build` | Lulus. 1.632 modul, fase Vite 6,81 detik. [Log](build.txt). |
| `npm run preview` | Lulus pada port 4191. Buka root, muat ulang root dan muat ulang jalur SPA lulus. |
| Vite pengembangan | Uji singkat dengan konfigurasi pengembangan memuat satu kanvas dan satu tokoh tanpa error atau peringatan. |
| Aset | [49 kecocokan sumber](asset-check.json) termasuk bank, kartu dan 44 berkas visual. [52 kecocokan HTTP](transfers.json) dengan `dist`. Tidak ditemukan ketergantungan direktori privat di hasil web. |
| Konsol dan jaringan normal | Nol error, nol peringatan tercatat pada perjalanan normal di skrip browser utama. Tidak ada respons 4xx/5xx yang tidak diharapkan, exception tanpa penanganan atau permintaan ke origin lain yang terdeteksi dalam cakupan yang dipantau. |

## Perjalanan penerimaan

| Kode | Bukti eksekusi | Hasil |
| --- | --- | --- |
| A | [Desktop](desktop.json) | Satu grup dua tokoh, nama dan kelas di bawahnya, sapaan awal dan personal, penolakan input kosong dan kelas keliru. |
| B | [Desktop](desktop.json), [kontrol](controls.json) | Tokoh laki-laki aktif, identitas tersimpan, pengiriman ganda menghasilkan satu sesi dan satu kanvas. |
| C | [Matriks](matrix.json), [kontrol](controls.json), [sentuh](touch.json) | Tokoh perempuan memuat Idle, Walk, Run. Kamera berubah saat berlari. Berhenti di penghalang sekitar x = 3,17. Kedua GLB memakai rig 81 sendi. |
| D | [Desktop](desktop.json) | Tiga pergantian sesudah 5 PG benar mempertahankan ID, pose dan sudut kamera, jawaban, draf, kunjungan, pangkat, 20 poin dan satu aktor. |
| E | [Desktop](desktop.json) | Berjalan mengikuti rute ke tujuh pemicu. Teks kartu sesuai, gerak berhenti, E membuka kembali, tidak ada dialog rangkap. |
| F | [Desktop](desktop.json), [sentuh](touch.json) | Semua benar menghasilkan 60 + 20 + 10 + 10 = 100. Uji terpisah menghasilkan 0 pada PG salah, 4 pada PG benar, 2 untuk sebagian U1 dan 0 pada U2 kosong. Kedua uraian kosong juga bisa dilewati. |
| G | [Hasil aktual](evidence/06-hasil.png) | Nama dan kelas sesi uji, tokoh, 22/22 soal, 7/7 bacaan dan kunjungan, Sangat Baik dan Juru Peta Keraton. Kedua tombol kembali berfungsi. |
| H | [Desktop](desktop.json), [lobi](lobby.json) | Muat ulang dan mulai ulang mempertahankan pose, zona, kualitas, urutan opsi, skor dan jawaban. Siswa baru memperoleh nol. Sesi lama kembali ke 100. Draf, pembatalan reset, impor dan penolakan impor kedua format diuji. |
| I | [Matriks](matrix.json), [sentuh](touch.json) | Gerak, kamera dan lari bersamaan memakai tiga pointer. Pelepasan, pembatalan, putar sambil menyeret, kunjungan papan dengan ketukan dan kuis lulus dalam emulasi. Keyboard HP fisik belum diuji. |
| J | [Matriks](matrix.json) | Portrait ke landscape dan kembali. Isian lobi, pose, sudut kamera serta draf uraian bertahan. Mengecilkan viewport saat fokus dan menekan Enter juga diuji. |
| K | [Lobi](lobby.json) | Enam topik melalui tujuh kartu dan lima akses lain terbuka. Kembali dan mulai melalui petunjuk berfungsi. Isi identitas penyusun belum tersedia. |
| L | [Performa](performance.json), [dunia](zones.json), [rute](lobby.json) | Build dan pratinjau lulus. Kamera seret dan gulir, Shift, jalan serta lari berfungsi. Sembilan perpindahan batas zona dicatat antara Keraton, sisi Tugu dan sisi Krapyak. |

## Cakupan pendidikan

| Papan atau tahap | Isi dan penilaian |
| --- | --- |
| EDU_01 | Sumbu Filosofi dan pengenalan peran, tanpa soal wajib |
| EDU_02 | Rasio, nomor 1–5 |
| EDU_03 | Perbandingan senilai, nomor 6–10 |
| EDU_04 | Pengertian dan contoh skala, tanpa duplikasi soal |
| EDU_05 | Jarak sesungguhnya, nomor 11 |
| EDU_06 | Jarak pada peta dan mencari skala, nomor 12–13 |
| EDU_07 | Skala maket dan denah, nomor 14–15 |
| Isian | Nomor 16–20, masing-masing 4 poin |
| Uraian | U1 memakai 4,5 km dan 4,5 cm. U2 memakai 48 rengginang dan 32 ikat kacang panjang. Tiap bagian dinilai terpisah sampai 5 poin. |

Uji inti meliputi gerak diagonal, intensitas stik, zona mati, laju frame berbeda, tangga, gravitasi, tumbukan, sudut kamera, pemicu, kunci soal, permutasi opsi, isian dengan satuan, format salah, draf, jawaban terkunci, penilaian parsial dan data rusak. Nilai 0, 65, 66, 75, 76, 85, 86 dan 100 menguji batas predikat. Pangkat mengikuti tahap Rasio, Senilai, Skala lalu tantangan akhir. Hasil berturut-turut adalah Abdi Dalem Magang, Abdi Dalem Teliti, Juru Peta Muda dan Juru Peta Keraton. Skenario sempurna memakai kunci bank untuk menguji UI. Penilaian akademik independen tetap memerlukan guru.

## Matriks peramban dan layar

| Lingkungan | Ukuran atau versi | Cakupan |
| --- | --- | --- |
| Chrome Windows | 159.0.8154.107, 1366 × 768, 1920 × 1080 | Uji utama. Pengujian lobi, HUD, tombol dan dialog mencakup total sepuluh ukuran termasuk dua ukuran desktop. |
| Potret sentuh | 360 × 800, 390 × 844, 412 × 915 | Emulasi Chrome. Tiga pointer diuji pada 390 × 844. |
| Lanskap sentuh | 800 × 360, 844 × 390, 915 × 412 | Emulasi Chrome termasuk perubahan orientasi ke 844 × 390. |
| Tablet | 768 × 1024, 1024 × 768 | Emulasi Chrome dengan sentuh. |
| Firefox 142.0.1 dan WebKit 26.0 | 1024 × 768, Windows | Uji singkat pada masing-masing mesin. Profil perempuan, soal pertama 4 poin, WebGL 2 dan gerak maju lulus. |
| Android dan iOS fisik | Belum diuji | Perangkat, keyboard virtual asli, performa dan perilaku bilah peramban memerlukan pengujian nyata. |

## Pemulihan dan koreksi selama QA

[Delapan skenario](fault-tests.json) mencakup simpanan rusak, karakter hilang, GLB lingkungan tidak valid, tekstur hilang, konteks WebGL hilang, avatar dipulihkan, localStorage diblokir dan alokasi GPU ditolak. Kegagalan jaringan dan renderer sengaja dipicu di sesi terpisah. Tidak ada exception tanpa penanganan pada skenario itu.

Pemeriksaan awal menemukan favicon 404, impor tak terpakai, potongan gambar pada tablet dan peringatan Firefox akibat pelepasan konteks WebGL uji. Ikon, impor, tata letak dan pembuatan konteks sudah diperbaiki lalu diuji ulang. Skrip ketukan sempat memilih dua opsi dengan awalan sama. Pemilih diperbaiki untuk mencocokkan seluruh teks dan pengujian ulang lulus. Belum ditemukan masalah kritis yang dapat diulang pada jalur akhir yang diuji. [Batasan](KNOWN_LIMITATIONS.md) tetap berlaku.

## Gambar dari build yang dijalankan

[Lobi](evidence/01-lobi.png) · [Formulir terisi](evidence/01b-identitas.png) · [Lobi HP](evidence/06-lobby-mobile.png) · [Tablet](evidence/layout-768.png) · [Desktop](evidence/02-desktop.png) · [Potret](evidence/07-portrait.png) · [Lanskap](evidence/08-landscape.png) · [Materi](evidence/05-materi.png) · [Hasil](evidence/06-hasil.png) · [Krapyak](evidence/10-krapyak.png)

Lihat [laporan historis prototipe](baseline/TEST_REPORT.md) untuk pembanding dan [README](../README.md) untuk cara mengulang. Tautan relatif yang tertulis di dalam laporan historis mengacu pada folder prototipe asal.
