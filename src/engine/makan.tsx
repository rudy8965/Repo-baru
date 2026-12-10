import React from 'react';
import { Glow, INK, W } from './kit';

/**
 * Aset ruang makan & rumah (dibuat untuk "Piring Keempat", bisa dipakai lagi):
 * dinding papan, meja makan, kursi makan, piring bernasi, gelas, sendok, bakul nasi, teko,
 * lemari tua berpintu, foto lama berbingkai (depan/belakang), telepon putar.
 * Semua tampak samping, (x,y) = tengah bawah kecuali disebut lain.
 */

const KAYU = '#3c2414';

/** Dinding papan kayu vertikal dengan garis sambungan dan paku. */
export const DindingPapan: React.FC<{ h: number; o?: number; lebar?: number; col?: string; x0?: number; x1?: number }> = ({ h, o = 0.35, lebar = 120, col = '#2a160a', x0 = -200, x1 = W + 200 }) => (
  <g opacity={o}>
    {Array.from({ length: Math.ceil((x1 - x0) / lebar) }, (_, i) => {
      const x = x0 + i * lebar;
      return (
        <g key={i}>
          <line x1={x} y1={0} x2={x} y2={h} stroke={col} strokeWidth={4} />
          <line x1={x + lebar * 0.45} y1={0} x2={x + lebar * 0.47} y2={h} stroke={col} strokeWidth={1} opacity={0.5} />
          {[0.18, 0.62].map((f) => <circle key={f} cx={x + 10} cy={h * f} r={3} fill={col} />)}
        </g>
      );
    })}
    <rect x={x0} y={h - 26} width={x1 - x0} height={26} fill={col} />
  </g>
);

/** Meja makan panjang tampak samping. Puncak meja di y - h. Isi meja (piring dll.) lewat children dengan koordinat layar. */
export const MejaMakan: React.FC<{ x: number; y: number; w: number; h?: number; taplak?: boolean; children?: React.ReactNode }> = ({ x, y, w, h = 270, taplak = true, children }) => (
  <g>
    {children}
    <g fill={INK}>
      <rect x={x} y={y - h} width={w} height={22} />
      <rect x={x + 20} y={y - h + 22} width={w - 40} height={36} />
      <rect x={x + 34} y={y - h + 22} width={24} height={h - 22} />
      <rect x={x + w - 58} y={y - h + 22} width={24} height={h - 22} />
      <rect x={x + 70} y={y - 70} width={w - 140} height={10} />
    </g>
    {taplak && <path d={`M ${x - 6} ${y - h} L ${x + w + 6} ${y - h} L ${x + w + 4} ${y - h + 60} Q ${x + w * 0.75} ${y - h + 74} ${x + w / 2} ${y - h + 62} Q ${x + w * 0.25} ${y - h + 74} ${x - 4} ${y - h + 60} Z`} fill="#2a1a10" />}
    {taplak && <g stroke="#4a3220" strokeWidth={2} opacity={0.7}>{Array.from({ length: Math.floor(w / 46) }, (_, i) => <line key={i} x1={x + 10 + i * 46} y1={y - h + 4} x2={x + 14 + i * 46} y2={y - h + 62} />)}</g>}
  </g>
);

/** Kursi makan kayu berpunggung bilah. dir = arah duduk (hadap). Dudukan setinggi 25 satuan × s (cocok dengan POSE.duduk). geser = goyang kecil. */
export const KursiMakan: React.FC<{ x: number; y: number; s: number; dir?: 1 | -1; miring?: number; col?: string }> = ({ x, y, s, dir = 1, miring = 0, col = INK }) => (
  <g transform={`translate(${x} ${y}) rotate(${miring}) scale(${s * dir} ${s})`} fill={col}>
    <rect x={-13} y={-26} width={27} height={3.2} />
    <rect x={-12} y={-23} width={2.6} height={23} /><rect x={11} y={-23} width={2.6} height={23} />
    <rect x={-6} y={-12} width={16} height={1.6} />
    <rect x={-14} y={-62} width={3.2} height={39} />
    <rect x={-14} y={-63} width={7} height={3} />
    {[0, 1, 2].map((i) => <rect key={i} x={-13.5} y={-58 + i * 9} width={5.5} height={1.6} />)}
  </g>
);

