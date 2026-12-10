# Kelir Studio (Repo-baru)

Mesin video horor siluet kelir dengan Remotion: vertikal 1080x1920, 60 fps, subtitle 2 baris, thumbnail 1280x720.
Satu folder per video di `src/videos/`. Panduan lengkap: [docs/CARA-PAKAI.md](docs/CARA-PAKAI.md).

## Video
| Id | Judul |
|---|---|
| `Tawa3` | Tawa Dari Jauh · Bagian 3 |

## Perintah
```
npm install
npm run baru -- <slug> "<JUDUL>" <voice-over> <narasi.txt>   # kerangka video baru
npm run studio                                               # pratinjau interaktif
npx remotion render src/index.ts <Id> out/<Id>.mp4 --crf=18   # render lokal
```
Render di GitHub: tab **Actions → Render video**, isi Id komposisi.

## Struktur
- `src/engine/` — latar, kamera, tokoh (12 preset), properti, subtitle, thumbnail, galeri tokoh.
- `src/videos/<slug>/` — narasi, storyboard, adegan, subtitle, thumbnail satu video.
- `public/<slug>/narasi.m4a` — suara.
- `scripts/` — `baru.mjs` (kerangka), `waktu.py` (waktu subtitle dari suara).
- `.github/workflows/` — `render.yml`, `waktu.yml`.
