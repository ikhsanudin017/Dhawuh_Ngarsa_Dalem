# Batasan dan urutan pemeriksaan berikutnya

## Sebelum dipakai di kelas

1. **Uji HP fisik.** Android dan iOS belum diuji. Coba HP kelas menengah dan perangkat dengan memori terbatas. Uji juga Safari di iPhone. Periksa ukuran sentuhan, rotasi dengan papan ketik terbuka, bilah alamat yang bergerak, area takik, pengalihan aplikasi, audio, panas dan FPS setelah bermain lama. WebKit di Windows dan ukuran layar emulasi tidak membuktikan hasil di iOS.
2. **Konfirmasi identitas penyusun.** Halaman biodata memuat judul, mata pelajaran dan topik yang tersedia. Isian contoh lama tidak ditampilkan. Foto, nama, NIM, program studi, instansi dan pembimbing masih menunggu sumber resmi serta izin penggunaan.
3. **Minta peninjauan guru.** Perhitungan uraian mengenali pola tertentu. Penjelasan naratif atau cara hitung lain dapat dinilai terlalu rendah. Tinjau jawaban U1 dan U2 dari nomor soal, terutama saat ada tanda perlu ditinjau. Kunci jawaban ada di aplikasi lokal. Nilai ini cocok untuk latihan, tanpa jaminan integritas ujian terawasi.
4. **Tentukan kebijakan perangkat bersama.** Siswa lain yang menggunakan profil peramban yang sama dapat membuka sesi tersimpan. Gunakan profil peramban terpisah bila diperlukan. Hindari mengedit satu sesi serentak di beberapa tab. Penulisan terakhir dapat menggantikan perubahan tab sebelumnya. Tidak ada cadangan cloud, ekspor otomatis, pemulihan lintas perangkat maupun perlindungan terhadap penghapusan data situs.
5. **Bedakan perbaikan nama dari pergantian siswa.** Nama atau kelas yang diubah memulai sesi baru setelah konfirmasi. Data sesi sebelumnya tetap tersedia. Impor lama hanya bisa mendeteksi kunci di origin yang sama. Nama siswa pemilik data lama tidak dapat dipastikan oleh aplikasi.

## Sebelum publikasi

- Versi ini hanya berjalan lokal. Tidak ada URL internet yang dapat dikirim ke klien. Jika nantinya ingin merilis, periksa hak distribusi bahan ajar, ilustrasi, rekaman dan aset turunan serta validasi budaya dengan pihak yang berwenang. Atribusi tercantum dalam [catatan aset](ASSET_LICENSES.md).
- Transfer semua berkas dengan layanan Brotli lokal berada sedikit di bawah 5 MB. Ukuran build mentah melebihi 5 MB. Uji konfigurasi kompresi GLB, MIME, cache, jaringan lambat dan pemuatan ulang di host tujuan. Belum ada pengukuran hosting publik.
- Suara web memakai Ogg Opus mono untuk menghemat unduhan. Pemutaran tergantung dukungan codec dan kebijakan audio peramban. Kualitas stereo asli masih tersedia di repositori. Tidak ada uji dengar lintas perangkat.
- Pengujian lintas kawasan berdurasi beberapa menit. Cache tekstur dan byte aset dapat bertahan di tab. Belum ada pengukuran penggunaan memori selama satu jam, latensi sentuhan ke piksel, atau pemeriksaan deformasi pakaian setiap frame dalam semua sudut. Pengaktifan High pertama kali dapat menimbulkan jeda kompilasi shader.
- `npm ci` memberi peringatan deprecasi pada `three-mesh-bvh@0.7.8` dari dependensi lama dan `eslint@9.39.5` untuk pengembangan. Evaluasi pembaruan terpisah dengan pengujian ulang grafis. Pemeriksaan ini tidak mencakup audit keamanan paket.

## Ditunda sesuai arahan

Kendaraan dan profesi tambahan tidak aktif. Perjalanan dilakukan dengan berjalan atau berlari. Antarmuka aktif hanya berbahasa Indonesia. Kamus sapaan dan formulir siap diperluas, sedangkan isi bahan ajar tetap mengikuti sumber.
