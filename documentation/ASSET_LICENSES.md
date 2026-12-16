# Sumber, izin dan kredit aset v02

## Situs utama yang diintegrasikan · 16 Desember 2026

- Situs memakai 7 GLB lingkungan, 33 tekstur, 2 GLB karakter dan 2 potret Cycles asli. Berkas tersebut cocok dengan prototipe berdasarkan SHA-256. [Bukti pemeriksaan](asset-check.json) dan [inventaris tekstur](TEXTURE_INVENTORY.csv) tersedia di dokumentasi. Potret dipakai pada hasil siswa. Lobi tetap memakai ilustrasi pasangan dari repositori utama.
- Ilustrasi lobi dibuat khusus untuk proyek menurut README situs. `public/images/lobby-kraton.png` tetap ada. Salinan WebP untuk situs dikodekan dengan libwebp kualitas 83 pada dimensi asli.
- [Gamelan angka 1 Kraton Ngayogyakarta](https://commons.wikimedia.org/wiki/File:Gamelan_angka_1_Kraton_Ngayogyakarta.ogg) oleh RTB45, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Sumber stereo `public/audio/gamelan-kraton-yogyakarta.ogg` dipertahankan. Untuk web, rekaman dikonversi dengan FFmpeg ke Ogg Opus mono 36 kbit/detik dengan VBR terbatas. Aplikasi mengulang rekaman dan menyediakan sakelar suara.
- [Kredit di situs](../public/kredit.txt) dan [pemberitahuan pustaka](../public/THIRD_PARTY.txt) ikut dalam build. Lisensi yang dicatat untuk masing-masing aset perlu dipertahankan. Berkas font prototipe, PDF, sumber .blend, arsip asal dan dokumen serah terima tidak disertakan di build. Font situs memanfaatkan sistem pengguna. Pohon dan tekstur jalan versi lama tetap di repositori.
- Catatan di bawah berasal dari inventaris produksi dan prototipe. Istilah paket, font dan ilustrasi peraga pada bagian historis menjelaskan prototipe terdahulu. Izin distribusi keseluruhan proyek dan pengesahan budaya belum dikonfirmasi. Pemeriksaan kali ini berdasarkan atribusi, metadata dan lisensi lokal. Tidak ada pelepasan hak atas seluruh proyek.



## Lingkungan

Geometri Keraton v01 dan modul v02 dibuat untuk proyek Dhawuh Ngarsa Dalem. Fasad, pagar, perkerasan, lampu, tengara, meja belajar, papan, proksi dan penanda dipertahankan sebagai aset proyek. Tidak ada lisensi terbuka menyeluruh yang ditetapkan untuk proyek. Simpan catatan ini bersama berkas sumber dan pratinjau.

Tekstur turunan dan pencahayaan menggunakan [aset Poly Haven berlisensi CC0](https://polyhaven.com/license). Peta diubah ukuran, warna atau salurannya untuk produksi. Kode pendek berikut merujuk nama berkas di [inventaris tekstur](TEXTURE_INVENTORY.csv).

- `stone`, `path`, `patio`, `sand` dan `grass` berasal dari [Stone Floor](https://polyhaven.com/a/stone_floor), [Pavement 02](https://polyhaven.com/a/pavement_02), [Patio Tiles](https://polyhaven.com/a/patio_tiles), [Sand 01](https://polyhaven.com/a/sand_01) dan [Grass Ground](https://polyhaven.com/a/grass_ground). `grain` merupakan olahan pasir dan derau untuk aspal.
- Permukaan kayu, genteng dan plester memakai [Dark Wood](https://polyhaven.com/a/dark_wood), [Fine Grained Wood](https://polyhaven.com/a/fine_grained_wood), [Clay Roof Tiles](https://polyhaven.com/a/clay_roof_tiles) serta [Painted Plaster Wall](https://polyhaven.com/a/painted_plaster_wall).
- Dedaunan dan batang memakai turunan [Pachira Aquatica 01](https://polyhaven.com/a/pachira_aquatica_01), [Tree Small 02](https://polyhaven.com/a/tree_small_02) dan [Grass Medium 01](https://polyhaven.com/a/grass_medium_01). Langit Blender memakai [Kloofendal 48d Partly Cloudy Pure Sky](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky).
- Atlas `materi` berisi judul proyek. Catatan produksi v01 menyebut rasterisasi dengan Georgia Bold di Windows. Berkas font dan PDF tidak didistribusikan di ZIP.

## Kredit karakter yang perlu ikut saat berbagi

[Blangkon](https://sketchfab.com/3d-models/blangkon-85a380fe76ad4e9994d7932d0870336f) oleh [harimurti](https://sketchfab.com/harimurti), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Penutup kepala diadaptasi untuk karakter Abdi Dalem proyek ini. Nama pembuat, sumber dan lisensi tercantum di metadata GLB lokal. Pertahankan kredit, tautan sumber dan lisensi serta keterangan perubahan saat menggunakan turunannya.

Universal Base Characters [Standard] dan Universal Animation Library [Standard] oleh [Quaternius](https://quaternius.com/), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), sesuai berkas lisensi lokal `License_Standard.txt` dan `License.txt`. Master dan zona 04 menyertakan salinan referensi karakter yang sudah ada. Semua GLB lingkungan mengecualikan karakter.

## Referensi yang tidak didistribusikan

Model Tugu oleh Djonk dari Sketchfab hanya dipakai sebagai referensi visual lokal, sesuai catatan produksi v01. Mesh tengara dibangun terpisah. Dua model Rumah Joglo Indonesia oleh mbung, pack Ultimate Stylized Nature, model referensi Abdi Dalem lain, kebaya, pustaka sumber dan arsip eksternal tidak disertakan. Catatan asal produksi terdahulu tetap tersedia di direktori induk proyek lokal. Untuk penerbitan publik, periksa juga kepemilikan materi proyek dan cakupan izin penggunaan yang direncanakan.

## Prototipe petualangan

- Model perempuan memanfaatkan bentuk tangan dari **Universal Base Characters [Standard]** perempuan, kaki dan gaya wajah dari tokoh proyek, pengerjaan ulang siluet, kebaya, rambut, hiasan dan penyesuaian rig lokal. Kedua karakter memakai atlas asli proyek yang memuat bagian tekstur turunan blangkon, termasuk pada bagian atlas yang tidak digunakan oleh model perempuan. Pengolahan blangkon meliputi retopologi, penyesuaian bentuk, UV, lipatan, mondolan dan pembobotan. Animasi jog Quaternius disesuaikan untuk langkah pendek, gerak kain dan pijakan. Kredit dan lisensi di atas tetap menyertai paket.
- [Kebaya Labuh Batik 2](https://sketchfab.com/3d-models/kebaya-labuh-batik-2-2be058d5ee7c4fdca4b09b9ca4659cb8) oleh eeelabvisual berlisensi [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) menjadi acuan bentuk. Geometri dan materi model itu tidak ikut dalam paket.
- [Abdi Dalem Experience dari Keraton Yogyakarta](https://tourism.kratonjogja.id/id-ID/tour/1-abdi-dalem-experience/) menjadi acuan tangkeban, nyamping, dan gelung tekuk. Warna dan stilisasi wajah serta ornamen merupakan pilihan artistik. Desain belum melalui pengesahan lembaga budaya.
- Gambar pemilih merupakan render Cycles dari kedua tokoh. Latar dan gambar peraga WebP berasal dari pratinjau dunia v02. Motif kecil antarmuka berbentuk SVG dibuat untuk prototipe ini.
- Soal, pembahasan, angka dan kartu berasal dari **Bahan Ajar Rasio, Perbandingan, dan Skala (Keraton Yogyakarta)** dan spesifikasi proyek milik pengguna. Pemakaian ini sebatas prototipe lokal. Periksa izin konten jika hendak mendistribusikan ke publik. Tidak ada PDF mentah dalam paket.
- Nunito dan Cormorant Garamond lokal dari Fontsource menggunakan SIL Open Font License. Lihat NUNITO-OFL.txt dan CORMORANT-OFL.txt. Ikon Lucide dan pustaka aplikasi tercatat di THIRD_PARTY.txt.