/** Piring tampak samping dengan gundukan nasi (nasi 0..1) dan lauk kecil. kosong = mengilap bersih. */
export const Piring: React.FC<{ x: number; y: number; s?: number; nasi?: number; lauk?: boolean; kilap?: number; col?: string }> = ({ x, y, s = 1, nasi = 0.8, lauk = true, kilap = 0, col = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {nasi > 0 && <path d={`M -34 -6 Q -30 ${-6 - 34 * nasi} 0 ${-8 - 38 * nasi} Q 30 ${-6 - 34 * nasi} 34 -6 Z`} fill="#ece2cc" />}
    {nasi > 0 && <g fill="#fff8e8" opacity={0.7}>{[-14, -4, 8, 18].map((dx, i) => <circle key={i} cx={dx} cy={-10 - 22 * nasi + (i % 2) * 6} r={2.4} />)}</g>}
    {lauk && nasi > 0 && <ellipse cx={30} cy={-10} rx={14} ry={7} fill={col} />}
    <path d="M -56 -6 L 56 -6 L 44 2 L -44 2 Z" fill={col} />
    <rect x={-20} y={2} width={40} height={4} fill={col} />
    {kilap > 0 && <path d="M -40 -6 L 30 -6" stroke="#f4e4c0" strokeWidth={2} opacity={kilap} />}
  </g>
);

/** Gelas berisi air (tembus pandang). getar = gelas bergetar (riak air). */
export const Gelas: React.FC<{ x: number; y: number; s?: number; t?: number; getar?: number }> = ({ x, y, s = 1, t = 0, getar = 0 }) => {
  const g = getar ? Math.sin(t * 70) * 1.4 * getar : 0;
  return (
    <g transform={`translate(${x + g} ${y}) scale(${s})`}>
      <path d="M -18 -70 L 18 -70 L 14 0 L -14 0 Z" fill="#e8d4a8" opacity={0.18} />
      <path d={`M -16.5 -44 Q 0 ${-44 + Math.sin(t * 40) * 3 * getar} 16.5 -44 L 14 0 L -14 0 Z`} fill="#c8a870" opacity={0.35} />
      <path d="M -18 -70 L -14 0 L 14 0 L 18 -70" fill="none" stroke={INK} strokeWidth={3} />
      <rect x={-15} y={-3} width={30} height={4} fill={INK} />
      <line x1={-10} y1={-62} x2={-8} y2={-10} stroke="#fff4dc" strokeWidth={2} opacity={0.45} />
    </g>
  );
};

/** Sendok (makan). (x,y) = ujung gagang; rot = derajat. */
export const Sendok: React.FC<{ x: number; y: number; s?: number; rot?: number; col?: string }> = ({ x, y, s = 1, rot = 0, col = INK }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill={col}>
    <path d="M 0 -2 L 46 -3 L 48 3 L 0 2 Z" />
    <ellipse cx={60} cy={0} rx={14} ry={8} />
  </g>
);

/** Bakul nasi anyaman bambu bertutup (cething). */
export const BakulNasi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 -60 L 40 -60 L 30 0 L -30 0 Z" fill={INK} />
    <g stroke={KAYU} strokeWidth={2}>{[-48, -36, -24, -12].map((yy) => <line key={yy} x1={-38} y1={yy} x2={38} y2={yy} />)}</g>
    <path d="M -46 -60 Q 0 -96 46 -60 Z" fill={INK} />
    <rect x={-6} y={-90} width={12} height={10} rx={3} fill={INK} />
  </g>
);

/** Teko tanah liat. */
export const Teko: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={INK}>
    <path d="M -30 0 Q -42 -40 -22 -62 L 22 -62 Q 42 -40 30 0 Z" />
    <path d="M 28 -40 Q 56 -46 62 -70 L 54 -70 Q 48 -54 26 -52 Z" />
    <path d="M -28 -50 Q -54 -44 -46 -20 L -38 -22 Q -42 -38 -26 -40 Z" />
    <rect x={-18} y={-72} width={36} height={10} rx={4} /><circle cx={0} cy={-76} r={6} />
  </g>
);

