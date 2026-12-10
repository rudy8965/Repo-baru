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
- **Gerak**: `POSE.` berdiri, duduk (pakai `<Kursi>`), bersila, jongkok, terduduk, kaget, menunjuk, membawa, mengintip, meraih, tunduk, takut;
  `gait(fase)` jalan, `runKain(fase)` lari kecil berkain, `poseAt(t, [[detik, pose], ...])` pose berkunci, `mixPose` peralihan halus,
  `<Figure rot={-90}>` rebah. Lihat komposisi `GaleriGerak`.
- **Bayangan**: bungkus tokoh dengan `<Bayangan id lampu={{x,y}} lantai={y} di={xTokoh} dinding={1.4}>` — bayangan lantai condong menjauhi lampu,
  bayangan dinding membesar dari titik lampu. `Backdrop lantaiTerang={1}` membuat lantai dekat lampu terang agar bayangan terlihat. Contoh: `UjiBayangan`.
- **Properti** (`props.tsx`): jendela bertirai, jendela teralis, lampu minyak gantung dan teplok (api berkedip), pintu (bisa dibuka, cahaya tumpah), kursi, meja,
  ranjang bayi, dipan, lemari laci, rumah, pohon pisang, bakul, baju, bayangan daun.
- **Latar luar** (`luar.tsx`): langit (senja/malam/subuh, bulan, bintang), gunung, barisan pohon, beringin, kelapa, bambu, rumah jauh, tiang listrik + kabel,
  pagar bambu, pohon pisang (`PohonPisang`: daun sobek bergoyang, daun kering, tandan + jantung) dan `RumpunPisang`, rumpun bambu (`RumpunBambu`: batang beruas melengkung seperti air mancur, ranting berdaun menggantung, rebung, batang condong), nisan, kamboja, sumur, langgar, gubuk, sawah, jalan tanah, semak/ilalang depan, kabut.
  Angin: pohon, daun, akar gantung, ilalang, rambut dan kain tokoh melentur kena angin. Pilih per adegan dari isi narasi:
  `<Angin suasana="diam|tenang|sedang|mencekam|kencang">` — narasi santai = tenang (daun pelan, tanpa hembusan);
  sedang/mencekam/kencang hanya kalau narasi menyebut angin kencang atau suasananya tegang; dalam ruangan = diam.
  Tanpa `<Angin>` pohon bergoyang tenang dan rambut/kain diam. Contoh perbandingan: `UjiAngin`.
  Paralaks: `<Lapis k={0..1+} pan={geser}>`. Latar siap pakai: `LatarDesa`, `LatarHutan`, `LatarMakam`, `LatarSawah` (+ `LatarDepan` sesudah tokoh).
- **Aturan**: kalau narasi butuh aset yang belum ada, buat aset baru di `src/engine/` (bukan di folder video) supaya bisa dipakai lagi.
- **Kamera dan latar**: `Cam` (zoom/geser), `Backdrop` (amber, dusk, night, flash), `Glow`, `key(t, ...)` animasi berkunci.

## Aset dari video referensi (`rumah.tsx`)
Dibuat mengikuti Penjaga Lilin, Kurang Selembar, Tawa Dari Jauh. Pembanding asli vs Repo-baru: komposisi `Replika*`.
- **Dinding**: `<Dinding pola="anyaman|anyamanHalus|kotak" terang>` — gedek besar 3 garis (kamar amber), gedek kecil 4 garis (dinding kelabu/biru, `terang`), anyaman kotak serong.
- **Cahaya bulan biru**: `Backdrop tone="bulan"`; `JendelaMalam`, `PintuMalam` (daun pintu bilah papan, gunung & kabut biru di luar, sosok di ambang lewat children), `PemandanganMalam`.
- **Benda**: `Lilin` (lilin tinggi di baskom, `padam` → asap, `miring`/`goyang` api), `JamDinding`, `KalengBiskuit` (kaleng kotak berlabel oval berisi uang), `KalengBulat`, `Kelereng`, `Baskom` (riak, `yuyu`), `Yuyu`, `MesinJahit`, `GelasSusu`, `Permen`, `LemariPakaian`, `LampuGantung`, `RakRadio`, `LampuDinding` (semprong), `Cermin`, `RumahLimasan`, `RumahPotong` (rangka atap tampak potong).
- **Tokoh/makhluk**: preset `lastri` (selendang putih), `berselubung` (kain hitam), `tuyul`; `Celeng` (babi hutan berbulu kasar), `TanganHantu`.
- **Efek**: `SinarCahaya` (berkas sinar + debu), `KabutLantai`, `LabelWaktu` ("JAM 02.00"), `Kabur` (benda depan kabur).

## Aset jalan hutan & truk (`truk.tsx`)
Dibuat untuk Penumpang Hujan: `Truk` (samping: sorot lampu, bak kayu, pintu, asap, lampu rem, isi jendela), `TrukBelakang`, `KabinPotong` (kabin tampak potong: bohlam, setir, wiper), `KacaDepan` (pandangan sopir), `Spion`, `PedalRem`, `SetirDekat`, `Hujan`, `kilat`/`Kilat`, `Percikan`, `Genangan`, `JalanHutan`, `TeksKetuk`, `KilasBalik` (sepia).
Tokoh: preset `jatmiko`; `<Figure wajah="#e4e6e2" senyum={0..1}>` = wajah putih samar (hantu); `kepalaDi(...)` = posisi kepala untuk close-up.

## Hutan detail (`hutan.tsx`)
`GarisHutan` (cakrawala hutan bergerigi + pohon menjulang, untuk lapisan jauh), `PohonHutan` (batang berakar papan, cabang, tajuk gumpal daun bertepi daun kecil, sulur; `polos` = batang + sulur saja untuk latar paling depan), `BarisHutan` (barisan pohon + semak), `Pakis`. Semua ikut `<Angin>`. `JalanHutan` di `truk.tsx` sudah memakainya.

## Ruang makan & efek suara (Piring Keempat)
- `makan.tsx`: `DindingPapan`, `MejaMakan`, `KursiMakan`, `Piring` (nasi/kosong), `Gelas` (bergetar), `Sendok`, `BakulNasi`, `Teko`, `LemariTua` (pintu dibuka), `FotoLama` (sepia, bisa dibalik + tulisan), `TeleponPutar`, `GagangTelepon`, `SinarPagi`, `LampuAyun`, `Tongkat`.
- Tokoh: preset `kakekWiryo` (peci, koko, sarung kotak, kumis-jenggot, kacamata); `Arwah` (`arwah.tsx`) = tokoh samar berpendar.
- **Efek suara**: `scripts/sfx_lib.py` (bunyi sintetis: denting piring/sendok, sendok jatuh, ketukan kayu, gelas bergetar, derit, kursi digeser, langkah, kertas, telepon putar, jangkrik, jam, burung, dengung, hentakan, kotak musik, lonceng). Tiap video punya `sfx.py` berisi daftar bunyi + waktunya (dihitung dari awal adegan), jalankan `python3 src/videos/<slug>/sfx.py` → `public/<slug>/sfx.m4a`, lalu isi `sfx:` di `index.ts`.
