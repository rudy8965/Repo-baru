import { Asap } from './suasana';
import React from 'react';
import { INK, Glow } from './kit';

/** bayangan daun pisang (kabur), dipakai di tirai/dinding */
export const LeafShadow: React.FC<{ id: string; x: number; y: number; s: number; t: number; o?: number; blur?: number; rot?: number }> = ({ id, x, y, s, t, o = 0.4, blur = 6, rot = 0 }) => {
  const sway = Math.sin(t * 1.3) * 5 + Math.sin(t * 2.9) * 2;
  const leaf = (a: number, len: number, wd: number, k: number) => (
    <g key={k} transform={`rotate(${a + sway * (0.6 + k * 0.15)})`}>
      <path d={`M 0 0 C ${wd} ${-len * 0.3} ${wd * 0.8} ${-len * 0.75} 0 ${-len} C ${-wd * 0.7} ${-len * 0.7} ${-wd} ${-len * 0.3} 0 0 Z`} />
      {/* sobekan daun */}
      {[0.3, 0.45, 0.6, 0.75].map((f, i) => (
        <path key={i} d={`M 0 ${-len * f} L ${(i % 2 ? 1 : -1) * wd * 1.1} ${-len * f - 14}`} stroke="#000" strokeWidth={4} />
      ))}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <defs><filter id={`${id}-lf`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={blur} /></filter></defs>
      <g fill="#1d0e05" filter={`url(#${id}-lf)`}>
        <rect x={-6} y={-20} width={12} height={240} />
        {leaf(-62, 260, 46, 0)}{leaf(-28, 330, 52, 1)}{leaf(8, 300, 50, 2)}{leaf(42, 280, 46, 3)}{leaf(74, 230, 40, 4)}
      </g>
    </g>
  );
};

/** bayangan sulur/ranting tipis di dinding (kamar) */
export const StrandShadow: React.FC<{ id: string; x: number; y: number; s: number; t: number; o?: number }> = ({ id, x, y, s, t, o = 0.35 }) => {
  const sw = Math.sin(t * 1.1) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <defs><filter id={`${id}-st`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" /></filter></defs>
      <g stroke="#1d0e05" strokeWidth={7} fill="none" strokeLinecap="round" filter={`url(#${id}-st)`}>
        <path d={`M 0 0 C -60 ${-30 + sw} -140 ${-70 + sw} -210 ${-60 + sw}`} />
        <path d={`M 0 10 C -80 ${10 + sw} -170 ${0 + sw} -320 ${40 + sw}`} />
        <path d={`M 0 20 C -60 ${40 + sw} -120 ${90 + sw} -180 ${110 + sw}`} />
        <path d={`M 0 30 C -50 ${80 + sw} -150 ${130 + sw} -260 ${200 + sw}`} />
        <path d={`M 0 -10 C -40 ${-70 + sw} -90 ${-120 + sw} -180 ${-150 + sw}`} />
      </g>
    </g>
  );
};

/** Jendela bertirai dengan daun jendela (dilihat dari dalam). */
export const CurtainWindow: React.FC<{ id: string; x: number; y: number; w: number; h: number; t: number; glow?: number; children?: React.ReactNode }> = ({ id, x, y, w, h, t, glow = 1, children }) => {
  const sh = w * 0.18;
  const folds = 9;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={`${id}-cur`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9a65a" /><stop offset="0.5" stopColor="#e7bd76" /><stop offset="1" stopColor="#c58d45" />
        </linearGradient>
        <linearGradient id={`${id}-fold`} x1="0" y1="0" x2="1" y2="0">
          {Array.from({ length: folds * 2 + 1 }, (_, i) => (
            <stop key={i} offset={i / (folds * 2)} stopColor="#5a3412" stopOpacity={i % 2 ? 0.05 : 0.42} />
          ))}
        </linearGradient>
        <clipPath id={`${id}-clip`}><rect x={0} y={0} width={w} height={h} /></clipPath>
      </defs>
      {/* bayangan bingkai di dinding */}
      <rect x={-sh - 4} y={-4} width={w + sh * 2 + 18} height={h + 26} fill="#000" opacity={0.18} />
      {/* daun jendela */}
      <rect x={-sh} y={6} width={sh} height={h - 4} fill={INK} />
      <rect x={w} y={6} width={sh} height={h - 4} fill={INK} />
      {/* tirai bercahaya */}
      <g clipPath={`url(#${id}-clip)`}>
        <rect width={w} height={h} fill={`url(#${id}-cur)`} opacity={0.75 + 0.25 * glow} />
        <rect width={w} height={h} fill={`url(#${id}-fold)`} />
        {children}
        <rect width={w} height={h} fill="#000" opacity={0.35 * (1 - glow)} />
      </g>
      {/* bingkai */}
      <rect x={-6} y={-6} width={w + 12} height={h + 12} fill="none" stroke={INK} strokeWidth={14} />
      <rect x={-14} y={h + 4} width={w + 28} height={10} fill={INK} />
      {/* rel tirai */}
      <line x1={-sh - 10} y1={-28} x2={w + sh + 10} y2={-28} stroke={INK} strokeWidth={6} />
      <circle cx={-sh - 12} cy={-28} r={7} fill={INK} /><circle cx={w + sh + 12} cy={-28} r={7} fill={INK} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={(w / 11) * i - 2} y={-30} width={4} height={24} fill={INK} />)}
    </g>
  );
};