/** Lemari tua berpintu dua (pintu kanan bisa dibuka 0..1), mahkota ukir, laci bawah. */
export const LemariTua: React.FC<{ x: number; y: number; s?: number; buka?: number; dalam?: React.ReactNode; col?: string; garis?: string }> = ({ x, y, s = 1, buka = 0, dalam, col = INK, garis = '#4a2e1a' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -20 -660 Q 0 -700 60 -690 Q 160 -730 260 -690 Q 320 -700 340 -660 L 340 -640 L -20 -640 Z" fill={col} />
    <rect x={0} y={-640} width={320} height={620} fill={col} />
    <rect x={-6} y={-20} width={24} height={20} fill={col} /><rect x={302} y={-20} width={24} height={20} fill={col} />
    {/* isi lemari terlihat saat pintu kanan terbuka */}
    <g opacity={buka > 0.02 ? 1 : 0}>
      <rect x={165} y={-610} width={135} height={430} fill="#1e110a" />
      <g fill={col}><rect x={165} y={-470} width={135} height={8} /><rect x={165} y={-330} width={135} height={8} /></g>
      {dalam}
    </g>
    <g fill="none" stroke={garis} strokeWidth={3}>
      <rect x={20} y={-610} width={135} height={430} />
      <rect x={20} y={-160} width={280} height={60} /><rect x={20} y={-90} width={280} height={56} />
    </g>
    <circle cx={160} cy={-130} r={5} fill={garis} /><circle cx={160} cy={-62} r={5} fill={garis} />
    <circle cx={147} cy={-400} r={5} fill={garis} />
    {/* pintu kanan berengsel di kanan, berayun keluar (menyempit) */}
    <g transform={`translate(300 0) scale(${1 - buka * 1.55} 1) translate(-300 0)`}>
      <rect x={165} y={-610} width={135} height={430} fill={col} stroke={garis} strokeWidth={3} />
      <rect x={185} y={-580} width={95} height={370} fill="none" stroke={garis} strokeWidth={2} />
      <circle cx={175} cy={-400} r={5} fill={garis} />
    </g>
  </g>
);

/**
 * Foto lama berbingkai. (x,y) = tengah, w×h ukuran. Sisi depan: isi (koordinat foto 0..w, 0..h) dalam nada sepia pudar.
 * balik = 0..1 (memutar foto; ≥0.5 tampak belakang dengan tulisan tangan). getar = foto bergetar di tangan.
 */
export const FotoLama: React.FC<{ id: string; x: number; y: number; w?: number; h?: number; rot?: number; balik?: number; isi?: React.ReactNode; tulisan?: string[]; t?: number; getar?: number; tampak?: number }> = ({
  id, x, y, w = 300, h = 220, rot = 0, balik = 0, isi, tulisan = [], t = 0, getar = 0, tampak = 1,
}) => {
  const sx = Math.cos(balik * Math.PI);
  const belakang = balik >= 0.5;
  const g = getar ? Math.sin(t * 38) * 2 * getar : 0;
  return (
    <g transform={`translate(${x + g} ${y + g * 0.5}) rotate(${rot}) scale(${Math.max(0.02, Math.abs(sx))} 1)`} opacity={tampak}>
      <defs>
        <clipPath id={`${id}-c`}><rect x={-w / 2} y={-h / 2} width={w} height={h} /></clipPath>
        <filter id={`${id}-sp`}><feColorMatrix type="matrix" values="0.42 0.5 0.12 0 0.05  0.34 0.44 0.1 0 0.03  0.24 0.32 0.08 0 0.01  0 0 0 1 0" /></filter>
        <radialGradient id={`${id}-v`} cx="0.5" cy="0.5" r="0.7"><stop offset="0.5" stopColor="#2a160a" stopOpacity="0" /><stop offset="1" stopColor="#2a160a" stopOpacity="0.7" /></radialGradient>
      </defs>
      <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} fill={INK} />
      <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} fill="none" stroke="#5a3a20" strokeWidth={3} />
      {!belakang ? (
        <g clipPath={`url(#${id}-c)`}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#c9a874" />
          <g filter={`url(#${id}-sp)`} transform={`translate(${-w / 2} ${-h / 2})`}>{isi}</g>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}-v)`} />
          <path d={`M ${-w / 2 + 20} ${-h / 2} L ${-w / 2 + 60} ${h / 2}`} stroke="#f4e4c0" strokeWidth={1.5} opacity={0.25} />
        </g>
      ) : (
        <g>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#d6c29a" />
          <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}-v)`} opacity={0.6} />
          {tulisan.map((b, i) => <text key={i} x={0} y={-h * 0.08 + i * h * 0.2} textAnchor="middle" fontFamily="Crimson" fontStyle="italic" fontSize={h * 0.13} fill="#3a2414" transform={`rotate(-3)`}>{b}</text>)}
        </g>
      )}
    </g>
  );
};

