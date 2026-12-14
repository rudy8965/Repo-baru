import React from 'react';
import { Glow, INK } from './kit';
import { Berkas, Debu, Ngengat } from './suasana';

/**
 * Aset rumah & desa Jawa (dibuat untuk "Susuk Mbah", bisa dipakai lagi):
 * cermin rias ukir, susuk (benda hitam kecil), rantang, tungku dapur, kendi, anglo kemenyan + asap,
 * keris di ploncon, tampah sesajen, tulisan coretan di dinding, gebyok (dinding ukir), dipan bambu.
 * Semua tampak samping, (x,y) = tengah bawah kecuali disebut lain.
 */
const UKIR = '#5a3a20';

/** Meja rias dengan cermin oval berbingkai ukir (mahkota daun). pantul = isi bayangan di cermin (koordinat layar). */
export const CerminUkir: React.FC<{ id: string; x: number; y: number; s?: number; t: number; pantul?: React.ReactNode; kilau?: number }> = ({ id, x, y, s = 1, t, pantul, kilau = 0.5 }) => {
  const cx = x, cy = y - 560 * s, rx = 120 * s, ry = 165 * s;
  return (
    <g>
      <defs>
        <clipPath id={`${id}-c`}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a3424" /><stop offset="0.5" stopColor="#1e140c" /><stop offset="1" stopColor="#2a1c12" /></linearGradient>
      </defs>
      {/* meja rias */}
      <g fill={INK}>
        <rect x={x - 230 * s} y={y - 330 * s} width={460 * s} height={26 * s} />
        <rect x={x - 210 * s} y={y - 304 * s} width={420 * s} height={120 * s} />
        <rect x={x - 205 * s} y={y - 184 * s} width={26 * s} height={184 * s} /><rect x={x + 179 * s} y={y - 184 * s} width={26 * s} height={184 * s} />
        <path d={`M ${x - 205 * s} ${y} q ${-14 * s} ${-6 * s} ${-10 * s} ${-30 * s} M ${x + 205 * s} ${y} q ${14 * s} ${-6 * s} ${10 * s} ${-30 * s}`} stroke={INK} strokeWidth={8 * s} fill="none" />
      </g>
      <g fill="none" stroke={UKIR} strokeWidth={2.5 * s}><rect x={x - 190 * s} y={y - 290 * s} width={170 * s} height={90 * s} /><rect x={x + 20 * s} y={y - 290 * s} width={170 * s} height={90 * s} /></g>
      <circle cx={x - 105 * s} cy={y - 245 * s} r={6 * s} fill={UKIR} /><circle cx={x + 105 * s} cy={y - 245 * s} r={6 * s} fill={UKIR} />
      {/* tiang cermin */}
      <rect x={x - 150 * s} y={cy} width={18 * s} height={y - 330 * s - cy} fill={INK} /><rect x={x + 132 * s} y={cy} width={18 * s} height={y - 330 * s - cy} fill={INK} />
      {/* bingkai ukir + mahkota */}
      <ellipse cx={cx} cy={cy} rx={rx + 26 * s} ry={ry + 26 * s} fill={INK} />
      <path d={`M ${cx - 120 * s} ${cy - ry - 4 * s} C ${cx - 90 * s} ${cy - ry - 90 * s} ${cx - 30 * s} ${cy - ry - 40 * s} ${cx} ${cy - ry - 110 * s} C ${cx + 30 * s} ${cy - ry - 40 * s} ${cx + 90 * s} ${cy - ry - 90 * s} ${cx + 120 * s} ${cy - ry - 4 * s} Z`} fill={INK} />
      {[-1, 1].map((k) => <path key={k} d={`M ${cx + k * 40 * s} ${cy - ry - 30 * s} q ${k * 20 * s} ${-30 * s} ${k * 50 * s} ${-12 * s}`} stroke={UKIR} strokeWidth={3 * s} fill="none" />)}
      <ellipse cx={cx} cy={cy} rx={rx + 14 * s} ry={ry + 14 * s} fill="none" stroke={UKIR} strokeWidth={3 * s} />
      <g clipPath={`url(#${id}-c)`}>
        <rect x={cx - rx} y={cy - ry} width={rx * 2} height={ry * 2} fill={`url(#${id}-g)`} />
        {pantul}
        <path d={`M ${cx - rx} ${cy - ry * 0.4} L ${cx + rx * 0.2} ${cy - ry} L ${cx + rx * 0.5} ${cy - ry} L ${cx - rx} ${cy + ry * 0.1} Z`} fill="#fff4dc" opacity={0.08 * kilau * (1 + 0.2 * Math.sin(t))} />
        {/* noda perak mengelupas di tepi cermin tua */}
        {[[-0.8, 0.5, 18], [0.7, -0.7, 14], [0.75, 0.6, 22], [-0.5, -0.85, 12]].map(([a, b, r], i) => <circle key={i} cx={cx + a * rx} cy={cy + b * ry} r={r * s} fill="#0c0805" opacity={0.6} />)}
      </g>
    </g>
  );
};