/** Jendela berteralis (kamar, dilihat dari sudut). */
export const BarWindow: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g transform={`translate(${x} ${y})`} fill={INK}>
    <rect x={10} y={20} width={w} height={h} fill="#000" opacity={0.16} />
    <rect x={-60} y={34} width={62} height={h - 40} />
    <rect x={0} y={0} width={w} height={14} />
    <rect x={0} y={h - 14} width={w} height={14} />
    <rect x={0} y={0} width={14} height={h} /><rect x={w - 14} y={0} width={14} height={h} />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={14 + ((w - 28) / 5) * (i + 0.5) - 5} y={0} width={10} height={h} />)}
    <line x1={-34} y1={-24} x2={w + 30} y2={-24} stroke={INK} strokeWidth={6} />
    <circle cx={-36} cy={-24} r={7} />
  </g>
);

/** Rak dinding dengan lampu minyak (api kecil berkedip, pendar). */
export const LampShelf: React.FC<{ id: string; x: number; y: number; s?: number; t: number; flick?: number; on?: number }> = ({ id, x, y, s = 1, t, flick = 0, on = 1 }) => {
  const n = Math.sin(t * 23) * 0.5 + Math.sin(t * 37 + 1) * 0.3 + Math.sin(t * 11) * 0.2;
  const fl = 1 + n * 0.08 + flick * n * 0.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Glow id={`${id}-lg`} x={0} y={-60} r={260} o={0.32 * on * fl} />
      <Glow id={`${id}-lg2`} x={0} y={-48} r={60} o={0.5 * on * fl} c="#ffe6b0" />
      <g fill={INK}>
        <rect x={-104} y={-6} width={208} height={12} />
        <rect x={-88} y={4} width={8} height={40} /><rect x={80} y={4} width={8} height={40} />
        <path d="M -28 -6 C -28 -30 -18 -38 0 -38 C 18 -38 28 -30 28 -6 Z" />
        <rect x={-4} y={-56} width={8} height={20} />
      </g>
      {/* api */}
      <ellipse cx={n * 0.8} cy={-64} rx={3.4 * on} ry={(8 + n * 2.4) * on} fill="#ffd27a" opacity={0.9 * on} />
      <ellipse cx={n * 0.5} cy={-61} rx={1.6 * on} ry={4 * on} fill="#fff4d6" opacity={on} />
    </g>
  );
};

/** Ranjang bayi berjeruji (sisi samping). */
export const Crib: React.FC<{ x: number; y: number; w: number; h: number; bars?: number; children?: React.ReactNode; front?: boolean }> = ({ x, y, w, h, bars = 8, children }) => (
  <g transform={`translate(${x} ${y})`}>
    {children}
    <g fill={INK}>
      <rect x={-6} y={-h - 10} width={14} height={h + 10} /><circle cx={1} cy={-h - 14} r={11} />
      <rect x={w - 8} y={-h - 10} width={14} height={h + 10} /><circle cx={w - 1} cy={-h - 14} r={11} />
      <rect x={0} y={-h} width={w} height={9} />
      <rect x={0} y={-h * 0.38} width={w} height={14} />
      {Array.from({ length: bars }, (_, i) => <rect key={i} x={((w - 8) / (bars + 1)) * (i + 1)} y={-h} width={6} height={h * 0.62} />)}
    </g>
  </g>
);

/** Dipan dengan bantal. */
export const Bed: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g transform={`translate(${x} ${y})`} fill={INK}>
    <rect x={0} y={-330} width={34} height={330} /><circle cx={17} cy={-334} r={16} />
    <rect x={0} y={-176} width={w} height={42} />
    <rect x={w - 30} y={-140} width={24} height={140} />
    <ellipse cx={110} cy={-196} rx={62} ry={22} />
  </g>
);