/** Telepon putar di meja kecil. angkat = gagang diangkat (0 di tempat, 1 di tangan — gagang tidak digambar). */
export const TeleponPutar: React.FC<{ x: number; y: number; s?: number; angkat?: number; putar?: number; meja?: boolean; tangan?: [number, number] }> = ({ x, y, s = 1, angkat = 0, putar = 0, meja = true, tangan }) => (
  <g>
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={INK}>
      {meja && <g><rect x={-90} y={0} width={180} height={14} /><rect x={-76} y={14} width={12} height={230} /><rect x={64} y={14} width={12} height={230} /><rect x={-70} y={120} width={140} height={8} /></g>}
      <path d="M -60 0 L -46 -56 L 46 -56 L 60 0 Z" />
      <circle cx={0} cy={-30} r={26} fill="#3a2414" />
      <g transform={`rotate(${putar * 300} 0 -30)`}>{Array.from({ length: 10 }, (_, i) => <circle key={i} cx={Math.cos((i / 10) * Math.PI * 1.6 + 0.5) * 17} cy={-30 + Math.sin((i / 10) * Math.PI * 1.6 + 0.5) * 17} r={4} fill={INK} />)}</g>
      {angkat < 0.5 && <path d="M -64 -60 Q -66 -84 -48 -84 L 48 -84 Q 66 -84 64 -60 L 50 -62 Q 46 -72 36 -70 L -36 -70 Q -46 -72 -50 -62 Z" />}
      <path d="M -46 -10 L -58 -8" stroke={INK} strokeWidth={3} />
    </g>
    {/* kabel spiral ke gagang di tangan */}
    {angkat >= 0.5 && tangan && (() => {
      const ax = x - 58 * s, ay = y - 8 * s, [bx, by] = tangan;
      const n = 18;
      const d = Array.from({ length: n + 1 }, (_, i) => {
        const u = i / n, px = ax + (bx - ax) * u, py = ay + (by - ay) * u + Math.sin(u * Math.PI) * 60 * s;
        return `${i ? 'L' : 'M'} ${px + Math.sin(i * 2.2) * 6 * s} ${py + Math.cos(i * 2.2) * 6 * s}`;
      }).join(' ');
      return <path d={d} stroke={INK} strokeWidth={2.4 * s} fill="none" />;
    })()}
  </g>
);

/** Gagang telepon (dipegang di tangan lewat Figure hold). */
export const GagangTelepon: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} fill={INK}>
    <path d="M -2 -14 L 2 14 Q 3 20 -2 22 L -6 20 Q -8 16 -6 12 L -6 -12 Q -8 -16 -6 -20 L -2 -22 Q 3 -20 -2 -14 Z" />
  </g>
);

/** Sinar pagi miring dari jendela (pita cahaya berdebu). */
export const SinarPagi: React.FC<{ id: string; x: number; y: number; w: number; h: number; panjang?: number; o?: number; t?: number }> = ({ id, x, y, w, h, panjang = 900, o = 0.35, t = 0 }) => (
  <g>
    <defs><linearGradient id={`${id}-sp`} x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stopColor="#f6e2b8" stopOpacity={o} /><stop offset="1" stopColor="#f6e2b8" stopOpacity={0} /></linearGradient></defs>
    <path d={`M ${x} ${y} L ${x + w} ${y} L ${x + w - panjang * 0.5} ${y + h + panjang} L ${x - panjang * 0.5} ${y + h + panjang} Z`} fill={`url(#${id}-sp)`} />
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={x + ((i * 53 + t * 8) % w) - (i % 5) * 40} cy={y + 100 + ((i * 97 + t * 14) % 600)} r={1.6} fill="#fff2d0" opacity={0.5} />)}
  </g>
);

/** Lampu gantung yang bisa berayun (ayun = derajat) — dipakai di atas meja makan. */
export const LampuAyun: React.FC<{ id: string; x: number; y: number; s?: number; t: number; ayun?: number; nyala?: number; tali?: number }> = ({ id, x, y, s = 1, t, ayun = 0, nyala = 1, tali = 400 }) => {
  const n = Math.sin(t * 23) * 0.5 + Math.sin(t * 37 + 1) * 0.3;
  const a = ayun * Math.sin(t * 2.4);
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <line x1={0} y1={-tali} x2={0} y2={0} stroke={INK} strokeWidth={4} />
      {nyala > 0 && <Glow id={`${id}-g`} x={0} y={50} r={420} o={0.42 * nyala * (1 + n * 0.04)} />}
      {nyala > 0 && <Glow id={`${id}-g2`} x={0} y={46} r={70} o={0.6 * nyala} c="#ffe6b0" />}
      <path d="M -70 40 L -16 0 L 16 0 L 70 40 Z" fill={INK} />
      <path d="M -6 40 Q -12 58 0 66 Q 12 58 6 40 Z" fill="#f3d7a0" opacity={0.35 * nyala + 0.1} />
      {nyala > 0 && <ellipse cx={n * 0.6} cy={52} rx={3.4} ry={8 + n * 1.6} fill="#ffd27a" opacity={nyala} />}
    </g>
  );
};

/** Tongkat kayu bergagang lengkung, disandarkan miring. (x,y) = ujung bawah. */
export const Tongkat: React.FC<{ x: number; y: number; s?: number; miring?: number; col?: string }> = ({ x, y, s = 1, miring = -12, col = INK }) => (
  <g transform={`translate(${x} ${y}) rotate(${miring}) scale(${s})`} fill="none" stroke={col} strokeLinecap="round">
    <path d="M 0 0 L 0 -230 Q 0 -262 26 -262 Q 46 -262 46 -244" strokeWidth={9} />
    <rect x={-6} y={-6} width={12} height={8} fill={col} stroke="none" />
  </g>
);
