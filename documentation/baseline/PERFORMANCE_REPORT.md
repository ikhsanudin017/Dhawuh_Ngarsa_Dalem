# Performa dan ukuran

## Metode

Pengukuran lokal pada 16 Desember 2026 di Windows dengan Chrome 159.0.8154.59 melalui Playwright headless. WebGL melaporkan Intel UHD Graphics melalui ANGLE D3D11. Kedua pengujian memakai skala piksel 1 dan perangkat keras yang sama. Sampel 390×844 adalah emulasi layar sentuh, sehingga angka ini belum mengukur HP.

`tests/performance.mjs` membuka konteks baru, memeriksa hash seluruh 62 respons lokal setelah dekompresi, memilih tokoh, mencatat jeda klik sampai metrik kanvas pertama, lalu melakukan pemanasan 3,9 detik. Setiap sampel mengukur sekitar 7,8 detik requestAnimationFrame saat maju, mundur, lalu diam di halaman Keraton. Ini mengukur ritme frame browser. Pembuatan shader, aktivitas lain dan suhu komputer dapat mengubah hasilnya. Data mentah ada di `performance.json`.

| Metrik akhir | 1366×768 laki-laki | 390×844 perempuan |
| --- | ---: | ---: |
| Klik hingga adegan aktif | 2,759 dtk | 2,701 dtk |
| Frame tercatat | 466 | 469 |
| FPS rata-rata | 59,62 | 60,01 |
| Median / p95 | 16,7 / 16,9 ms | 16,7 / 16,8 ms |
| Selang terpanjang | 50 ms | 20 ms |
| Panggilan gambar | 223–260 | 163–207 |
| Segitiga tergambar | 187.462–203.308 | 188.990–208.410 |
| Tekstur yang dilaporkan renderer | 35 | 35 |
| Transfer badan respons sampai siap | 2.260.902 B | 2.285.838 B |
| Transfer termasuk overhead HTTP | 2.275.371 B | 2.300.307 B |
| Isi sesudah dekompresi | 5.910.279 B | 6.074.539 B |

Lobi sebelum 3D menerima 231.368 B badan respons, 419.161 B setelah dikembangkan. Angka lokal bukan estimasi waktu muat jaringan sekolah. Transisi sembilan batas pada pengujian lintas dunia L menggunakan 127–350 panggilan gambar, 134.636–259.958 segitiga dan 35–36 tekstur pada titik sampel. Tidak ada pengukuran GPU fisik ponsel atau uji ketahanan panjang.

## Ukuran build

| Komponen | Mentah (B) | Dengan Brotli atau format asli (B) |
| --- | ---: | ---: |
| JavaScript gabungan | 1.107.212 | 258.360 |
| GLB laki-laki | 980.176 | 369.614 |
| GLB perempuan | 1.144.436 | 394.550 |
| GLB Keraton awal | 2.526.684 | 349.839 |
| Tekstur lingkungan unik | 1.113.716 | 1.113.716 |
| Tujuh zona termasuk tekstur | 11.620.504 | 2.586.668 |
| Seluruh payload web unik | 15.304.462 | 4.048.416 |

Ukuran dihitung dalam byte desimal. Beberapa baris merupakan bagian dari agregat. Indeks `transfers.json` memuat nilai per URL. Layanan lokal mengirim JS, HTML, CSS, SVG dan GLB dengan Brotli bila didukung. Foto, font dan gambar terkompresi disajikan apa adanya. Server menyediakan jalur tanpa kompresi bagi klien lain. Paket `play` lengkap beserta peluncur, indeks dan lisensi sekitar 4,10 MB. Node.js dan browser menjadi prasyarat di luar paket.

**Target 5 MB terpenuhi untuk paket siap jalan dan JavaScript.** Keseluruhan isi build mentah Vite mencapai 15,30 MB. Jika target diterapkan pada seluruh hasil setelah dekompresi, syarat tersebut belum tercapai. Proyek sumber dengan .blend dan bukti pengujian berukuran lebih besar.

## Keputusan teknis

- Kode 3D dimuat setelah memilih tokoh. Vite memperingatkan bundel Three.js 683,68 kB melampaui ambang 500 kB. Peringatan ini tetap terlihat. Mengunduh paket Three.js ditunda sampai pemain masuk.
- GLB dunia yang digunakan kembali sudah memakai instancing dan tekstur bersama. Geometri jauh dikeluarkan dari adegan. Maksimal tiga zona berada pada jendela aktif. Cache byte dan tekstur tetap dapat bertahan sampai tab ditutup. Kotak tumbukan dimuat dari manifest agar fisika tidak tergantung unduhan visual.
- Estimasi tekstur lingkungan sebesar 30.102.869 B untuk 33 gambar unik dengan asumsi RGBA8 dan mipmap penuh. Setiap atlas tokoh menambahkan kira-kira 5.592.405 B. Total estimasi dengan dua atlas sekitar 39,4 MiB. Buffer, bayangan, framebuffer, driver, duplikasi kanal, geometri, dan memori JS di luar angka ini. Tidak ada pembacaan VRAM fisik.
- Uji sebelum penyesuaian Auto mencatat 34,55 dan 50,82 FPS dengan jeda terpanjang 3.683,1 dan 1.366,2 ms. Lihat `performance-before.json`. Pergantian otomatis yang mengaktifkan bayangan saat sesi berlangsung dicurigai ikut memicu jeda. Pengujian ini tidak mengisolasi seluruh aktivitas GPU.
- Auto kini mengukur jendela tiga detik, turun jika FPS di bawah 29 dan pulih sesudah tiga jendela berturut-turut di atas 52. Low dan Medium menggunakan bayangan kontak sederhana serta jarak pandang, batas resolusi dan jarak detail berbeda. High dapat dipilih manual untuk bayangan dinamis 1024² terpusat dekat pemain. Pergantian manual pertama masih dapat membutuhkan kompilasi shader. Pengukuran ulang pada kedua viewport menggunakan Auto di tingkat Medium.