/** Susuk: benda kecil hitam mengilap (biji/jarum). (x,y) = tengah. pendar = cahaya merah samar. */
export const Susuk: React.FC<{ id: string; x: number; y: number; s?: number; pendar?: number }> = ({ id, x, y, s = 1, pendar = 0 }) => (
  <g>
    {pendar > 0 && <Glow id={`${id}-p`} x={x} y={y} r={28 * s} o={0.5 * pendar} c="#8a1a10" />}
    <ellipse cx={x} cy={y} rx={7 * s} ry={4.5 * s} fill="#050302" transform={`rotate(-20 ${x} ${y})`} />
    <ellipse cx={x - 2 * s} cy={y - 1.5 * s} rx={2 * s} ry={1 * s} fill="#9a8a78" opacity={0.7} />
  </g>
);

/** Rantang susun tiga dengan pegangan. (x,y) = tengah bawah (dipakai juga sebagai hold, s kecil). */
export const Rantang: React.FC<{ x: number; y: number; s?: number; col?: string }> = ({ x, y, s = 1, col = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={col}>
    {[0, 1, 2].map((i) => <rect key={i} x={-26} y={-24 - i * 24} width={52} height={21} rx={3} />)}
    <rect x={-28} y={-78} width={56} height={6} rx={3} />
    <path d="M -24 -24 L -24 -100 Q 0 -112 24 -100 L 24 -24" fill="none" stroke={col} strokeWidth={3.5} />
  </g>
);

/** Tungku tanah liat (pawon) dengan api di lubang & kuali di atas. */
export const Tungku: React.FC<{ id: string; x: number; y: number; s?: number; t: number; api?: number }> = ({ id, x, y, s = 1, t, api = 1 }) => {
  const k = 1 + Math.sin(t * 13) * 0.08 + Math.sin(t * 29) * 0.05;
  return (
    <g>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d="M -140 0 L -130 -120 Q 0 -140 130 -120 L 140 0 Z" fill={INK} />
        <path d="M -50 0 L -50 -60 Q 0 -90 50 -60 L 50 0 Z" fill="#1a0d06" />
        {api > 0 && <g opacity={api}>
          <path d={`M -36 0 Q -30 ${-40 * k} -14 ${-56 * k} Q -8 -30 0 ${-64 * k} Q 10 -34 16 ${-52 * k} Q 30 -36 36 0 Z`} fill="#e88a2a" />
          <path d={`M -20 0 Q -14 ${-28 * k} 0 ${-40 * k} Q 14 -26 20 0 Z`} fill="#ffd27a" />
        </g>}
        <path d="M -110 -126 Q -100 -200 0 -206 Q 100 -200 110 -126 Z" fill={INK} />
        <rect x={-126} y={-130} width={252} height={10} rx={4} fill={INK} />
        {[0, 1, 2].map((i) => { const f = (t * 0.4 + i / 3) % 1; return <ellipse key={i} cx={Math.sin(t + i) * 20} cy={-220 - f * 260} rx={30 + f * 50} ry={16 + f * 20} fill="#d8c2a0" opacity={0.12 * (1 - f)} />; })}
      </g>
      {api > 0 && <Glow id={`${id}-g`} x={x} y={y - 30 * s} r={320 * s} o={0.55 * api} />}
    </g>
  );
};

/** Kendi tanah liat. */
export const Kendi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={INK}>
    <path d="M -34 0 Q -52 -40 -26 -66 L -10 -72 L -10 -96 L 10 -96 L 10 -72 L 26 -66 Q 52 -40 34 0 Z" />
    <path d="M 30 -44 L 58 -62 L 62 -56 L 36 -36 Z" />
  </g>
);

