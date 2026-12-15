# "Dhawuh Ngarsa Dalem": Petualangan Skala ing Kraton Yogyakarta

Web game edukasi 3D (Vite + React + TypeScript + Three.js / React Three Fiber + Tailwind CSS + Zustand) untuk pembelajaran Matematika Kelas VI (Fase C, Kurikulum Merdeka) materi **Rasio, Perbandingan Senilai, dan Skala** berbasis etnomatematika Keraton Yogyakarta dan Sumbu Filosofi.

## Cara Menjalankan Lokal
```bash
npm install
npm run dev
```

## Cara Build & Deploy ke Vercel
```bash
npm run build
```
1. Push folder ini ke repository GitHub.
2. Buka [Vercel](https://vercel.com), klik **Add New Project**, lalu pilih repository tersebut.
3. Framework Preset otomatis terdeteksi sebagai **Vite**. Klik **Deploy** (file `vercel.json` sudah disertakan untuk SPA routing).

## Aset Visual

- Ilustrasi lobi pasangan berbusana Jawa dibuat khusus untuk proyek ini dengan image generation.
- Model pohon `public/models/quaternius-tree.glb`: [Tree oleh Quaternius di Poly Pizza](https://poly.pizza/m/2paAm1ja4w), lisensi CC0.
- Tekstur jalan `public/textures/cobblestone-pavement.jpg`: [Cobblestone Pavement oleh Charlotte Baglioni di Poly Haven](https://polyhaven.com/a/cobblestone_pavement), lisensi CC0.
- Musik perjalanan `public/audio/gamelan-kraton-yogyakarta.ogg`: rekaman [Gamelan angka 1 Kraton Ngayogyakarta oleh RTB45](https://commons.wikimedia.org/wiki/File:Gamelan_angka_1_Kraton_Ngayogyakarta.ogg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Berkas asli digunakan tanpa perubahan; volume pemutaran diatur di aplikasi.
