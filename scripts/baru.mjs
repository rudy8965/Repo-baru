#!/usr/bin/env node
/**
 * Membuat kerangka video baru.
 *
 *   npm run baru -- <slug> "<Judul Kecil>" [path/voice-over.(mp3|wav|m4a)] [path/narasi.txt]
 *
 * Contoh:
 *   npm run baru -- pocong-sawah "POCONG DI SAWAH" ~/vo.mp3 ~/narasi.txt
 *
 * Hasil:
 *   public/<slug>/narasi.m4a           suara (diubah ke m4a)
 *   src/videos/<slug>/narasi.txt       naskah, satu subtitle per baris (NAMA: teks untuk dialog)
 *   src/videos/<slug>/subs.json        waktu subtitle (dari scripts/waktu.py)
 *   src/videos/<slug>/storyboard.md    tabel storyboard per kalimat (diisi sebelum menggambar)
 *   src/videos/<slug>/shots.tsx        satu adegan awal per kalimat (diganti sesuai storyboard)
 *   src/videos/<slug>/Thumb.tsx        thumbnail awal
 *   src/videos/<slug>/index.ts         data cerita
 *   dan didaftarkan di src/videos/index.ts
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [slug, judul, audio, naskah] = process.argv.slice(2);
if (!slug || !judul || !/^[a-z0-9-]+$/.test(slug)) {
  console.error('Pakai: npm run baru -- <slug-huruf-kecil> "<JUDUL>" [audio] [narasi.txt]');
  process.exit(1);
}
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const dir = path.join(root, 'src/videos', slug);
const pub = path.join(root, 'public', slug);
if (fs.existsSync(dir)) { console.error(`Folder ${dir} sudah ada.`); process.exit(1); }
fs.mkdirSync(dir, { recursive: true });
fs.mkdirSync(pub, { recursive: true });

const id = slug.split('-').map((s) => s[0].toUpperCase() + s.slice(1)).join('').replace(/^(\d)/, 'V$1');
const varName = id[0].toLowerCase() + id.slice(1);

let durasi = 60;
if (audio) {
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', audio, '-vn', '-ac', '2', '-c:a', 'aac', '-b:a', '192k', path.join(pub, 'narasi.m4a')]);
  durasi = parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path.join(pub, 'narasi.m4a')]).toString());
  durasi = Math.round((durasi + 0.05) * 100) / 100;
}
fs.writeFileSync(path.join(dir, 'narasi.txt'), naskah ? fs.readFileSync(naskah, 'utf8') : '');

let subs = [];
if (audio && naskah) {
  execFileSync('python3', [path.join(root, 'scripts/waktu.py'), path.join(pub, 'narasi.m4a'), path.join(dir, 'narasi.txt'), path.join(dir, 'subs.json')], { stdio: 'inherit' });
  subs = JSON.parse(fs.readFileSync(path.join(dir, 'subs.json'), 'utf8'));
} else {
  fs.writeFileSync(path.join(dir, 'subs.json'), '[]\n');
}

// storyboard per kalimat
const sb = [`# ${judul} — storyboard`, '', 'Isi kolom sebelum menggambar. Daftar periksa tiap shot: satu sumber cahaya hangat yang terlihat, satu objek utama yang detail,', 'tokoh di dunia berlapis (latar, tengah, depan), framing berbeda dari shot sebelumnya, adegan sesuai kalimat.', '',
  'Kolom Angin: diam (dalam ruangan), tenang (narasi santai, bawaan), sedang, mencekam (suasana tegang), kencang (narasi menyebut angin kencang).', '',
  '| # | Waktu | Narasi | Yang terlihat | Kamera / gerak | Angin |', '|---|---|---|---|---|---|',
  ...subs.map((s, i) => `| ${i + 1} | ${s[0].toFixed(1)}–${s[1].toFixed(1)} | ${s[3] ? s[3] + ': ' : ''}${s[2].replace(/\|/g, ' ')} |  |  | tenang |`)];
fs.writeFileSync(path.join(dir, 'storyboard.md'), sb.join('\n') + '\n');

// adegan awal: satu per kalimat, batasnya di tengah jeda antarkalimat
const bounds = subs.length ? [0, ...subs.slice(1).map((s, i) => Math.round(((subs[i][1] + s[0]) / 2) * 100) / 100), durasi] : [0, durasi];
const shotRows = bounds.slice(0, -1).map((a, i) => `  [${a}, ${bounds[i + 1]}, Awal], // ${subs[i] ? subs[i][2].replace(/\|/g, ' ') : 'adegan'}`);
fs.writeFileSync(path.join(dir, 'shots.tsx'), `import React from 'react';
import { Backdrop, Cam, Figure, POSE, gait, key } from '../../engine/kit';
import { LampShelf } from '../../engine/props';
import { Angin } from '../../engine/angin';
import type { Shot, ShotFn } from '../../engine/Cerita';

// Adegan awal (sementara). Ganti tiap baris SHOTS dengan adegan sesuai storyboard.md.
// Bungkus tiap adegan dengan <Angin suasana=...> sesuai kolom Angin di storyboard
// (diam = dalam ruangan, tenang = narasi santai, sedang, mencekam, kencang = narasi menyebut angin kencang).
const Awal: ShotFn = ({ t, id }) => (
  <Angin suasana="tenang">
    <Backdrop id={id} lx={540} ly={560} r={950} floor={1200} />
    <Cam z={key(t, [[0, 1], [6, 1.05]])} cx={540} cy={900}>
      <LampShelf id={\`\${id}-lp\`} x={540} y={600} t={t} />
      <Figure kind="sari" x={300 + t * 40} y={1200} s={5.4} pose={gait(t * 5)} />
    </Cam>
  </Angin>
);
void POSE;

export const SHOTS: Shot[] = [
${shotRows.join('\n')}
];
`);

const [judulUtama, judulSub] = judul.split(' · ');
const kata = judulUtama.split(' ');
const baris = kata.length > 2 ? [kata.slice(0, Math.ceil(kata.length / 2)).join(' '), kata.slice(Math.ceil(kata.length / 2)).join(' ')] : [judulUtama];
fs.writeFileSync(path.join(dir, 'Thumb.tsx'), `import React from 'react';
import { Figure, INK } from '../../engine/kit';
import { LampShelf } from '../../engine/props';
import { Rim, ThumbKelir, TW, TH } from '../../engine/thumb';

// Thumbnail: ilustrasi khusus (bukan potongan adegan). Ganti isinya sesuai cerita.
export const Thumb${id}: React.FC = () => (
  <ThumbKelir baris={${JSON.stringify(baris)}}${judulSub ? ` sub=${JSON.stringify(judulSub)}` : ''}>
    <defs>
      <radialGradient id="tw" cx={820} cy={300} r={760} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#e9bb70" /><stop offset="0.3" stopColor="#b97a34" /><stop offset="0.65" stopColor="#5e3414" /><stop offset="1" stopColor="#120804" />
      </radialGradient>
    </defs>
    <rect width={TW} height={TH} fill="url(#tw)" />
    <rect x={0} y={590} width={TW} height={130} fill={INK} />
    <LampShelf id="tl" x={1000} y={300} s={0.8} t={0.4} />
    <Rim id="trim"><Figure kind="sari" x={760} y={596} s={4.6} pose={{ lean: 4, head: -10, aF: [20, 12], aB: [-6, 12], lF: [5, 3], lB: [-5, 3] }} /></Rim>
  </ThumbKelir>
);
`);

fs.writeFileSync(path.join(dir, 'index.ts'), `import type { Cerita, Sub } from '../../engine/Cerita';
import { SHOTS } from './shots';
import subs from './subs.json';
import { Thumb${id} } from './Thumb';

export const ${varName}: Cerita = {
  id: '${id}',
  judul: ${JSON.stringify(judul)},
  durasi: ${durasi},
  audio: '${slug}/narasi.m4a',
  shots: SHOTS,
  subs: subs as Sub[],
  Thumb: Thumb${id},
};
`);

const reg = path.join(root, 'src/videos/index.ts');
let r = fs.readFileSync(reg, 'utf8');
r = r.replace('// <impor-baru>', `import { ${varName} } from './${slug}';\n// <impor-baru>`).replace('  // <daftar-baru>', `  ${varName},\n  // <daftar-baru>`);
fs.writeFileSync(reg, r);

console.log(`\nVideo baru siap: komposisi "${id}" dan "Thumb${id}" (durasi ${durasi} s, ${subs.length} subtitle).`);
console.log(`Langkah berikutnya: isi src/videos/${slug}/storyboard.md, lalu ganti adegan di shots.tsx.`);