/** Anglo (tungku arang kecil) dengan bara dan asap kemenyan meliuk. */
export const AngloKemenyan: React.FC<{ id: string; x: number; y: number; s?: number; t: number; asap?: number }> = ({ id, x, y, s = 1, t, asap = 1 }) => (
  <g>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -40 0 L -30 -20 L 30 -20 L 40 0 Z" fill={INK} />
      <path d="M -50 -20 L -40 -70 L 40 -70 L 50 -20 Z" fill={INK} />
      <ellipse cx={0} cy={-70} rx={42} ry={8} fill="#c2461c" />
      {[-20, -6, 10, 22].map((dx, i) => <circle key={i} cx={dx} cy={-72 + (i % 2) * 2} r={4} fill="#ff9a3a" opacity={0.7 + 0.3 * Math.sin(t * 7 + i)} />)}
      {/* asap kemenyan: pita meliuk naik */}
      {Array.from({ length: 3 }, (_, i) => {
        const pts = Array.from({ length: 14 }, (_, k) => {
          const u = k / 13, yy = -80 - u * 520, xx = Math.sin(u * 6 + t * 1.2 + i * 2) * (10 + u * 60) + i * 8;
          return `${k ? 'L' : 'M'} ${xx} ${yy}`;
        }).join(' ');
        return <path key={i} d={pts} stroke="#e0d4c0" strokeWidth={10 - i * 2} fill="none" opacity={0.16 * asap} strokeLinecap="round" />;
      })}
    </g>
    <Glow id={`${id}-g`} x={x} y={y - 72 * s} r={160 * s} o={0.45} c="#ff8a3a" />
  </g>
);

/** Keris tegak di ploncon (rak keris). */
export const KerisPloncon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={INK}>
    <rect x={-50} y={-14} width={100} height={14} /><rect x={-8} y={-120} width={16} height={110} />
    <path d="M -30 -120 L 30 -120 L 26 -134 L -26 -134 Z" />
    {/* warangka & keris berlekuk */}
    <path d="M -34 -150 Q 0 -170 34 -150 L 30 -138 L -30 -138 Z" />
    <path d="M -4 -150 Q -10 -180 0 -200 Q 10 -220 0 -240 Q -10 -260 0 -280 L 4 -280 Q 14 -260 4 -240 Q 14 -220 4 -200 Q 14 -180 6 -150 Z" />
    <path d="M -6 -282 Q 0 -310 10 -300 Q 14 -290 6 -282 Z" />
  </g>
);

/** Tampah sesajen: nampan bambu dengan bunga tujuh rupa, dupa, dan cangkir. */
export const Sesajen: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-6} rx={110} ry={14} fill={INK} />
    {[-70, -40, -12, 14, 40, 66].map((dx, i) => <circle key={i} cx={dx} cy={-20 - (i % 2) * 6} r={9} fill={['#e8dcc4', '#b8402a', '#e8c25a', '#e8dcc4', '#b8402a', '#d8a8b8'][i]} opacity={0.85} />)}
    <rect x={76} y={-48} width={22} height={40} rx={3} fill={INK} />
    <line x1={-90} y1={-14} x2={-96} y2={-90} stroke={INK} strokeWidth={3} />
    <circle cx={-96} cy={-92} r={2.5} fill="#ff9a3a" />
    <path d={`M -96 -94 q ${Math.sin(t * 2) * 8} -30 ${Math.sin(t * 2.4) * 14} -70`} stroke="#e0d4c0" strokeWidth={3} fill="none" opacity={0.3} />
  </g>
);

