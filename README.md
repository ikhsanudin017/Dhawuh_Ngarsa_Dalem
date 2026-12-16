# Dhawuh Ngarsa Dalem

**Petualangan Skala ing Kraton Yogyakarta** adalah permainan matematika kelas VI tentang rasio, perbandingan senilai dan skala. Versi integrasi lokal 16 Desember 2026 memakai situs utama, dua karakter dan tujuh kawasan Master World v02. Buka [laporan integrasi](documentation/INTEGRATION_REPORT.md) untuk melanjutkan pekerjaan dari cabang `integration/student-world-v02`.

## Menjalankan situs

Buka terminal di folder yang memuat `package.json` ini. Gunakan Node.js 22.14 atau lebih baru. Pengujian memakai Node.js 24.15.0 di Windows. Instalasi memerlukan akses ke paket npm atau cache yang sudah lengkap.

```powershell
npm ci
npm run dev
```

Gunakan alamat yang dicetak Vite. Untuk memeriksa hasil produksi lokal, hentikan server pengembangan atau gunakan terminal kedua.

```powershell
npm run check
npm run lint
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 4191 --strictPort
```

Buka [pratinjau lokal](http://127.0.0.1:4191/). Alamat ini berlaku pada komputer yang menjalankan server. Jika server sudah aktif, langsung buka tautannya. Jangan membuka `dist/index.html` lewat `file://`. Aplikasi memerlukan HTTP dan WebGL 2 untuk permainan 3D. Simpan `public` dan kode sumber untuk mengembangkan proyek. Hasil build di `dist` bisa dibuat ulang dari repositori ini tanpa Blender dan tanpa folder prototipe.

## Cara bermain

1. Pilih karakter di lobi, isi **Nama lengkap** dan **Kelas**, lalu pilih **Mulai Perjalanan**. Untuk mencoba tanpa data nyata, gunakan nama latihan dan kelas seperti `VI A`.
2. Gunakan WASD atau panah untuk berjalan, Shift untuk berlari, seret mouse untuk mengarahkan kamera dan gulir untuk mengatur jaraknya. Tekan E untuk membuka lagi papan di dekat tokoh. Esc membuka jeda atau menutup tampilan aktif.
3. Di layar sentuh, geser stik kiri. Gunakan jari lain untuk menggeser kamera dan tahan **Lari** bila diperlukan. Ketuk penunjuk emas untuk mengikuti rute. Ketuk lagi untuk berhenti.
4. Dekati papan, lalu pilih **Selesai baca** atau **Lanjut ke soal**. Ikon buku membuka daftar kartu. Membaca dari daftar tidak menambah hitungan lokasi yang telah didatangi.
5. Gunakan **Latihan soal** jika ingin langsung mengerjakan satu bagian atau seluruh misi. Pada soal uraian, tulis langkah dan hasil akhir untuk setiap bagian. **Next** mengirim jawaban. Bagian kosong mendapat nol. Tinjau kembali dari menu soal. **Ulangi** meminta konfirmasi dan hanya menghapus latihan siswa aktif.
6. Gunakan ikon dua orang untuk berganti tokoh. Jeda memuat pengaturan grafis, sakelar gamelan, akses soal dan pilihan kembali ke titik awal.

## Sesi bersama

- Saat kembali, periksa nama dan kelas sebelum melanjutkan. Pilih **Ganti siswa** untuk membuka sesi tersimpan atau **Siswa baru** untuk memulai dari nol. Mengganti nama atau kelas pada sesi aktif memerlukan konfirmasi pembuatan sesi terpisah. Dua sesi bernama sama memiliki penanda pendek yang berbeda.
- Bila progres anonim lama terdeteksi di alamat yang sama, pilih sumber milikmu dan konfirmasi penyalinan saat pertama kali membuat sesi. Pilihan awal memulai dari nol. Sumber lama dipertahankan.
- Data ada di localStorage profil peramban. Protokol, host dan port menentukan lokasi penyimpanan. `localhost`, `127.0.0.1`, alamat LAN dan domain HTTPS dapat memiliki data yang berbeda. Tidak ada sinkronisasi, kata sandi atau pembatasan akses antarsiswa. Hapus data situs hanya jika seluruh sesi memang boleh hilang.

## Pengujian dan bukti

Dengan pratinjau 4191 aktif, jalankan dua perintah berikut secara berurutan. Skrip memakai Google Chrome terpasang serta Firefox dan WebKit milik Playwright. Jika kedua mesin terakhir belum tersedia, jalankan `npx playwright install firefox webkit`. Setiap pengujian menggunakan profil terpisah. Menjalankan ulang skrip memperbarui bukti lokal.

```powershell
npm run test:browser
npm run test:perf
```

- [Hasil uji dan gambar](documentation/TEST_REPORT.md)
- [Ukuran dan performa](documentation/PERFORMANCE_REPORT.md)
- [Pemetaan persyaratan](documentation/REQUIREMENT_TRACEABILITY.md)
- [Batasan dan prioritas lanjutan](documentation/KNOWN_LIMITATIONS.md)
- [Asal aset dan lisensi](documentation/ASSET_LICENSES.md)

Situs belum dipublikasikan. Untuk peninjauan rilis berikutnya gunakan keluaran `dist` dengan root `/`. Periksa hak distribusi, penanganan aset biner dan kompresi di host tujuan sebelum mengizinkan rilis.

## Aset Visual

- Ilustrasi lobi pasangan berbusana Jawa dibuat khusus untuk proyek ini dengan image generation.
- Model pohon `public/models/quaternius-tree.glb`: [Tree oleh Quaternius di Poly Pizza](https://poly.pizza/m/2paAm1ja4w), lisensi CC0.
- Tekstur jalan `public/textures/cobblestone-pavement.jpg`: [Cobblestone Pavement oleh Charlotte Baglioni di Poly Haven](https://polyhaven.com/a/cobblestone_pavement), lisensi CC0.
- Musik perjalanan `public/audio/gamelan-kraton-yogyakarta.ogg`: rekaman [Gamelan angka 1 Kraton Ngayogyakarta oleh RTB45](https://commons.wikimedia.org/wiki/File:Gamelan_angka_1_Kraton_Ngayogyakarta.ogg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Sumber stereo dipertahankan di repositori. Salinan web Ogg Opus mono diputar di situs.
