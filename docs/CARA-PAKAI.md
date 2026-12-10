# Cara membuat video baru

## Yang dikirim pemilik
Narasi (teks) + voice over. Latar, tokoh, gerak, dan kamera dirancang dari isi narasi.

## Alur
1. **Kerangka**
   `npm run baru -- <slug> "<JUDUL · BAGIAN n>" <voice-over> <narasi.txt>`
   - `narasi.txt`: satu subtitle per baris, urut sesuai suara. Dialog: `NAMA: teks`. Pakai `|` untuk memaksa pindah baris.
   - Membuat `src/videos/<slug>/` (storyboard, adegan awal, subtitle, thumbnail) dan mendaftarkan videonya.
2. **Waktu subtitle**: `baru` langsung menghitungnya dari jeda suara (perkiraan, biasanya meleset < 1 detik).
   Untuk waktu yang tepat, jalankan workflow **Waktu subtitle (whisper)** di tab Actions dengan `slug`.
3. **Storyboard**: isi `storyboard.md` per kalimat (yang terlihat, kamera, gerak) sebelum menggambar.
4. **Adegan**: ganti adegan awal di `shots.tsx`, beberapa adegan kecil per kejadian, kamera bervariasi.
   Daftar periksa tiap shot: satu sumber cahaya hangat yang terlihat, satu objek utama yang detail,
   tokoh di dunia berlapis (latar, tengah, depan), framing berbeda dari shot sebelumnya, sesuai kalimat narasi.
5. **Pratinjau**: `npx remotion still src/index.ts <Id> out/p.png --frame=N` — kirim gambar dulu sebelum commit.
6. **Thumbnail**: ganti ilustrasi di `Thumb.tsx` (ilustrasi khusus, bukan potongan adegan; Special Elite; garis tepi putih bercahaya lewat `<Rim>`).
7. **Render**: tab Actions → **Render video** → isi Id komposisi (mis. `PocongSawah`). Video dan thumbnail ada di artifact hasil run.

## Bahan yang tersedia (`src/engine/`)
- **Tokoh** (`kit.tsx`, `<Figure kind=... pose=...>`): sari, bayu, ibu, gadis, nenek, kakek, bapak, pemuda, petani, anakLaki, anakPerempuan, kuntilanak.
  Rupa sendiri: `kind={{ badan, rambut, bawah, atasan, tinggi, gemuk, bungkuk }}`. Lihat semua di komposisi `GaleriTokoh`.
- **Gerak**: `POSE.berdiri`, `gait(fase)` jalan, `runKain(fase)` lari kecil berkain, `poseAt(t, [[detik, pose], ...])` pose berkunci, `mixPose` untuk peralihan halus.
- **Properti** (`props.tsx`): jendela bertirai, jendela teralis, lampu minyak (api berkedip), ranjang bayi, dipan, lemari laci, rumah, pohon pisang, bakul, baju, bayangan daun.
- **Kamera dan latar**: `Cam` (zoom/geser), `Backdrop` (amber, dusk, night, flash), `Glow`, `key(t, ...)` animasi berkunci.