/** Tulisan coretan di dinding (huruf besar miring, seperti ditulis dengan arang/darah kering). */
export const Coretan: React.FC<{ x: number; y: number; baris: string[]; s?: number; o?: number; col?: string }> = ({ x, y, baris, s = 1, o = 1, col = '#2a0a06' }) => (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(-4) scale(${s})`}>
    {baris.map((b, i) => <text key={i} x={0} y={i * 76} textAnchor="middle" fontFamily="SpecialElite" fontSize={64} fill={col} letterSpacing={2} style={{ filter: 'blur(0.6px)' }}>{b}</text>)}
    {baris.map((b, i) => [0, 1, 2].map((k) => <line key={`${i}-${k}`} x1={-200 + k * 170 + i * 30} y1={i * 76 + 6} x2={-198 + k * 170 + i * 30} y2={i * 76 + 26 + k * 10} stroke={col} strokeWidth={3} opacity={0.6} />))}
  </g>
);

/** Gebyok: dinding kayu ukir Jawa (panel berpintu di tengah). w lebar, h tinggi; (x,y) = kiri bawah. */
export const Gebyok: React.FC<{ x: number; y: number; w: number; h: number; pintu?: boolean; o?: number }> = ({ x, y, w, h, pintu = true, o = 1 }) => (
  <g opacity={o}>
    <rect x={x} y={y - h} width={w} height={h} fill={INK} />
    {Array.from({ length: 6 }, (_, i) => {
      const px = x + 20 + i * ((w - 40) / 6), pw = (w - 40) / 6 - 14;
      if (pintu && (i === 2 || i === 3)) return <rect key={i} x={px} y={y - h + 120} width={pw} height={h - 120} fill="#1a0e07" />;
      return (
        <g key={i} fill="none" stroke={UKIR} strokeWidth={2.5}>
          <rect x={px} y={y - h + 30} width={pw} height={h * 0.45} />
          <path d={`M ${px + pw / 2} ${y - h + 50} q ${pw * 0.3} ${h * 0.1} 0 ${h * 0.2} q ${-pw * 0.3} ${h * 0.1} 0 ${h * 0.2}`} />
          <rect x={px} y={y - h * 0.48} width={pw} height={h * 0.4} />
        </g>
      );
    })}
  </g>
);

/** Lampu jalan desa: tiang kayu dengan lengan, lentera minyak tergantung (api berkedip). (x,y) = kaki tiang.
 *  Pusat nyala ada di (x + 46s, y - 500s) — pakai itu untuk arah bayangan. */
export const LampuJalan: React.FC<{ id: string; x: number; y: number; s?: number; t: number; arah?: 1 | -1 }> = ({ id, x, y, s = 1, t, arah = 1 }) => {
  const n = Math.sin(t * 23) * 0.5 + Math.sin(t * 37 + 1) * 0.3 + Math.sin(t * 11) * 0.2;
  const ayun = Math.sin(t * 1.4) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * arah} ${s})`}>
      <Glow id={`${id}-g`} x={46} y={-500} r={420} o={0.32 * (1 + n * 0.06)} />
      <Berkas id={`${id}-bk`} x={50} y={-478} ke={0} lebarAtas={30} lebarBawah={420} t={t} o={0.16} />
      <Debu cx={50} cy={-380} r={150} t={t} n={22} seed={11} o={0.55} />
      {/* tiang kayu sedikit miring + lengan */}
      <path d="M -9 0 L -6 -590 L 6 -590 L 9 0 Z" fill={INK} />
      <path d="M -4 -560 L 62 -560 L 62 -552 L -4 -540 Z" fill={INK} />
      <path d="M 0 -520 L 40 -556" stroke={INK} strokeWidth={5} />
      <g transform={`rotate(${ayun} 50 -556)`}>
        <path d="M 50 -556 L 50 -538" stroke={INK} strokeWidth={2.5} />
        {/* lentera: tutup, kaca, alas */}
        <path d="M 34 -538 L 66 -538 L 58 -530 L 42 -530 Z" fill={INK} />
        <path d="M 40 -530 L 60 -530 L 62 -478 L 38 -478 Z" fill="#f3d7a0" opacity={0.3} stroke={INK} strokeWidth={2.5} />
        <Glow id={`${id}-g2`} x={50} y={-500} r={46} o={0.6} c="#ffe6b0" />
        <ellipse cx={50 + n * 0.6} cy={-500} rx={3.4} ry={8.5 + n * 2} fill="#ffd27a" opacity={0.95} />
        <ellipse cx={50 + n * 0.4} cy={-497} rx={1.6} ry={4} fill="#fff4d6" />
        <rect x={36} y={-480} width={28} height={7} fill={INK} />
      </g>
      <Ngengat x={50} y={-505} t={t} n={4} s={1.2} />
    </g>
  );
};
