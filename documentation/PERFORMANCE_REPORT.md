# Performa dan ukuran build

16 Desember 2026 · Windows · Chrome 159.0.8154.107 headless · ANGLE D3D11 pada Intel UHD Graphics

**Seluruh transfer terkompresi mencapai 4.970.457 byte. Build mentah mencapai 15.984.253 byte.** Ambang 5.000.000 byte terpenuhi untuk jumlah badan respons pada pratinjau dengan Brotli, dengan sisa 29.543 byte. Ambang yang sama belum tercapai jika berlaku pada seluruh isi mentah `dist`. Angka ini tidak menjamin hasil hosting lain.

## Metode

`npm run test:perf` memeriksa 52 URL lokal. SHA-256 respons yang didekompresi semuanya cocok dengan berkas build. [Rincian transfer](transfers.json) menyertakan ukuran asli, jenis pengodean dan panjang badan respons masing-masing. Pratinjau Vite memakai Brotli kualitas 9 untuk GLB, JavaScript, CSS, HTML serta TXT. Gambar dan audio dikirim dalam formatnya sendiri. Setiap URL dihitung sekali. Tidak ada file .br kedua di `dist`. Biaya header jaringan, permintaan audio berulang dan paket sumber tidak termasuk dalam total tersebut.

Sesudah verifikasi, cache kompresi server sudah terisi. Setiap sampel memakai konteks peramban baru dengan skala piksel 1. Skrip mengukur klik sampai metrik pertama di kanvas, pemanasan 3,9 detik, lalu kira-kira 7,8 detik maju, mundur dan diam di Keraton. Angka FPS memakai interval requestAnimationFrame. Pengukuran mencakup ritme peramban, tanpa pembacaan langsung waktu GPU atau latensi sentuhan. Sistem Auto berada di Medium pada kedua sampel. [Data mentah](performance.json) tersedia.

## Ukuran per komponen

| Komponen | Mentah dalam byte | Transfer dalam byte |
| --- | ---: | ---: |
| JavaScript awal | 287.364 | 79.049 |
| JavaScript permainan yang dimuat kemudian | 870.479 | 211.967 |
| JavaScript gabungan | 1.157.843 | 291.016 |
| CSS | 50.205 | 11.070 |
| Latar lobi WebP | 317.854 | 317.854 |
| Musik Ogg Opus | 618.377 | 618.377 |
| GLB laki-laki | 980.176 | 396.599 |
| GLB perempuan | 1.144.436 | 439.072 |
| Zona Keraton awal, GLB saja | 2.526.684 | 422.069 |
| 33 tekstur unik | 1.113.716 | 1.113.716 |
| Lingkungan awal termasuk tekstur | 3.640.400 | 1.535.785 |
| Tujuh zona dan tekstur | 11.620.504 | 2.819.295 |
| Seluruh model, gambar, potret dan audio | 14.755.357 | 4.665.207 |
| Seluruh 52 berkas situs | 15.984.253 | 4.970.457 |

Baris agregat saling mencakup. Lobi sebelum bermain membutuhkan 408.393 byte badan respons, 656.205 byte setelah dekompresi. Tidak ada GLB yang diperlukan untuk pendaftaran. Saat permainan dimulai, hanya tokoh terpilih dan lingkungan awal yang dimuat terlebih dahulu.

| Metrik permainan | 1366 × 768 laki-laki | 390 × 844 perempuan, emulasi |
| --- | ---: | ---: |
| Klik ke metrik kanvas | 2,253 detik | 2,318 detik |
| Badan respons tercatat setelah pemanasan | 3.171.121 B | 2.689.306 B |
| Transfer termasuk overhead yang dilaporkan | 3.183.421 B | 2.702.206 B |
| Frame | 468 | 468 |
| FPS rata-rata | 60,01 | 60,00 |
| Median / p95 / maksimum | 16,7 / 16,8 / 18,3 ms | 16,7 / 16,9 / 17,1 ms |
| Panggilan gambar | 223–260 | 163–207 |
| Segitiga tergambar | 187.462–203.308 | 188.990–208.410 |
| Tekstur yang dilaporkan renderer | 35 | 35 |

Resource Timing hanya menghitung permintaan yang tercatat saat sampel diambil. Pengambilan audio dapat berlangsung bertahap. Jika seluruh musik dihitung satu kali bersama lobi, JS permainan, tokoh dan lingkungan awal, jumlah komponen mencapai 3.171.121 B untuk laki-laki dan 3.213.594 B untuk perempuan. Perbedaan dengan sampel di atas tidak berarti tokoh perempuan lebih kecil.

## Perbandingan dan keputusan

[Prototipe sebelumnya](baseline/PERFORMANCE_REPORT.md) melaporkan 59,62 dan 60,01 FPS, 2,759 dan 2,701 detik sampai kanvas, 4.048.416 B payload unik, sekitar 4,10 MB paket lokal serta 15.304.462 B build mentah. Lobi prototipe menerima 231.368 B. Situs utama terintegrasi memuat ilustrasi, gamelan dan UI yang berbeda. Pengodean server, versi Chrome dan aktivitas komputer dapat memengaruhi hasil. Selisih satu sampel tidak membuktikan peningkatan kecepatan.

Perkiraan awal untuk situs terintegrasi dengan audio stereo, latar kualitas 91 serta Brotli 6 mencapai 6.501.379 B. Versi web memakai salinan WebP kualitas 83, audio mono dan Brotli 9. Gambar PNG, audio stereo dan berkas lama tetap di repositori. Berkas lama yang tidak dipakai tidak dikirim. Model, rig, tekstur dan bank soal tetap sama.

[Uji lintas kawasan](zones.json) melewati batas zona dalam kedua arah. Renderer mempertahankan maksimal tiga zona di jendela aktif. Kualitas otomatis menilai tiga detik per jendela. Jika FPS di bawah 29, kualitas turun ke Low. Tiga jendela berturut-turut di atas 52 FPS memungkinkan pemulihan ke Medium. High tetap manual karena kompilasi shader bayangan dapat menimbulkan jeda. Skrip menguji pilihan keempat mode. Sampel performa ini tidak memaksa penurunan otomatis.

Estimasi RGBA8 dengan mipmap penuh untuk 33 tekstur lingkungan adalah 30.102.869 B. Setiap atlas karakter 1024² menambah sekitar 5.592.405 B. Dengan dua atlas, total sekitar 39,4 MiB. Ini tidak mencakup geometri, framebuffer, bayangan, cache peramban, driver dan duplikasi kanal. Penggunaan VRAM sesungguhnya, stabilitas sesi panjang, jaringan sekolah dan target minimal 30 FPS pada HP kelas menengah belum diukur.