/** Lemari laci. open = [laci1..laci4] 0..1 */
export const Lemari: React.FC<{ x: number; y: number; w: number; h: number; open?: number[]; side?: 1 | -1 }> = ({ x, y, w, h, open = [], side = 1 }) => {
  const n = 4, dh = (h - 30) / n;
  return (
    <g transform={`translate(${x} ${y})`} fill={INK}>
      <rect x={0} y={-h} width={w} height={h - 12} />
      <rect x={6} y={-12} width={12} height={12} /><rect x={w - 18} y={-12} width={12} height={12} />
      <rect x={-6} y={-h - 8} width={w + 12} height={10} />
      {/* kotak kecil di atas */}
      <path d={`M ${w * 0.08} ${-h - 8} L ${w * 0.08} ${-h - 46} Q ${w * 0.4} ${-h - 64} ${w * 0.72} ${-h - 46} L ${w * 0.72} ${-h - 8} Z`} />
      {Array.from({ length: n }, (_, i) => {
        const o = (open[i] ?? 0) * w * 0.55 * side;
        const yy = -h + 18 + i * dh;
        return (
          <g key={i} transform={`translate(${o} 0)`}>
            <rect x={-2} y={yy} width={w + 4} height={dh - 6} stroke="#3a1f0e" strokeWidth={2} />
            <circle cx={side > 0 ? w + 10 : -10} cy={yy + dh / 2 - 3} r={6} />
            {(open[i] ?? 0) > 0.05 && <path d={`M ${side > 0 ? w - o + 4 : 0} ${yy + 6} L ${side > 0 ? w : -o} ${yy + 6}`} stroke="#3a1f0e" strokeWidth={2} />}
          </g>
        );
      })}
    </g>
  );
};

/** Rumah dari luar, pintu ganda, baju terlipat bercahaya di ambang. */
export const House: React.FC<{ id: string; x: number; y: number; s?: number; baju?: number }> = ({ id, x, y, s = 1, baju = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g fill="#1a0d06">
      <path d="M -140 -650 L 50 -960 L 900 -960 L 900 -650 Z" />
      <rect x={0} y={-660} width={900} height={660} />
      <rect x={-24} y={-56} width={940} height={56} />
    </g>
    <g fill="#c9803a" opacity={0.85}>
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={150 + i * 48} cy={-620} rx={13} ry={8} />)}
    </g>
    <g fill="none" stroke="#b06a2a" strokeWidth={3} opacity={0.8}>
      <rect x={100} y={-585} width={260} height={526} />
      <line x1={230} y1={-585} x2={230} y2={-59} />
    </g>
    <g opacity={baju}>
      <Glow id={`${id}-bj`} x={204} y={-66} r={70} o={0.5} c="#fff1d0" />
      <rect x={172} y={-80} width={64} height={22} rx={3} fill="#efe6d2" />
      <path d="M 176 -76 L 232 -76" stroke="#bdb19a" strokeWidth={2} />
    </g>
  </g>
);

/** Rumpun pisang siluet. */
export const Pisang: React.FC<{ x: number; y: number; s: number; t: number; col?: string; blur?: string }> = ({ x, y, s, t, col = '#2a1508', blur }) => {
  const sw = Math.sin(t * 1.2 + x) * 4;
  const leaf = (a: number, len: number, k: number) => (
    <path key={k} transform={`rotate(${a + sw})`} d={`M 0 0 C 26 ${-len * 0.3} 30 ${-len * 0.7} 6 ${-len} C -2 ${-len * 0.85} -10 ${-len * 0.5} 0 0 Z`} />
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={col} filter={blur}>
      <path d="M -10 0 L -7 -230 L 7 -230 L 10 0 Z" />
      <g transform="translate(0 -230)">{[-78, -50, -22, 8, 36, 64, 88].map((a, i) => leaf(a, 170 + (i % 3) * 30, i))}</g>
    </g>
  );
};

/** Bakul cucian */
export const Bakul: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-34} rx={66} ry={18} fill="#e9dfc9" />
    <path d="M -70 -34 L -56 0 L 56 0 L 70 -34 Z" fill="#2a170b" />
    <path d="M -62 -20 L 62 -20 M -58 -10 L 58 -10" stroke="#4a2c14" strokeWidth={3} />
  </g>
);

/** Baju kecil putih (dijemur / dipegang) */
export const Baju: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -14 0 L -26 8 L -20 18 L -12 13 L -12 38 L 12 38 L 12 13 L 20 18 L 26 8 L 14 0 L 6 0 Q 0 6 -6 0 Z" fill="#f2ead8" />
  </g>
);

