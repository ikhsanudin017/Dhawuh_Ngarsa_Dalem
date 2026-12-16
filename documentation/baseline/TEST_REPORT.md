# Pengujian prototipe

Pelaksanaan lokal di Windows, 16 Desember 2026. Aplikasi dijalankan sebagai build produksi. Browser pengujian memakai profil baru yang terpisah dari penyimpanan pengguna. Tidak ada siswa atau nilai nyata yang terlibat.

## Hasil pemeriksaan

| Pemeriksaan | Hasil dan bukti |
| --- | --- |
| Instalasi | npm memasang paket dan lockfile, Playwright Firefox dan WebKit tersedia. Chrome berasal dari instalasi Windows. |
| TypeScript | `npm run check` berhasil. Perintah diulang di `npm run build`. |
| Lint | `npm run lint` berhasil tanpa peringatan di src dan tests. |
| Unit dan integrasi | `npm test` lulus 11 dari 11. Lihat unit.log dan tests/core.test.ts. |
| Build | Vite 6.4.6 berhasil. Satu peringatan ukuran chunk Three.js dijelaskan di laporan performa. |
| Layanan | Vite preview di 4187 dan paket lokal di 4188 berhasil digunakan. 62/62 respons paket akhir cocok dengan SHA-256 sumber sesudah dekompresi. |
| Browser | Enam kelompok pengujian normal mencatat daftar kesalahan dan peringatan kosong. Periksa bidang errors dan warnings pada berkas browser-*.json. |

## Alur yang dijalankan

| Alur | Tindakan dan hasil | Bukti |
| --- | --- | --- |
| A | Memilih laki-laki, W dan panduan menuju titik 1–2, membuka kembali dengan E, mengirim soal pertama dan melanjutkan eksplorasi. Lulus. | browser-desktop.json |
| B | Memilih perempuan dari sesi baru, bergerak ke dua titik pertama, menjawab benar dan berjalan dengan panah bawah. Lulus. | browser-second.json |
| C | Tiga pergantian tokoh setelah memperoleh 4 poin dan memilih draf berikut. Pose tersimpan sama, kamera, zona, urutan, draf, hasil dan pangkat tetap. Satu model aktif. Lulus. | browser-desktop.json |
| D | Berjalan ke tujuh trigger melalui pengendali dan panduan rute. Judul dan ilustrasi cocok, seluruh materi ditandai dibaca. Lulus. | browser-desktop.json |
| E | Mengirim 15 pilihan, 5 isian dan 2 uraian lewat antarmuka. Opsi dicari menurut isi sesudah diacak dan pembahasan dibandingkan. Lulus. | browser-desktop.json |
| F | Skenario seluruh jawaban benar menghasilkan 60 + 20 + 10 + 10, Sangat Baik, Juru Peta Keraton. Lulus. | browser-desktop.json, 05-hasil.png |
| G | Memuat ulang, masuk kembali dan membandingkan pose, urutan, materi, tokoh, skor dan hasil. Lulus. | browser-desktop.json |
| H | Tiga sentuhan melalui protokol Chrome untuk joystick, kamera dan lari. Yaw dan posisi berubah, Run_Loop lalu Idle_Loop saat dilepas. Lulus. | browser-mobile.json |
| I | Simulasi 390×844 → 844×390 → 390×844 saat berjalan bebas. Posisi dan sudut bertahan. Lulus. | browser-mobile.json |
| J | Rotasi saat U1 terbuka mempertahankan langkah dan hasil. Pengosongan U1 dan U2 lalu Next memberi 0, layar hasil dan kembali ke lobi berfungsi. Lulus. | browser-mobile.json |
| K | Memilih Low, Medium, High dan Auto tanpa memuat ulang sesi. Mode tersimpan, tingkat manual berubah, posisi bertahan. Lulus. | browser-mobile.json |
| L | Memutar dan memperbesar kamera, lalu panah bawah + Shift dari Keraton ke Tugu, W + Shift melalui sembilan lintasan batas dua arah hingga mendekati Krapyak. Tanah tetap menopang tokoh, semua tujuh zona aktif bergantian. Lulus. | browser-zones.json, 10-krapyak.png |

## Matriks layar dan regresi

- Desktop 1366×768 dan 1920×1080, potret 360×800, 390×844 dan 412×915, lanskap 800×360, 844×390 dan 915×412, tablet 768×1024 dan 1024×768. Sepuluh ukuran lulus pemeriksaan posisi tombol lobi, akses kontrol, panel bacaan serta lebar konten. Lihat browser-devices.json. Tidak semua misi diulang pada setiap ukuran.
- Firefox dan WebKit Playwright pada Windows menjalankan soal pertama, memuat tokoh perempuan dan memverifikasi gerak W menggunakan WebGL 2 di 1024×768. Lihat browser-engines.json. Ini pengujian singkat dua engine.
- Permasalahan yang diperbaiki mencakup perpotongan jarik saat jog, representasi sudut setelah refresh, tinggi dialog saat rotasi dan opsi viewport yang diabaikan WebKit. Tes pergantian pernah membaca data HUD yang masih mencatat Run_Loop setelah panel ditutup. Tes kini menunggu Idle_Loop, memeriksa posisi tersimpan secara persis dan tetap membandingkan pose layar dalam toleransi 0,0001.
- Pengujian dilakukan bertahap. L memakai Vite preview sebelum penambahan kompresi. B, matriks dan tes engine memakai server Brotli sebelum pembatasan Auto terakhir. A/C/D/E/F/G dan H/I/J/K diulang setelah pembatasan tersebut. Seluruh kelompok uji normal terakhir lulus. Log kualitas dan JSON memuat waktu masing-masing, dengan stempel ISO UTC.
- Tes inti memeriksa kunci asli dan pemetaan secara terpisah. Skenario nilai sempurna di browser memakai jawaban acuan dari bank yang sama sehingga menguji integrasi UI dan perhitungan. Validasi akademik independen tetap memerlukan guru.
- Versi npm menyampaikan peringatan usia dukungan ESLint 9 dan dependensi transitif three-mesh-bvh 0.7.8. Gim memakai proksi kotak sendiri dan tidak mengaktifkan fitur BVH paket itu. Evaluasi pembaruan bersama versi Fiber/Drei sebelum rilis ke publik.

Untuk mengulang gunakan perintah pada README. Nama test case untuk setiap kelompok mengikuti argumen tests/browser.mjs. Bukti visual disimpan di direktori previews.


## Uji pemulihan dengan kegagalan buatan

Jalankan `node tests/recovery.mjs` saat port 4188 aktif. Di Chrome, enam pemeriksaan lulus. Pengujian menanam simpanan rusak sebelum aplikasi berjalan, memutus unduhan avatar, menyajikan GLB zona tidak valid, memutus satu tekstur, memicu hilangnya konteks WebGL, lalu memeriksa pilihan tokoh sesudah reload. Kegagalan yang disengaja menampilkan jalur pemulihan dan tidak menghasilkan exception tanpa penanganan. Lihat `fault-tests.json`. Pengujian ini dipisahkan dari pemeriksaan jaringan normal.
