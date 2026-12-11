import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, delayRender, continueRender } from 'remotion';
import { FPS, Grain, H, W, lin } from './kit';

/** Satu adegan: fungsi gambar yang menerima waktu lokal t (detik) dan id unik. */
export type ShotFn = React.FC<{ t: number; id: string }>;
/** [mulai, selesai, komponen] dalam detik */
export type Shot = [number, number, ShotFn];
/** [mulai, selesai, teks (pisah baris dengan |), pembicara?, redup 0..1?] */
export type Sub = [number, number, string, string?, number?];

export type Cerita = {
  id: string; // id komposisi Remotion, mis. "Tawa3"
  judul: string; // judul kecil di atas layar
  durasi: number; // detik
  audio: string; // berkas di public/, mis. "tawa3/narasi.m4a"
  sfx?: string; // efek suara (opsional), mis. "piring-keempat/sfx.m4a" — dibuat dengan scripts/sfx_lib.py
  shots: Shot[];
  subs: Sub[];
  Thumb?: React.FC; // thumbnail 1280x720 (atau 1080x1920 kalau thumbTegak)
  thumbTegak?: boolean; // thumbnail vertikal 9:16
};

let fontsReady: Promise<void> | null = null;
const loadFonts = () => {
  if (!fontsReady) {
    const list = [
      new FontFace('AlegreyaSans', `url(${staticFile('fonts/AlegreyaSans-500.woff2')})`, { weight: '500' }),
      new FontFace('Crimson', `url(${staticFile('fonts/CrimsonText-Regular.ttf')})`),
      new FontFace('SpecialElite', `url(${staticFile('fonts/special-elite.woff2')})`),
    ];
    fontsReady = Promise.all(list.map((f) => f.load())).then((fs) => { fs.forEach((f) => document.fonts.add(f)); });
  }
  return fontsReady;
};
export const Fonts: React.FC = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => { loadFonts().then(() => continueRender(h)); }, [h]);
  return null;
};

const ShotView: React.FC<{ shots: Shot[]; i: number }> = ({ shots, i }) => {
  const t = useCurrentFrame() / FPS;
  const [a, b, S] = shots[i];
  const fadeIn = i === 0 ? 1 : lin(t, 0, 0.22, 0, 1);
  const fadeOut = i === shots.length - 1 ? 1 : lin(t, b - a - 0.12, b - a, 1, 0.6);
  const id = `s${i}`;
  return (
    <AbsoluteFill style={{ background: '#050201' }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ opacity: fadeIn * fadeOut }}>
        <S t={t} id={id} />
        <Grain id={id} />
        <defs>
          <linearGradient id={`${id}-bot`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.6" stopColor="#030101" stopOpacity="0" />
            <stop offset="0.75" stopColor="#030101" stopOpacity="0.55" />
            <stop offset="1" stopColor="#020100" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill={`url(#${id}-bot)`} />
      </svg>
    </AbsoluteFill>
  );
};

/** Pecah kalimat panjang jadi maks. 2 baris seimbang (kalau belum dipecah dengan |). */
export const bagiBaris = (txt: string, maks = 40): string[] => {
  if (txt.includes('|')) return txt.split('|');
  if (txt.length <= maks) return [txt];
  const kata = txt.split(' ');
  let best = 1, skor = Infinity;
  for (let i = 1; i < kata.length; i++) {
    const a = kata.slice(0, i).join(' ').length, b = kata.slice(i).join(' ').length;
    const s = Math.max(a, b) + (/[,.]$/.test(kata[i - 1]) ? -6 : 0);
    if (s < skor) { skor = s; best = i; }
  }
  return [kata.slice(0, best).join(' '), kata.slice(best).join(' ')];
};

const Subtitle: React.FC<{ subs: Sub[] }> = ({ subs }) => {
  const t = useCurrentFrame() / FPS;
  const s = subs.find(([a, b]) => t >= a - 0.05 && t <= b + 0.2);
  if (!s) return null;
  const [a, b, txt, who, dim] = s;
  let o = Math.min(lin(t, a - 0.05, a + 0.2, 0, 1), lin(t, b - 0.05, b + 0.2, 1, 0)) * (dim ?? 1);
  let lines = bagiBaris(txt);
  if (lines.some((l) => l.length > 44)) {
    // terlalu panjang untuk 2 baris: bungkus ulang lalu tampilkan bergantian per 2 baris, waktunya sebanding panjang teks
    const kata = txt.replace(/\|/g, ' ').split(/\s+/);
    const baris: string[] = [];
    for (const k of kata) {
      if (baris.length && (baris[baris.length - 1] + ' ' + k).length <= 38) baris[baris.length - 1] += ' ' + k;
      else baris.push(k);
    }
    const hal: string[][] = [];
    for (let i = 0; i < baris.length; i += 2) hal.push(baris.slice(i, i + 2));
    const pj = hal.map((h) => h.join(' ').length), tot = pj.reduce((x, y) => x + y, 0);
    let acc = a, idx = 0;
    for (let i = 0; i < hal.length; i++) {
      const akhir = acc + ((b - a) * pj[i]) / tot;
      if (t < akhir || i === hal.length - 1) { idx = i; break; }
      acc = akhir;
    }
    if (idx > 0) o = Math.min(lin(t, acc - 0.02, acc + 0.15, 0, 1), lin(t, b - 0.05, b + 0.2, 1, 0)) * (dim ?? 1);
    lines = hal[idx];
  }
  const lh = 63;
  const last = 1458;
  return (
    <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
      <g opacity={o} style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.8))' }}>
        {who && <text x={540} y={last - lh * lines.length - 4} textAnchor="middle" fontFamily="Crimson" fontSize={26} letterSpacing={6} fill="#a8916f">{who}</text>}
        {lines.map((l, i) => (
          <text key={i} x={540} y={last - lh * (lines.length - 1 - i)} textAnchor="middle" fontFamily="AlegreyaSans" fontWeight={500} fontSize={48} fill={who ? '#e9a95a' : '#f3e6c8'}>{l}</text>
        ))}
      </g>
    </svg>
  );
};

/** Video kelir vertikal dari satu Cerita: adegan, judul kecil, subtitle, suara narasi. */
export const CeritaVideo: React.FC<{ cerita: Cerita }> = ({ cerita }) => (
  <AbsoluteFill style={{ background: '#050201' }}>
    <Fonts />
    <Audio src={staticFile(cerita.audio)} />
    {cerita.sfx && <Audio src={staticFile(cerita.sfx)} />}
    {cerita.shots.map(([a, b], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <ShotView shots={cerita.shots} i={i} />
      </Sequence>
    ))}
    <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
      <text x={540} y={150} textAnchor="middle" fontFamily="Crimson" fontSize={34} letterSpacing={6.5} fill="#a68b69" opacity={0.9}>{cerita.judul}</text>
    </svg>
    <Subtitle subs={cerita.subs} />
  </AbsoluteFill>
);