/** Pintu berengsel kiri. buka 0..1 (0 tertutup). Cahaya dari dalam keluar ke lantai saat terbuka. */
export const Pintu: React.FC<{ id: string; x: number; y: number; w?: number; h?: number; buka?: number; cahaya?: number; dalam?: string }> = ({ id, x, y, w = 200, h = 420, buka = 0, cahaya = 1, dalam = '#ffcf85' }) => {
  const a = buka * 80;
  const lebar = w * Math.cos((a * Math.PI) / 180);
  const sp = buka * cahaya;
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <linearGradient id={`${id}-sp`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={dalam} stopOpacity={0.55 * sp} /><stop offset="1" stopColor={dalam} stopOpacity={0} /></linearGradient>
      </defs>
      {/* lubang pintu: gelap, terang kalau ada cahaya di dalam */}
      <rect x={0} y={-h} width={w} height={h} fill="#0b0503" />
      <rect x={0} y={-h} width={w} height={h} fill={dalam} opacity={0.75 * sp} />
      {/* cahaya tumpah ke lantai */}
      {sp > 0 && <path d={`M 0 0 L ${w} 0 L ${w * 1.9} ${h * 0.45} L ${-w * 0.6} ${h * 0.45} Z`} fill={`url(#${id}-sp)`} />}
      {/* daun pintu */}
      <path d={`M 0 ${-h} L ${lebar} ${-h + a * 0.25} L ${lebar} ${-a * 0.18} L 0 0 Z`} fill={INK} />
      {lebar > 30 && <circle cx={lebar - 22} cy={-h * 0.48} r={6} fill="#3a2010" />}
      {/* kusen */}
      <rect x={-18} y={-h - 18} width={w + 36} height={18} fill={INK} />
      <rect x={-18} y={-h} width={18} height={h} fill={INK} /><rect x={w} y={-h} width={18} height={h} fill={INK} />
    </g>
  );
};

/** Kursi kayu (sisi samping), dudukan setinggi ±25 satuan tokoh kali s (s = skala tokoh). */
export const Kursi: React.FC<{ x: number; y: number; s: number; dir?: 1 | -1 }> = ({ x, y, s, dir = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`} fill={INK}>
    <rect x={-12} y={-25.5} width={26} height={3} /><rect x={-11} y={-25} width={2.6} height={25} /><rect x={10} y={-25} width={2.6} height={25} />
    <rect x={-13} y={-58} width={3} height={33} /><rect x={-13} y={-58} width={4} height={3} /><rect x={-12.5} y={-48} width={3} height={2} />
  </g>
);

/** Meja kayu sederhana. */
export const Meja: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g transform={`translate(${x} ${y})`} fill={INK}>
    <rect x={0} y={-h} width={w} height={14} /><rect x={10} y={-h} width={12} height={h} /><rect x={w - 22} y={-h} width={12} height={h} />
    <rect x={10} y={-h * 0.3} width={w - 20} height={6} />
  </g>
);

/** Lampu minyak berdiri (teplok di meja/lantai). */
export const Teplok: React.FC<{ id: string; x: number; y: number; s?: number; t: number }> = ({ id, x, y, s = 1, t }) => {
  const n = Math.sin(t * 23) * 0.5 + Math.sin(t * 37 + 1) * 0.3 + Math.sin(t * 11) * 0.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Glow id={`${id}-g`} x={0} y={-70} r={240} o={0.3 * (1 + n * 0.08)} />
      <Glow id={`${id}-g2`} x={0} y={-62} r={44} o={0.55} c="#ffe6b0" />
      <path d="M -24 0 L 24 0 L 18 -10 L 22 -34 C 22 -44 -22 -44 -22 -34 L -18 -10 Z" fill={INK} />
      <path d="M -10 -42 C -16 -56 -14 -84 -8 -96 L 8 -96 C 14 -84 16 -56 10 -42 Z" fill="#f3d7a0" opacity={0.28} stroke={INK} strokeWidth={2} />
      <ellipse cx={n * 0.6} cy={-62} rx={3.6} ry={9 + n * 2.4} fill="#ffd27a" opacity={0.95} />
      <ellipse cx={n * 0.4} cy={-59} rx={1.7} ry={4.4} fill="#fff4d6" />
      <Asap id={`${id}-as`} x={0} y={-98} t={t} tinggi={120} o={0.14} s={0.7} />
    </g>
  );
};
