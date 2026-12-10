import React from 'react';
import { Glow, INK, W, H } from './kit';
import { acak } from './luar';
import { getar, tiup, useAngin } from './angin';

/**
 * Aset dari video-video referensi (Penjaga Lilin, Kurang Selembar, Tawa Dari Jauh):
 * dinding gedek, cahaya bulan biru di jendela/pintu, benda close-up, makhluk, efek cahaya.
 */

// ----------------------------------------------------------------- dinding bermotif
/**
 * Pola dinding seperti di video referensi:
 *  - 'anyaman'      : gedek besar, tiap kotak berisi 3 garis pendek, bergantian mendatar/tegak (Penjaga Lilin, kamar amber)
 *  - 'anyamanHalus' : gedek kecil, tiap kotak 4 garis (Penjaga Lilin, dinding biru/kelabu malam)
 *  - 'kotak'        : anyaman serong kotak-kotak bergaris ganda (Kurang Selembar)
 * terang = garis terang (untuk dinding gelap/biru), default garis gelap di dinding amber.
 */
export const Dinding: React.FC<{ id: string; pola?: 'anyaman' | 'anyamanHalus' | 'kotak'; terang?: boolean; x?: number; y?: number; w?: number; h: number; o?: number; ukuran?: number; bintik?: boolean }> = ({ id, pola = 'anyaman', terang = false, x = -200, y = 0, w = W + 400, h, o = 0.45, ukuran, bintik = false }) => {
  const garis = terang ? '#c9c4ba' : '#2c1708';
  const r = acak(17);
  let pat: React.ReactNode;
  if (pola === 'kotak') {
    const u = ukuran ?? 64;
    pat = (
      <pattern id={id} width={u} height={u} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect x={0} y={0} width={u} height={u} fill="none" />
        <line x1={0} y1={2} x2={u} y2={2} stroke={garis} strokeWidth={2} /><line x1={0} y1={9} x2={u} y2={9} stroke={garis} strokeWidth={1.2} />
        <line x1={2} y1={0} x2={2} y2={u} stroke={garis} strokeWidth={2} /><line x1={9} y1={0} x2={9} y2={u} stroke={garis} strokeWidth={1.2} />
        <rect x={12} y={12} width={u - 14} height={u - 14} fill={terang ? '#ffffff' : '#ffe2a8'} opacity={0.05} />
      </pattern>
    );
  } else {
    const halus = pola === 'anyamanHalus';
    const u = ukuran ?? (halus ? 82 : 205);
    const n = halus ? 4 : 3, tebal = halus ? 3.2 : 6, pjg = u * (halus ? 0.78 : 0.97);
    const sel = (px: number, py: number, tegak: boolean, k: number) => (
      <g key={k} transform={`translate(${px} ${py})`}>
        {Array.from({ length: n }, (_, i) => {
          const off = (u / (n + 1)) * (i + 1);
          return tegak
            ? <rect key={i} x={off - tebal / 2} y={(u - pjg) / 2} width={tebal} height={pjg} fill={garis} />
            : <rect key={i} y={off - tebal / 2} x={(u - pjg) / 2} height={tebal} width={pjg} fill={garis} />;
        })}
      </g>
    );
    pat = (
      <pattern id={id} width={u * 2} height={u * 2} patternUnits="userSpaceOnUse">
        {sel(0, 0, false, 0)}{sel(u, 0, true, 1)}{sel(0, u, true, 2)}{sel(u, u, false, 3)}
      </pattern>
    );
  }
  return (
    <g>
      <defs>{pat}</defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} opacity={o} />
      {bintik && Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={x + r() * w} cy={y + r() * h} rx={1.5 + r() * 2.5} ry={2 + r() * 3} fill={r() > 0.5 ? '#111' : '#cfc8bb'} opacity={0.5} />)}
    </g>
  );
};

// ----------------------------------------------------------------- pemandangan malam di luar
/** Pemandangan malam kebiruan (dipakai di balik jendela/pintu): langit, bulan, pucuk pohon & bukit jauh. */
export const PemandanganMalam: React.FC<{ id: string; w: number; h: number; t: number; bulan?: boolean; seed?: number }> = ({ id, w, h, t, bulan = true, seed = 3 }) => {
  const r = acak(seed);
  const { kuat, arah } = useAngin();
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-l`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b2638" /><stop offset="0.65" stopColor="#4a6283" /><stop offset="1" stopColor="#8ba2bf" />
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#${id}-l)`} />
      {bulan && <><Glow id={`${id}-bg`} x={w * 0.7} y={h * 0.22} r={h * 0.35} o={0.35} c="#dfe8f5" /><circle cx={w * 0.7} cy={h * 0.22} r={h * 0.06} fill="#eef2f6" /></>}
      <path d={`M 0 ${h * 0.72} ${Array.from({ length: 12 }, (_, i) => `L ${(w / 11) * i} ${h * (0.62 + r() * 0.1)}`).join(' ')} L ${w} ${h} L 0 ${h} Z`} fill="#33455f" />
      {Array.from({ length: 7 }, (_, i) => {
        const px = (w / 6) * i + (r() - 0.5) * 30, th = h * (0.12 + r() * 0.12), sw = tiup(t, px, kuat * 0.6, arah, i) * 3;
        return <path key={i} d={`M ${px - th * 0.4} ${h * 0.76} Q ${px + sw} ${h * 0.76 - th * 1.4} ${px + th * 0.4} ${h * 0.76} Z`} fill="#1d2a3c" />;
      })}
      <rect y={h * 0.76} width={w} height={h * 0.24} fill="#141d2a" />
    </g>
  );
};

/** Jendela kayu bertralis dengan pemandangan malam biru di luar; cahaya bulan jatuh ke dalam (opsional). */
export const JendelaMalam: React.FC<{ id: string; x: number; y: number; w?: number; h?: number; t: number; sinar?: number; teralis?: number; bulan?: boolean; tengah?: boolean }> = ({ id, x, y, w = 260, h = 300, t, sinar = 0.5, teralis = 0, bulan = true, tengah = true }) => (
  <g transform={`translate(${x} ${y})`}>
    <defs><clipPath id={`${id}-c`}><rect width={w} height={h} /></clipPath>
      <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stopColor="#b9cbe2" stopOpacity={0.35 * sinar} /><stop offset="1" stopColor="#b9cbe2" stopOpacity={0} /></linearGradient>
    </defs>
    {/* cahaya bulan masuk, miring ke bawah */}
    {sinar > 0 && <path d={`M 0 0 L ${w} 0 L ${w + h * 0.9} ${h * 2.6} L ${h * 0.5} ${h * 2.6} Z`} fill={`url(#${id}-s)`} />}
    <g clipPath={`url(#${id}-c)`}><PemandanganMalam id={id} w={w} h={h} t={t} bulan={bulan} /></g>
    <g fill={INK}>
      {Array.from({ length: teralis }, (_, i) => <rect key={i} x={(w / (teralis + 1)) * (i + 1) - 4} y={0} width={8} height={h} />)}
      {tengah && <rect x={w / 2 - 5} y={0} width={10} height={h} />}
      <rect x={-14} y={-14} width={w + 28} height={14} /><rect x={-14} y={h} width={w + 28} height={18} />
      <rect x={-14} y={0} width={14} height={h} /><rect x={w} y={0} width={14} height={h} />
    </g>
  </g>
);

/** Pintu terbuka dengan malam biru di luar (atau sosok di ambang). Daun pintu dari bilah papan, cahaya biru tumpah ke lantai. */
export const PintuMalam: React.FC<{ id: string; x: number; y: number; w?: number; h?: number; t: number; buka?: number; tumpah?: number; children?: React.ReactNode }> = ({ id, x, y, w = 220, h = 470, t, buka = 1, tumpah = 1, children }) => {
  const lebar = Math.max(14, w * Math.cos((buka * 80 * Math.PI) / 180));
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={`${id}-c`}><rect x={0} y={-h} width={w} height={h} /></clipPath>
        <linearGradient id={`${id}-sp`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a9bcd6" stopOpacity={0.5 * buka} /><stop offset="1" stopColor="#a9bcd6" stopOpacity={0} /></linearGradient>
        <linearGradient id={`${id}-kb`} x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stopColor="#c9d6e6" stopOpacity={0} /><stop offset="0.85" stopColor="#c9d6e6" stopOpacity={0.55} /><stop offset="1" stopColor="#c9d6e6" stopOpacity={0.25} /></linearGradient>
      </defs>
      <g clipPath={`url(#${id}-c)`}>
        <g transform={`translate(0 ${-h})`}><PemandanganMalam id={id} w={w} h={h} t={t} bulan={false} /></g>
        {children}
        <rect x={0} y={-h} width={w} height={h} fill={`url(#${id}-kb)`} />
      </g>
      {buka > 0 && tumpah > 0 && <path d={`M 0 0 L ${w} 0 L ${w * 1.7} ${h * 0.35} L ${-w * 0.4} ${h * 0.35} Z`} fill={`url(#${id}-sp)`} opacity={tumpah} />}
      {/* daun pintu dari bilah papan (membuka ke dalam, tampak menyempit di sisi engsel) */}
      <g>
        <rect x={0} y={-h} width={lebar} height={h} fill="#160c07" />
        {Array.from({ length: Math.max(1, Math.round(lebar / 16)) }, (_, i) => <line key={i} x1={(lebar / Math.max(1, Math.round(lebar / 16))) * (i + 0.5)} y1={-h} x2={(lebar / Math.max(1, Math.round(lebar / 16))) * (i + 0.5)} y2={0} stroke="#3c2a22" strokeWidth={2} />)}
      </g>
      <rect x={-26} y={-h - 26} width={w + 52} height={26} fill={INK} />
      <rect x={-34} y={-h - 34} width={w + 68} height={10} fill={INK} />
      <rect x={-22} y={-h} width={22} height={h} fill={INK} /><rect x={w} y={-h} width={22} height={h} fill={INK} />
    </g>
  );
};

// ----------------------------------------------------------------- benda
/** Lilin putih tinggi di baskom/mangkuk lebar (seperti Penjaga Lilin). padam = detik api mulai padam (lalu asap naik). miring = api condong (-1..1). */
export const Lilin: React.FC<{ id: string; x: number; y: number; s?: number; t: number; padam?: number; tinggi?: number; goyang?: number; miring?: number; api?: number }> = ({ id, x, y, s = 1, t, padam, tinggi = 230, goyang = 0, miring = 0.6, api = 1.45 }) => {
  const k = padam === undefined ? 1 : Math.max(0, 1 - (t - padam) / 0.7);
  const n = Math.sin(t * 19) * 0.5 + Math.sin(t * 31 + 1) * 0.3 + Math.sin(t * 7) * 0.2;
  const lean = (miring * 28 + n * 4 + goyang * Math.sin(t * 4.3) * 16) * k;
  const asap = padam !== undefined && t > padam ? Math.min(1, (t - padam) / 0.5) * Math.max(0, 1 - (t - padam - 2.5) / 3) : 0;
  const top = -60 - tinggi;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {k > 0 && <><Glow id={`${id}-g`} x={0} y={top - 30} r={420} o={0.38 * k * (1 + n * 0.08)} /><Glow id={`${id}-g2`} x={0} y={top - 30} r={110} o={0.7 * k} c="#ffe8b8" /></>}
      {/* batang lilin + lelehan */}
      <path d={`M -16 -60 L -16 ${top + 4} Q -14 ${top} -8 ${top} L 10 ${top} Q 16 ${top} 16 ${top + 6} L 16 -60 Z`} fill="#efe9de" />
      <path d={`M -20 ${top + 70} q -5 24 -2 44 q 6 -6 4 -44 Z M 18 ${top + 50} q 7 18 3 34 q -5 -10 -3 -34 Z`} fill="#ded7c9" />
      <rect x={-16} y={top} width={7} height={tinggi} fill="#ffffff" opacity={0.35} />
      <line x1={0} y1={top} x2={2} y2={top - 12} stroke="#1a0c05" strokeWidth={2.2} />
      {k > 0 && (
        <g transform={`translate(1 ${top - 8}) rotate(${lean}) scale(${k * api})`}>
          <ellipse cx={0} cy={-18} rx={18} ry={28} fill="#fff1c8" opacity={0.3} />
          <path d="M 0 2 C -9 -4 -9 -18 0 -42 C 9 -18 9 -4 0 2 Z" fill="#f29a38" />
          <path d="M 0 1 C -8 -4 -8 -14 -1 -30 C 8 -14 8 -4 0 1 Z" fill="#fff6dc" />
          <ellipse cx={0} cy={-2} rx={2.4} ry={3} fill="#5a74b0" opacity={0.7} />
        </g>
      )}
      {asap > 0 && (
        <g fill="none" stroke="#d8d0c2" strokeLinecap="round" opacity={asap * 0.75}>
          {[0, 1, 2].map((i) => {
            const tt = t - (padam ?? 0) - i * 0.4, hgt = 80 + tt * 110;
            return <path key={i} d={`M 2 ${top - 12} C ${Math.sin(tt * 2 + i) * 16} ${top - hgt * 0.35} ${Math.sin(tt * 1.4 + i) * 28} ${top - hgt * 0.7} ${Math.sin(tt + i) * 20} ${top - hgt}`} strokeWidth={3.4 - i * 0.9} opacity={1 - i * 0.3} />;
          })}
        </g>
      )}
      {/* baskom lebar gelap dengan bibir */}
      <path d="M -158 -96 Q -150 -6 -96 0 L 96 0 Q 150 -6 158 -96 Z" fill="#1b0f08" />
      <ellipse cx={0} cy={-96} rx={160} ry={20} fill="#120904" />
      <ellipse cx={0} cy={-90} rx={130} ry={12} fill="#2c1a0e" />
      <ellipse cx={0} cy={-92} rx={60} ry={5} fill="#3a2414" />
    </g>
  );
};

/** Jam dinding berbandul. jam = jam pada jarum (desimal), bandul berayun. */
export const JamDinding: React.FC<{ x: number; y: number; s?: number; t: number; jam?: number }> = ({ x, y, s = 1, t, jam = 2 }) => {
  const sw = Math.sin(t * Math.PI) * 14;
  const am = ((jam % 12) / 12) * 360, mm = ((jam % 1) * 360);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -50 -120 Q -50 -150 0 -158 Q 50 -150 50 -120 L 50 160 L -50 160 Z" fill={INK} />
      <circle cx={0} cy={-90} r={40} fill="#d8c8a6" />
      <circle cx={0} cy={-90} r={40} fill="none" stroke="#3a2210" strokeWidth={4} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-124} x2={0} y2={-117} stroke="#2a1a10" strokeWidth={2.4} transform={`rotate(${i * 30} 0 -90)`} />)}
      <line x1={0} y1={-90} x2={0} y2={-112} stroke="#1a0c05" strokeWidth={4} strokeLinecap="round" transform={`rotate(${am} 0 -90)`} />
      <line x1={0} y1={-90} x2={0} y2={-122} stroke="#1a0c05" strokeWidth={2.6} strokeLinecap="round" transform={`rotate(${mm} 0 -90)`} />
      <rect x={-34} y={-36} width={68} height={180} fill="#3a2414" opacity={0.6} />
      <g transform={`rotate(${sw} 0 -40)`}>
        <line x1={0} y1={-40} x2={0} y2={100} stroke="#b48a4c" strokeWidth={3} />
        <circle cx={0} cy={108} r={16} fill="#c9a060" />
      </g>
    </g>
  );
};

/** Kaleng biskuit kotak berlabel oval (tempat uang). buka 0..1 tutup terbuka; uang = jumlah gepok uang berdiri. */
export const KalengBiskuit: React.FC<{ x: number; y: number; s?: number; buka?: number; uang?: number; t?: number }> = ({ x, y, s = 1, buka = 0, uang = 6 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: uang }, (_, i) => (
      <g key={i} transform={`translate(${-130 + i * (260 / Math.max(1, uang - 1))} -200) rotate(${(i % 3 - 1) * 2})`}>
        <rect x={-7} y={-150} width={14} height={160} fill={INK} />
        <rect x={-7} y={-150} width={14} height={160} fill="none" stroke="#5c3a1a" strokeWidth={2} />
      </g>
    ))}
    <rect x={-170} y={-220} width={340} height={220} fill={INK} />
    <rect x={-176} y={-226} width={352} height={14} fill={INK} />
    <rect x={-170} y={-220} width={340} height={220} fill="none" stroke="#3a2210" strokeWidth={3} />
    <line x1={-165} y1={-195} x2={165} y2={-195} stroke="#8a6a40" strokeWidth={2} opacity={0.7} />
    <line x1={-165} y1={-28} x2={165} y2={-28} stroke="#8a6a40" strokeWidth={2} opacity={0.7} />
    <ellipse cx={0} cy={-110} rx={95} ry={50} fill="none" stroke="#a07a40" strokeWidth={4} />
    <ellipse cx={0} cy={-110} rx={82} ry={40} fill="#2b170b" />
    {buka > 0 && (
      <g transform={`translate(${-170 + buka * 40} -226) rotate(${-buka * 70})`}>
        <rect x={0} y={-20} width={350} height={20} fill={INK} />
      </g>
    )}
  </g>
);

/** Kaleng bulat bertutup (kaleng kecil di lantai). */
export const KalengBulat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-90} width={140} height={90} fill={INK} />
    <ellipse cx={0} cy={0} rx={70} ry={14} fill={INK} />
    <ellipse cx={0} cy={-90} rx={70} ry={14} fill="#2a170b" stroke="#6a4a2a" strokeWidth={2} />
    <ellipse cx={0} cy={-45} rx={36} ry={18} fill="none" stroke="#6a4a2a" strokeWidth={2} />
  </g>
);

/** Kelereng: daftar [x, y] dalam satuan layar; t menggulirkan pantulan kilau. */
export const Kelereng: React.FC<{ id: string; butir: [number, number][]; t: number; r?: number }> = ({ id, butir, t, r = 12 }) => (
  <g>
    <defs><radialGradient id={id} cx="0.35" cy="0.35" r="0.7"><stop offset="0" stopColor="#ffffff" /><stop offset="0.4" stopColor="#d9d2c2" /><stop offset="1" stopColor="#6e6658" /></radialGradient></defs>
    {butir.map(([bx, by], i) => (
      <g key={i}>
        <Glow id={`${id}-g${i}`} x={bx} y={by} r={r * 3} o={0.25} c="#fff1d6" />
        <circle cx={bx} cy={by} r={r} fill={`url(#${id})`} />
        <ellipse cx={bx + Math.cos(t * 6 + i) * r * 0.3} cy={by - r * 0.2} rx={r * 0.35} ry={r * 0.18} fill="#7fa0c8" opacity={0.6} />
      </g>
    ))}
  </g>
);

/** Baskom besar; air beriak melingkar (riak > 0), yuyu = jumlah kepiting di bibir baskom. */
export const Baskom: React.FC<{ x: number; y: number; s?: number; air?: number; t?: number; riak?: number; yuyu?: number }> = ({ x, y, s = 1, air = 0, t = 0, riak = 0, yuyu = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -230 -150 Q -220 -10 -140 0 L 140 0 Q 220 -10 230 -150 Z" fill="#1b0f08" />
    <ellipse cx={0} cy={-150} rx={232} ry={46} fill="#120904" />
    <ellipse cx={0} cy={-146} rx={208} ry={36} fill="#2a180c" />
    {air > 0 && <ellipse cx={0} cy={-146} rx={200} ry={32} fill="#3c2614" opacity={air} />}
    {riak > 0 && [0, 1, 2, 3].map((i) => {
      const f = ((t * 0.5 + i / 4) % 1);
      return <ellipse key={i} cx={-20} cy={-146} rx={30 + f * 160} ry={6 + f * 26} fill="none" stroke="#6a4a2a" strokeWidth={2.4} opacity={riak * (1 - f)} />;
    })}
    {Array.from({ length: yuyu }, (_, i) => <Yuyu key={i} x={-180 + i * (360 / Math.max(1, yuyu - 1))} y={-180 + Math.abs(i - (yuyu - 1) / 2) * 6} s={0.8} t={t + i} />)}
  </g>
);

/** Yuyu (kepiting sawah): badan bulat, capit terangkat, kaki-kaki bergerak. */
export const Yuyu: React.FC<{ x: number; y: number; s?: number; t: number; dir?: 1 | -1; jalan?: number; col?: string }> = ({ x, y, s = 1, t, dir = 1, jalan = 0.4, col = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`} fill={col} stroke={col}>
    {[-1, 1].map((sd) => [0, 1, 2, 3].map((i) => {
      const a = Math.sin(t * 10 * jalan + i * 1.3 + (sd > 0 ? 1 : 0)) * 8 * jalan;
      return <path key={`${sd}${i}`} d={`M ${sd * 14} ${-8 + i * 4} l ${sd * 22} ${-10 + a} l ${sd * 12} ${22}`} strokeWidth={3.4} fill="none" strokeLinecap="round" />;
    }))}
    <ellipse cx={0} cy={-8} rx={28} ry={16} stroke="none" />
    {[-1, 1].map((sd) => (
      <g key={sd} transform={`translate(${sd * 18} -18) rotate(${sd * (-30 + Math.sin(t * 2) * 6)})`}>
        <path d="M 0 0 l 0 -26" strokeWidth={4} />
        <path d="M -10 -26 Q 0 -48 12 -30 L 4 -30 Q 0 -38 -4 -28 Z" stroke="none" />
      </g>
    ))}
    <circle cx={-7} cy={-24} r={3} stroke="none" /><circle cx={7} cy={-24} r={3} stroke="none" />
  </g>
);

/** Mesin jahit tua di atas meja; roda berputar kalau jalan > 0. */
export const MesinJahit: React.FC<{ x: number; y: number; s?: number; t: number; jalan?: number }> = ({ x, y, s = 1, t, jalan = 0 }) => {
  const rot = t * 360 * jalan;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={INK}>
      <rect x={-200} y={-150} width={400} height={18} />
      <rect x={-180} y={-132} width={14} height={132} /><rect x={166} y={-132} width={14} height={132} />
      <rect x={-160} y={-60} width={320} height={8} />
      <g transform={`translate(110 -26) rotate(${rot})`}><circle r={30} fill="none" stroke={INK} strokeWidth={6} />{[0, 60, 120].map((a) => <line key={a} x1={-28} x2={28} transform={`rotate(${a})`} stroke={INK} strokeWidth={3} />)}</g>
      <path d="M -150 -150 L -150 -260 Q -150 -280 -130 -280 L 80 -280 Q 100 -280 100 -260 L 100 -230 L -90 -230 L -90 -150 Z" />
      <rect x={70} y={-230} width={26} height={70} />
      <line x1={83} y1={-160} x2={83} y2={-150 + Math.sin(t * 40 * jalan) * 4} stroke={INK} strokeWidth={3} />
      <g transform={`translate(110 -255) rotate(${rot * 1.4})`}><circle r={22} /><circle r={7} fill="#2a170b" /></g>
    </g>
  );
};

/** Rumah limasan kampung: atap limas, dinding papan, pintu, jendela bisa menyala. */
export const RumahLimasan: React.FC<{ id: string; x: number; y: number; s?: number; nyala?: number; col?: string }> = ({ id, x, y, s = 1, nyala = 0, col = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {nyala > 0 && <Glow id={id} x={150} y={-150} r={260} o={0.3 * nyala} />}
    <g fill={col}>
      <path d="M -40 -280 L 120 -430 L 300 -430 L 460 -280 Z" />
      <rect x={0} y={-290} width={420} height={290} />
      <rect x={-20} y={-20} width={460} height={20} />
    </g>
    <g stroke="#0a0503" strokeWidth={2} opacity={0.5}>{Array.from({ length: 13 }, (_, i) => <line key={i} x1={i * 32 + 16} y1={-288} x2={i * 32 + 16} y2={-20} />)}</g>
    <rect x={60} y={-230} width={70} height={80} fill="#ffc96e" opacity={0.85 * nyala} />
    <path d="M 95 -230 L 95 -150 M 60 -190 L 130 -190" stroke={col} strokeWidth={6} />
    <rect x={260} y={-220} width={90} height={200} fill="#0a0503" />
    <rect x={260} y={-220} width={90} height={200} fill="#ffc96e" opacity={0.3 * nyala} />
  </g>
);

// ----------------------------------------------------------------- makhluk
/** Babi hutan (celeng) berbulu kasar seperti di Penjaga Lilin: punggung berduri bulu panjang, kepala besar, telinga runcing. */
export const Celeng: React.FC<{ x: number; y: number; s?: number; t: number; dir?: 1 | -1; jalan?: number; col?: string }> = ({ x, y, s = 1, t, dir = 1, jalan = 1, col = INK }) => {
  const r = acak(23);
  const p = t * 6 * jalan;
  const bob = Math.abs(Math.sin(p)) * 3 * jalan;
  const leg = (bx: number, ph: number) => { const a = Math.sin(p + ph) * 20 * jalan; return <path key={bx} transform={`translate(${bx} -70) rotate(${a})`} d="M -12 0 L 12 0 L 8 70 L -8 70 Z" />; };
  // garis punggung: dari ekor (kiri) naik ke punuk lalu turun ke tengkuk
  const back = (u: number): [number, number] => [-170 + u * 330, -150 - Math.sin(Math.PI * Math.min(1, u * 1.05)) * 70 + u * 10];
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`} fill={col} stroke={col}>
      {leg(-120, 0)}{leg(-90, Math.PI)}{leg(90, Math.PI)}{leg(120, 0)}
      <g transform={`translate(0 ${-bob})`}>
        <path d={`M -180 -110 C -190 -160 -150 -210 -60 -222 C 40 -232 130 -210 170 -170 C 210 -160 240 -140 262 -112 L 278 -96 C 270 -84 254 -80 236 -82 C 210 -72 180 -66 150 -66 L -150 -66 C -176 -72 -184 -90 -180 -110 Z`} stroke="none" />
        {/* duri bulu panjang di punggung, bergoyang sedikit */}
        {Array.from({ length: 70 }, (_, i) => {
          const u = i / 69, [bx, by] = back(u);
          const len = 20 + Math.sin(Math.PI * u) * 45 + r() * 20, a = -70 + u * 40 + (r() - 0.5) * 30 + Math.sin(t * 3 + i) * 3;
          return <line key={i} x1={bx} y1={by + 6} x2={bx + Math.cos((a * Math.PI) / 180) * len} y2={by + 6 + Math.sin((a * Math.PI) / 180) * len} strokeWidth={3 + r() * 2.5} strokeLinecap="round" />;
        })}
        {/* bulu bawah perut */}
        {Array.from({ length: 30 }, (_, i) => <line key={`b${i}`} x1={-150 + i * 10} y1={-68} x2={-152 + i * 10 + (r() - 0.5) * 8} y2={-52 + r() * 10} strokeWidth={2.4} />)}
        <path d="M 190 -170 L 214 -226 L 226 -168 Z" stroke="none" />
        <path d="M 262 -102 L 290 -124 L 284 -100 Z" fill="#e8dcc4" stroke="none" />
        <path d={`M -180 -120 q -26 ${8 + Math.sin(p) * 6} -22 36`} strokeWidth={6} fill="none" />
      </g>
    </g>
  );
};

/** Tangan hantu menjulur dari atas layar (Kurang Selembar): tangan kurus, jari panjang sedikit menekuk, bergerak pelan. raih 0..1. */
export const TanganHantu: React.FC<{ x: number; y: number; s?: number; t: number; raih?: number; col?: string; sudut?: number; tebal?: number }> = ({ x, y, s = 1, t, raih = 1, col = '#0d0604', sudut = -25, tebal = 1 }) => {
  const g = Math.sin(t * 1.4) * 2;
  const jari = (bx: number, by: number, a0: number, len: number, i: number) => {
    const tekuk = 9 + Math.sin(t * 2 + i * 0.8) * 5 + (1 - raih) * 20;
    const a1 = a0 + tekuk, a2 = a1 + tekuk * 0.8;
    const rad = (d: number) => (d * Math.PI) / 180;
    const p1 = [bx + Math.sin(rad(a0)) * len * 0.45, by + Math.cos(rad(a0)) * len * 0.45];
    const p2 = [p1[0] + Math.sin(rad(a1)) * len * 0.33, p1[1] + Math.cos(rad(a1)) * len * 0.33];
    const p3 = [p2[0] + Math.sin(rad(a2)) * len * 0.22, p2[1] + Math.cos(rad(a2)) * len * 0.22];
    return <path key={i} d={`M ${bx} ${by} L ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]} L ${p3[0]} ${p3[1]}`} stroke={col} strokeWidth={(19 - i * 1) * tebal} strokeLinecap="round" strokeLinejoin="round" fill="none" />;
  };
  return (
    <g transform={`translate(${x} ${y - (1 - raih) * 400}) scale(${s}) rotate(${sudut + g})`} fill={col}>
      <path d="M -24 -420 C -22 -300 -26 -180 -30 -70 L 30 -70 C 28 -180 26 -300 26 -420 Z" />
      <path d="M -36 -90 C -50 -40 -46 0 -36 18 L 50 18 C 62 -10 58 -56 38 -90 Z" />
      {jari(-28, 10, -8, 118, 0)}{jari(-8, 16, -2, 138, 1)}{jari(12, 16, 4, 134, 2)}{jari(32, 10, 10, 112, 3)}
      {jari(46, -46, 40, 92, 4)}
    </g>
  );
};

// ----------------------------------------------------------------- perabot dari referensi
/** Lemari pakaian dua pintu dengan atap melengkung dan laci bawah. */
export const LemariPakaian: React.FC<{ x: number; y: number; s?: number; col?: string; garis?: string }> = ({ x, y, s = 1, col = INK, garis = '#3a2414' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -20 -600 Q 150 -640 320 -600 L 320 -580 L -20 -580 Z" fill={col} />
    <rect x={0} y={-580} width={300} height={560} fill={col} />
    <rect x={-6} y={-20} width={20} height={20} fill={col} /><rect x={286} y={-20} width={20} height={20} fill={col} />
    <g fill="none" stroke={garis} strokeWidth={3}>
      <rect x={20} y={-550} width={125} height={400} /><rect x={155} y={-550} width={125} height={400} />
      <rect x={20} y={-130} width={260} height={90} />
    </g>
    <circle cx={138} cy={-350} r={4} fill={garis} /><circle cx={162} cy={-350} r={4} fill={garis} />
  </g>
);

/** Lampu gantung bertudung kerucut dari plafon. */
export const LampuGantung: React.FC<{ id: string; x: number; y: number; s?: number; nyala?: number; t?: number }> = ({ id, x, y, s = 1, nyala = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {nyala > 0 && <Glow id={id} x={0} y={50} r={260} o={0.35 * nyala * (1 + Math.sin(t * 17) * 0.03)} />}
    <line x1={0} y1={-200} x2={0} y2={0} stroke={INK} strokeWidth={4} />
    <path d="M -60 40 L -14 0 L 14 0 L 60 40 Z" fill={INK} />
    {nyala > 0 && <ellipse cx={0} cy={44} rx={16} ry={8} fill="#ffe2a0" opacity={nyala} />}
  </g>
);

/** Rak dinding dengan radio tua di atasnya (opsional). */
export const RakRadio: React.FC<{ x: number; y: number; s?: number; radio?: boolean }> = ({ x, y, s = 1, radio = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={INK}>
    <rect x={-140} y={0} width={280} height={14} />
    <path d="M -110 14 L -110 50 L -70 14 Z M 110 14 L 110 50 L 70 14 Z" />
    {radio && (
      <g transform="translate(0 0)">
        <rect x={-60} y={-80} width={120} height={80} rx={10} />
        <line x1={40} y1={-80} x2={80} y2={-160} stroke={INK} strokeWidth={4} />
        <g fill="#3a2414">{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-40 + (i % 4) * 9} cy={-58 + Math.floor(i / 4) * 9} r={2.6} />)}</g>
        <circle cx={28} cy={-40} r={14} fill="#3a2414" />
      </g>
    )}
  </g>
);

/** Lampu dinding semprong (kaca) pada siku besi, api di dalam kaca. */
export const LampuDinding: React.FC<{ id: string; x: number; y: number; s?: number; t: number; nyala?: number }> = ({ id, x, y, s = 1, t, nyala = 1 }) => {
  const n = Math.sin(t * 21) * 0.5 + Math.sin(t * 33 + 1) * 0.3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {nyala > 0 && <><Glow id={`${id}-g`} x={0} y={-60} r={320} o={0.35 * nyala} /><Glow id={`${id}-g2`} x={0} y={-60} r={70} o={0.6 * nyala} c="#ffe6b0" /></>}
      <path d="M 60 0 L 60 -10 L 10 -10 L 10 10 L 60 10 Z" fill={INK} />
      <ellipse cx={0} cy={0} rx={30} ry={12} fill={INK} />
      <path d="M -20 -8 C -34 -40 -30 -80 -16 -110 L 16 -110 C 30 -80 34 -40 20 -8 Z" fill="#f3dfa8" opacity={0.35 + 0.3 * nyala} stroke={INK} strokeWidth={3} />
      {nyala > 0 && <><ellipse cx={n} cy={-48} rx={8} ry={20 + n * 3} fill="#ffcf6e" /><ellipse cx={n * 0.5} cy={-44} rx={3.4} ry={9} fill="#fff6dc" /></>}
      <rect x={-20} y={-122} width={40} height={14} fill={INK} />
    </g>
  );
};

/** Gelas susu putih bercahaya lembut. */
export const GelasSusu: React.FC<{ id: string; x: number; y: number; s?: number }> = ({ id, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow id={id} x={0} y={-60} r={90} o={0.3} c="#fff4dc" />
    <path d="M -34 -130 L 34 -130 L 28 0 L -28 0 Z" fill="#f1ebdf" />
    <ellipse cx={0} cy={-130} rx={34} ry={7} fill="#fbf8f1" />
  </g>
);

/** Permen bungkus kecil (dua ujung terpilin). */
export const Permen: React.FC<{ x: number; y: number; s?: number; col?: string }> = ({ x, y, s = 1, col = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={col}>
    <ellipse cx={0} cy={-8} rx={12} ry={8} /><path d="M -12 -8 L -26 -18 L -24 2 Z M 12 -8 L 26 -18 L 24 2 Z" />
  </g>
);

/** Rumah tampak potong (Kurang Selembar): atap pelana lebar dengan reng, balok, tiang tengah; isi rumah lewat children. puncak = x puncak atap. */
export const RumahPotong: React.FC<{ x: number; y: number; w?: number; s?: number; puncak?: number; tinggi?: number; atap?: number; children?: React.ReactNode }> = ({ x, y, w = 1080, s = 1, puncak, tinggi = 700, atap = 360, children }) => {
  const px = puncak ?? w * 0.5;
  const eave = -tinggi;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={INK} stroke={INK}>
      {children}
      <path d={`M -10 ${eave} L ${px} ${eave - atap} L ${w + 10} ${eave}`} strokeWidth={14} fill="none" />
      <line x1={-20} y1={eave} x2={w + 20} y2={eave} strokeWidth={14} />
      {[0.22, 0.4, 0.58, 0.76].map((f, i) => <line key={i} x1={px - px * (1 - f) + (i % 2) * 40} y1={eave - atap * f} x2={px + (w - px) * (1 - f) * 0.55} y2={eave - atap * f} strokeWidth={5} />)}
      <line x1={px} y1={eave - atap} x2={px} y2={0} strokeWidth={18} />
      <line x1={w - 12} y1={eave} x2={w - 12} y2={0} strokeWidth={14} />
      <rect x={-20} y={-12} width={w + 40} height={30} stroke="none" />
    </g>
  );
};

/** Cermin di pintu/dinding, memantulkan titik cahaya (lampu) yang samar. */
export const Cermin: React.FC<{ id: string; x: number; y: number; w?: number; h?: number; t: number; pantul?: number }> = ({ id, x, y, w = 220, h = 520, t, pantul = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <defs><linearGradient id={`${id}-k`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7e8ea4" /><stop offset="0.5" stopColor="#56657a" /><stop offset="1" stopColor="#3a4656" /></linearGradient></defs>
    <rect x={0} y={-h} width={w} height={h} fill={`url(#${id}-k)`} />
    <path d={`M ${w * 0.15} ${-h} L ${w * 0.35} ${-h} L ${w * 0.1} 0 L 0 0 L 0 ${-h * 0.4} Z`} fill="#ffffff" opacity={0.07} />
    {pantul > 0 && <><Glow id={`${id}-g`} x={w * 0.6} y={-h * 0.62} r={80} o={0.5 * pantul * (1 + Math.sin(t * 9) * 0.05)} c="#fff1d6" /><ellipse cx={w * 0.6} cy={-h * 0.62} rx={8} ry={16} fill="#ffe7b0" opacity={pantul} /></>}
    <rect x={0} y={-h} width={w} height={h} fill="none" stroke="#1c2430" strokeWidth={8} />
  </g>
);

// ----------------------------------------------------------------- efek
/** Berkas sinar dari jendela (god rays) dengan debu melayang di dalamnya. */
export const SinarCahaya: React.FC<{ id: string; x: number; y: number; w: number; panjang: number; sudut?: number; t: number; o?: number; warna?: string; debu?: boolean }> = ({ id, x, y, w, panjang, sudut = 18, t, o = 0.3, warna = '#ffdca0', debu = true }) => {
  const r = acak(5);
  return (
    <g transform={`translate(${x} ${y}) rotate(${sudut})`}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={warna} stopOpacity={o} /><stop offset="1" stopColor={warna} stopOpacity={0} /></linearGradient>
        <filter id={`${id}-b`} x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      <g filter={`url(#${id}-b)`}>
        {[0, 1, 2, 3].map((i) => {
          const bx = (w / 4) * i, bw = w / 6 + r() * w / 8, fl = 0.75 + 0.25 * Math.sin(t * 0.8 + i * 2);
          return <path key={i} d={`M ${bx} 0 L ${bx + bw} 0 L ${bx + bw * 1.6} ${panjang} L ${bx - bw * 0.2} ${panjang} Z`} fill={`url(#${id}-g)`} opacity={fl} />;
        })}
      </g>
      {debu && Array.from({ length: 40 }, (_, i) => {
        const px = r() * w * 1.2, py = r() * panjang * 0.85, sp = 0.3 + r();
        return <circle key={i} cx={px + Math.sin(t * sp + i) * 12} cy={(py + t * 6 * sp) % (panjang * 0.85)} r={0.8 + r() * 1.6} fill="#fff2d6" opacity={0.25 + 0.35 * Math.sin(t * 2 + i) ** 2} />;
      })}
    </g>
  );
};

/** Kabut tipis merayap di lantai. */
export const KabutLantai: React.FC<{ id: string; y: number; t: number; o?: number; warna?: string }> = ({ id, y, t, o = 0.3, warna = '#d9c2a0' }) => (
  <g opacity={o}>
    <defs><filter id={id} x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="22" /></filter></defs>
    <g filter={`url(#${id})`} fill={warna}>
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={((t * 14 + i * 330) % 1700) - 300} cy={y - 10 + Math.sin(t * 0.6 + i) * 6} rx={300} ry={34} />)}
    </g>
  </g>
);

/** Label waktu/keterangan kecil di kiri atas (mis. "JAM 02.00", "SORE TADI"). */
export const LabelWaktu: React.FC<{ teks: string; o?: number }> = ({ teks, o = 0.9 }) => (
  <text x={72} y={372} fontFamily="Crimson" fontSize={30} letterSpacing={5} fill="#cdb48e" opacity={o}>{teks}</text>
);

/** Benda paling depan dibuat kabur (seperti lensa fokus jauh). */
export const Kabur: React.FC<{ id: string; kuat?: number; children: React.ReactNode }> = ({ id, kuat = 8, children }) => (
  <g>
    <defs><filter id={id} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={kuat} /></filter></defs>
    <g filter={`url(#${id})`}>{children}</g>
  </g>
);

void H; void getar;

// ----------------------------------------------------------------- perabot Penjaga Lilin
/** Meja pendek panjang: papan tebal, list bawah, kaki di kedua ujung (Penjaga Lilin). */
export const MejaPendek: React.FC<{ x: number; y: number; w: number; h: number; tebal?: number; col?: string }> = ({ x, y, w, h, tebal = 40, col = INK }) => (
  <g transform={`translate(${x} ${y})`} fill={col}>
    <rect x={0} y={-h} width={w} height={tebal} />
    <rect x={14} y={-h + tebal} width={w - 28} height={tebal * 0.45} />
    <rect x={18} y={-h + tebal} width={tebal * 0.75} height={h - tebal} />
    <rect x={w - 18 - tebal * 0.75} y={-h + tebal} width={tebal * 0.75} height={h - tebal} />
  </g>
);

/** Pintu kamar kayu dengan kusen tebal; bagian atas berjeruji kisi-kisi (garis terang tipis). */
export const PintuKamar: React.FC<{ x: number; y: number; w: number; h: number; col?: string; garis?: string; kisi?: number }> = ({ x, y, w, h, col = '#160b06', garis = '#5a3a22', kisi = 4 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-22} y={-h - 26} width={w + 44} height={26} fill={INK} />
    <rect x={-22} y={-h} width={22} height={h} fill={INK} /><rect x={w} y={-h} width={22} height={h} fill={INK} />
    <rect x={0} y={-h} width={w} height={h} fill={col} />
    <g stroke={garis} strokeWidth={2} opacity={0.75}>
      {Array.from({ length: kisi }, (_, i) => <line key={i} x1={(w / (kisi + 1)) * (i + 1)} y1={-h + 10} x2={(w / (kisi + 1)) * (i + 1)} y2={-h * 0.12} />)}
      <line x1={8} y1={-h * 0.36} x2={w - 8} y2={-h * 0.36} />
      <line x1={8} y1={-h * 0.72} x2={w - 8} y2={-h * 0.72} />
    </g>
  </g>
);

/** Jendela papan (krepyak) tertutup: kusen gelap dengan bilah mendatar. */
export const JendelaPapan: React.FC<{ x: number; y: number; w: number; h: number; col?: string; garis?: string }> = ({ x, y, w, h, col = '#120905', garis = '#4a2e1a' }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-12} y={-12} width={w + 24} height={h + 24} fill={INK} />
    <rect x={0} y={0} width={w} height={h} fill={col} />
    <g stroke={garis} strokeWidth={2} opacity={0.7}>{Array.from({ length: 4 }, (_, i) => <line key={i} x1={6} y1={(h / 5) * (i + 1)} x2={w - 6} y2={(h / 5) * (i + 1)} />)}</g>
    <rect x={-20} y={h + 4} width={w + 40} height={16} fill={INK} />
  </g>
);

/** Bangku/bale kayu panjang. */
export const Bangku: React.FC<{ x: number; y: number; w: number; h: number; col?: string }> = ({ x, y, w, h, col = INK }) => (
  <g transform={`translate(${x} ${y})`} fill={col}>
    <rect x={0} y={-h} width={w} height={18} />
    <rect x={20} y={-h + 18} width={14} height={h - 18} /><rect x={w - 34} y={-h + 18} width={14} height={h - 18} />
    <rect x={20} y={-h * 0.4} width={w - 40} height={8} />
  </g>
);

/** Kain putih (selimut) menutup tubuh berbaring: permukaan bergelombang dengan lipatan. */
export const KainSelimut: React.FC<{ x: number; y: number; w: number; h: number; t?: number; warna?: string }> = ({ x, y, w, h, t = 0, warna = '#e9e3d6' }) => {
  const n = 5, napas = Math.sin(t * 1.6) * h * 0.03;
  const atas = Array.from({ length: n + 1 }, (_, i) => `${(w / n) * i} ${-h + Math.sin(i * 1.7) * h * 0.22 - (i > 1 && i < 4 ? napas : 0)}`);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M 0 0 L 0 ${-h * 0.8} Q ${w * 0.02} ${-h} ${w * 0.08} ${-h} L ${atas.slice(1).join(' L ')} L ${w} 0 Z`} fill={warna} />
      {Array.from({ length: n - 1 }, (_, i) => <path key={i} d={`M ${(w / n) * (i + 1)} ${-h * 0.95} q ${w * 0.02} ${h * 0.4} ${-w * 0.01} ${h * 0.9}`} stroke="#bdb6a8" strokeWidth={3} fill="none" />)}
    </g>
  );
};

/** Tumpukan kain hitam kusut, kadang terselip lembaran uang (PL11). */
export const TumpukanKain: React.FC<{ x: number; y: number; s?: number; uang?: number; col?: string }> = ({ x, y, s = 1, uang = 3, col = '#120a06' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 0 C -110 -40 -70 -60 -30 -50 C 0 -80 50 -70 70 -45 C 100 -50 130 -30 125 0 Z" fill={col} />
    {Array.from({ length: uang }, (_, i) => (
      <g key={i} transform={`translate(${-60 + i * 45} ${-48 - (i % 2) * 14}) rotate(${-20 + i * 18})`}>
        <rect x={-28} y={-12} width={56} height={24} fill="#b89b62" />
        <rect x={-24} y={-8} width={48} height={16} fill="none" stroke="#7a6236" strokeWidth={2} />
      </g>
    ))}
    <path d="M -90 -10 C -60 -30 -20 -24 10 -34 M 20 -20 C 50 -36 80 -30 110 -14" stroke="#2a1a10" strokeWidth={3} fill="none" />
  </g>
);

/** Bintik-bintik lumpur/tekstur kasar di atas tokoh (Parman pulang berlumpur). */
export const Bintik: React.FC<{ id: string; x: number; y: number; w: number; h: number; n?: number; warna?: string }> = ({ x, y, w, h, n = 60, warna = '#8a8f99' }) => {
  const r = acak(n * 7);
  return <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={x + r() * w} cy={y + r() * h} r={1.2 + r() * 2.2} fill={warna} opacity={0.35 + r() * 0.4} />)}</g>;
};

// ----------------------------------------------------------------- kelompok 3
/** Batang lilin putih saja (dipegang / disimpan), tidak menyala. */
export const BatangLilin: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-14} y={-160} width={28} height={160} rx={4} fill="#efe9de" />
    <rect x={-14} y={-160} width={8} height={160} fill="#ffffff" opacity={0.4} />
    <line x1={0} y1={-160} x2={1} y2={-172} stroke="#1a0c05" strokeWidth={2.4} />
  </g>
);

/** Deretan uang logam (koin) terang di atas meja. */
export const Koin: React.FC<{ x: number; y: number; n?: number; jarak?: number }> = ({ x, y, n = 5, jarak = 70 }) => (
  <g>{Array.from({ length: n }, (_, i) => <ellipse key={i} cx={x + i * jarak} cy={y} rx={24} ry={9} fill="#8a6c40" stroke="#c9a768" strokeWidth={2} />)}</g>
);

/** Rumah kampung sederhana (pelana), jendela gelap ber-kisi. sisi: 'kiri' | 'kanan' untuk arah atap. */
export const RumahKampung: React.FC<{ x: number; y: number; w: number; h: number; col?: string; jendela?: boolean; atap?: number; jx?: number }> = ({ x, y, w, h, col = INK, jendela = true, atap = 0.45, jx = 0.18 }) => (
  <g transform={`translate(${x} ${y})`} fill={col}>
    <path d={`M ${-w * 0.08} ${-h} L ${w * 0.22} ${-h - h * atap} L ${w * 0.78} ${-h - h * atap} L ${w * 1.08} ${-h} Z`} />
    <rect x={0} y={-h} width={w} height={h} />
    {jendela && <g><rect x={w * jx} y={-h * 0.8} width={w * 0.2} height={h * 0.32} fill="#0a0503" />
      <g stroke={col} strokeWidth={5}><line x1={w * (jx + 0.1)} y1={-h * 0.8} x2={w * (jx + 0.1)} y2={-h * 0.48} /><line x1={w * jx} y1={-h * 0.64} x2={w * (jx + 0.2)} y2={-h * 0.64} /></g></g>}
  </g>
);

/** Meja kayu berlaci (bufet rendah) dengan bingkai laci bergaris terang. buka = tarikan laci (px). */
export const MejaLaci: React.FC<{ x: number; y: number; w: number; h: number; buka?: number; col?: string; garis?: string }> = ({ x, y, w, h, buka = 0, col = INK, garis = '#4a3020' }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-10} y={-h} width={w + 20} height={22} fill={col} />
    <rect x={0} y={-h + 22} width={w} height={h - 40} fill={col} />
    <rect x={10} y={-18} width={20} height={18} fill={col} /><rect x={w - 30} y={-18} width={20} height={18} fill={col} />
    <g transform={`translate(0 ${buka * 0.2})`}><rect x={30} y={-h + 50} width={w - 60} height={h * 0.42} fill="none" stroke={garis} strokeWidth={3} /></g>
    <rect x={30} y={-h + 60 + h * 0.42} width={w - 60} height={h * 0.3} fill="none" stroke={garis} strokeWidth={3} />
  </g>
);

// ----------------------------------------------------------------- kelompok 4: Kurang Selembar
/** Lemari rak (lemari kaca/etalase) dengan mahkota lengkung, rak bersekat, isi opsional lewat children. */
export const LemariRak: React.FC<{ x: number; y: number; w: number; h: number; rak?: number[]; col?: string; children?: React.ReactNode }> = ({ x, y, w, h, rak = [0.4, 0.68], col = INK, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M ${w * 0.25} ${-h} Q ${w * 0.5} ${-h - 46} ${w * 0.75} ${-h} Z`} fill={col} />
    <rect x={-8} y={-h} width={w + 16} height={26} fill={col} />
    <rect x={0} y={-h + 26} width={18} height={h - 26} fill={col} /><rect x={w - 18} y={-h + 26} width={18} height={h - 26} fill={col} />
    {rak.map((f) => <rect key={f} x={0} y={-h + h * f} width={w} height={14} fill={col} />)}
    <rect x={0} y={-h * 0.18} width={w} height={h * 0.18} fill={col} />
    {children}
  </g>
);

/** Barisan toples di rak warung (dua baris atau lebih). */
export const RakToples: React.FC<{ y: number; baris?: number; jarak?: number; col?: string; x0?: number; x1?: number }> = ({ y, baris = 2, jarak = 260, col = INK, x0 = 0, x1 = 1080 }) => (
  <g fill={col}>
    {Array.from({ length: baris }, (_, b) => (
      <g key={b} transform={`translate(0 ${y + b * jarak})`}>
        {Array.from({ length: Math.floor((x1 - x0) / 120) + 1 }, (_, i) => (
          <g key={i} transform={`translate(${x0 + 30 + i * 120} 0)`}>
            <rect x={0} y={-18} width={64} height={14} rx={3} />
            <rect x={4} y={-6} width={56} height={84} rx={6} />
          </g>
        ))}
        <rect x={x0} y={82} width={x1 - x0} height={12} />
      </g>
    ))}
  </g>
);

/** Meja warung/konter dengan laci yang bisa ditarik. */
export const MejaWarung: React.FC<{ x: number; y: number; w: number; h: number; buka?: number; col?: string }> = ({ x, y, w, h, buka = 0, col = INK }) => (
  <g transform={`translate(${x} ${y})`} fill={col}>
    <rect x={-10} y={-h} width={w + 20} height={24} />
    <rect x={0} y={-h + 24} width={w} height={h - 24} />
    {buka > 0 && <g><rect x={w} y={-h + 60} width={buka} height={70} /><rect x={w + buka - 10} y={-h + 60} width={10} height={70} /></g>}
  </g>
);

/** Ember kaleng dengan pegangan. */
export const Ember: React.FC<{ x: number; y: number; s?: number; col?: string }> = ({ x, y, s = 1, col = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -28 -54 L 28 -54 L 22 0 L -22 0 Z" fill={col} />
    <path d="M -26 -54 Q 0 -96 26 -54" stroke={col} strokeWidth={4} fill="none" />
  </g>
);

/** Bangunan setengah jadi: tiang beton dengan besi menjulur, perancah bambu, papan, puing di tanah. */
export const BangunanSetengahJadi: React.FC<{ y: number; col?: string; ember?: boolean }> = ({ y, col = INK, ember = true }) => (
  <g fill={col} stroke={col}>
    <line x1={60} y1={y - 740} x2={1080} y2={y - 740} strokeWidth={8} />
    <line x1={60} y1={y - 80} x2={1080} y2={y - 80} strokeWidth={8} />
    {[80, 460, 920, 990].map((px) => <line key={px} x1={px} y1={y - 760} x2={px} y2={y} strokeWidth={8} />)}
    {[[440, 520], [920, 1000]].map(([a, b], i) => (
      <g key={i}>
        <rect x={a} y={y - 560 + i * 20} width={b - a} height={560 - i * 20} stroke="none" />
        {[0.25, 0.5, 0.75].map((f) => <line key={f} x1={a + (b - a) * f} y1={y - 560 + i * 20} x2={a + (b - a) * f + (f - 0.5) * 20} y2={y - 640 + i * 20} strokeWidth={4} />)}
      </g>
    ))}
    <rect x={600} y={y - 90} width={300} height={10} stroke="none" />
    {ember && <Ember x={780} y={y - 90} s={1.2} col={col} />}
    <path d={`M 0 ${y} ${Array.from({ length: 23 }, (_, i) => `L ${i * 50} ${y - 20 - (i % 3) * 12}`).join(' ')} L 1100 ${y} L 1100 ${y + 600} L 0 ${y + 600} Z`} stroke="none" />
  </g>
);

/** Rumah dua lantai yang sedang dibangun: dinding papan, jendela atas menyala, perancah bambu tipis. */
export const RumahBertingkat: React.FC<{ y: number; col?: string; nyala?: number }> = ({ y, col = INK, nyala = 1 }) => (
  <g>
    <g stroke="#3a2818" strokeWidth={4} opacity={0.6}>
      {[30, 170, 330, 520, 700, 860, 1040].map((px) => <line key={px} x1={px} y1={y - 1560} x2={px} y2={y} />)}
      {[y - 1280, y - 900, y - 520].map((py) => <line key={py} x1={0} y1={py} x2={1080} y2={py} />)}
    </g>
    <g fill={col}>
      {[228, 388, 688, 948].map((px) => <rect key={px} x={px - 18} y={y - 1380} width={36} height={340} />)}
      <path d={`M 0 ${y - 1040} ${Array.from({ length: 22 }, (_, i) => `Q ${i * 50 + 25} ${y - 1060} ${(i + 1) * 50} ${y - 1040}`).join(' ')} L 1080 ${y} L 0 ${y} Z`} />
    </g>
    <rect x={568} y={y - 1000} width={128} height={140} fill="#ffcf80" opacity={0.85 * nyala} />
    <g stroke={col} strokeWidth={8}><line x1={632} y1={y - 1000} x2={632} y2={y - 860} /><line x1={568} y1={y - 930} x2={696} y2={y - 930} /></g>
    <g stroke="#3a2818" strokeWidth={3} opacity={0.7}>
      {Array.from({ length: 16 }, (_, i) => <line key={i} x1={i * 70} y1={y - 840} x2={i * 70} y2={y} />)}
      <rect x={250} y={y - 330} width={180} height={200} fill="none" /><rect x={600} y={y - 330} width={180} height={200} fill="none" />
    </g>
  </g>
);

/** Lemari kaca dua pintu (bingkai kayu, kaca agak terang), mahkota melengkung. */
export const LemariKaca: React.FC<{ x: number; y: number; w: number; h: number; col?: string }> = ({ x, y, w, h, col = INK }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M ${w * 0.2} ${-h} Q ${w * 0.5} ${-h - 40} ${w * 0.8} ${-h} Z`} fill={col} />
    <rect x={-6} y={-h} width={w + 12} height={22} fill={col} />
    <rect x={0} y={-h + 22} width={w} height={h - 22} fill={col} />
    {[0, 1].map((i) => <rect key={i} x={16 + i * (w / 2 - 8)} y={-h + 50} width={w / 2 - 24} height={h * 0.52} fill="#b98a4a" opacity={0.28} stroke="#4a3020" strokeWidth={4} />)}
    <rect x={16} y={-h * 0.36} width={w - 32} height={h * 0.2} fill="none" stroke="#4a3020" strokeWidth={4} />
  </g>
);

/** Tumpukan uang kertas (gepok) mendatar. */
export const TumpukanUang: React.FC<{ x: number; y: number; w?: number; n?: number; col?: string }> = ({ x, y, w = 300, n = 5, col = INK }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: n }, (_, i) => <rect key={i} x={(i % 2) * 6} y={-14 * (i + 1)} width={w} height={11} rx={2} fill={col} stroke="#4a3020" strokeWidth={1.5} />)}
  </g>
);

/** Lembaran uang beterbangan (melayang pelan). */
export const UangTerbang: React.FC<{ x: number; y: number; w: number; h: number; t: number; n?: number; warna?: string }> = ({ x, y, w, h, t, n = 12, warna = '#a7b2c2' }) => {
  const r = acak(n * 13);
  return (
    <g>{Array.from({ length: n }, (_, i) => {
      const px = x + r() * w, py = y + r() * h, a = r() * 360 + t * (20 + r() * 30), ky = Math.sin(t * 1.3 + i) * 10;
      return <rect key={i} x={px - 18} y={py + ky - 6} width={36} height={12} fill={warna} opacity={0.55} transform={`rotate(${a} ${px} ${py + ky})`} />;
    })}</g>
  );
};

/** Hantu tembus pandang (Pak Wiryo biru): tokoh dibuat transparan, kabur pelan, makin bawah makin larut ke kabut. */
export const HantuTembus: React.FC<{ id: string; y0: number; y1: number; o?: number; kabur?: number; children: React.ReactNode }> = ({ id, y0, y1, o = 0.55, kabur = 2, children }) => (
  <g opacity={o}>
    <defs>
      <linearGradient id={`${id}-m`} x1="0" y1={y0} x2="0" y2={y1} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#fff" /><stop offset="0.6" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      <mask id={`${id}-mk`}><rect x={-2000} y={-2000} width={5000} height={5000} fill={`url(#${id}-m)`} /></mask>
      <filter id={`${id}-f`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={kabur} /></filter>
    </defs>
    <g mask={`url(#${id}-mk)`} filter={`url(#${id}-f)`}>{children}</g>
  </g>
);

// ----------------------------------------------------------------- kelompok 6
/** Rumah papan malam (Kurang Selembar): atap pelana menjorok, dinding papan tegak, jendela berjeruji menyala. */
export const RumahPapan: React.FC<{ id: string; x: number; y: number; w: number; h: number; atap?: number; nyala?: number; jendela?: [number, number, number, number]; col?: string; garis?: string }> = ({ id, x, y, w, h, atap = 380, nyala = 1, jendela = [0.5, 0.42, 0.24, 0.2], col = '#1a0e08', garis = '#3a2616' }) => {
  const [jx, jy, jw, jh] = jendela;
  return (
    <g transform={`translate(${x} ${y})`}>
      {nyala > 0 && <Glow id={id} x={w * (jx + jw / 2)} y={-h * (1 - jy) + h * jh / 2} r={w * 0.5} o={0.25 * nyala} />}
      <path d={`M ${-w * 0.06} ${-h} L ${w * 0.2} ${-h - atap} L ${w * 0.8} ${-h - atap} L ${w * 1.06} ${-h} Z`} fill={col} />
      {Array.from({ length: 7 }, (_, i) => <line key={`a${i}`} x1={w * 0.2 + i * w * 0.1} y1={-h - atap} x2={w * 0.06 + i * w * 0.15 - w * 0.06} y2={-h} stroke={garis} strokeWidth={2} opacity={0.5} />)}
      <rect x={0} y={-h} width={w} height={h} fill={col} />
      {Array.from({ length: Math.floor(w / 46) }, (_, i) => <line key={i} x1={i * 46 + 23} y1={-h} x2={i * 46 + 23} y2={0} stroke={garis} strokeWidth={2.4} opacity={0.6} />)}
      <rect x={w * jx} y={-h * (1 - jy)} width={w * jw} height={h * jh} fill="#ffcf85" opacity={0.85 * nyala} />
      {[1, 2, 3].map((i) => <rect key={i} x={w * jx + (w * jw / 4) * i - 5} y={-h * (1 - jy)} width={10} height={h * jh} fill={col} />)}
      <rect x={w * jx - 10} y={-h * (1 - jy) - 10} width={w * jw + 20} height={h * jh + 20} fill="none" stroke={col} strokeWidth={10} />
    </g>
  );
};

/** Gulungan kain bertumpuk. */
export const GulunganKain: React.FC<{ x: number; y: number; s?: number; n?: number; col?: string }> = ({ x, y, s = 1, n = 3, col = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={col}>
    {Array.from({ length: n }, (_, i) => {
      const yy = -40 - i * 70 + (i === n - 1 ? 0 : 0), ww = 340 - i * 20;
      return <g key={i}><rect x={0} y={yy - 32} width={ww} height={64} rx={32} /><ellipse cx={ww - 32} cy={yy} rx={20} ry={30} fill="#3a2414" /></g>;
    })}
  </g>
);

/** Lampu tempel kecil pada tiang (lampu tembok sederhana). */
export const LampuTiang: React.FC<{ id: string; x: number; y: number; s?: number; t: number }> = ({ id, x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Glow id={id} x={0} y={0} r={180} o={0.35 * (1 + Math.sin(t * 19) * 0.04)} />
    <rect x={-10} y={-22} width={20} height={34} rx={6} fill="#ffd690" opacity={0.85} />
    <rect x={-14} y={12} width={28} height={8} fill={INK} /><rect x={-12} y={-30} width={24} height={8} fill={INK} />
  </g>
);

/** Tali jemuran di antara dua tiang dengan pakaian putih (kaos, celana, kain, popok). */
export const Jemuran: React.FC<{
  x1: number; x2: number; y: number; atas: number; kendur?: number; s?: number; t?: number;
  isi: { x: number; jenis: 'kaos' | 'celana' | 'kain' | 'popok'; s?: number }[]; tiang?: boolean;
}> = ({ x1, x2, y, atas, kendur = 14, s = 1, t = 0, isi, tiang = true }) => {
  const tali = (x: number) => { const u = (x - x1) / (x2 - x1); return atas + 4 * kendur * u * (1 - u); };
  return (
    <g>
      {tiang && <g fill={INK}><rect x={x1 - 6} y={atas - 14} width={12} height={y - atas + 14} /><rect x={x2 - 6} y={atas - 14} width={12} height={y - atas + 14} /></g>}
      <path d={`M ${x1} ${atas} Q ${(x1 + x2) / 2} ${atas + kendur * 2} ${x2} ${atas}`} stroke={INK} strokeWidth={3.5} fill="none" />
      {isi.map((b, i) => {
        const k = (b.s ?? 1) * s, gy = tali(b.x), sw = Math.sin(t * 1.3 + i * 1.7) * 2;
        const c = '#f1e8d6', g = '#c9bda5';
        return (
          <g key={i} transform={`translate(${b.x} ${gy}) rotate(${sw}) scale(${k})`}>
            {b.jenis === 'kaos' && <path d="M -15 0 L -28 9 L -21 20 L -12 15 L -12 40 L 12 40 L 12 15 L 21 20 L 28 9 L 15 0 L 6 0 Q 0 6 -6 0 Z" fill={c} />}
            {b.jenis === 'celana' && <path d="M -14 0 L 14 0 L 16 32 L 4 32 L 0 14 L -4 32 L -16 32 Z" fill={c} />}
            {b.jenis === 'kain' && <g><rect x={-22} y={0} width={44} height={48} fill={c} /><path d="M -22 14 L 22 14 M -22 30 L 22 30" stroke={g} strokeWidth={2} /></g>}
            {b.jenis === 'popok' && <path d="M -16 0 L 16 0 L 12 22 Q 0 30 -12 22 Z" fill={c} />}
            <rect x={-3} y={-4} width={6} height={8} fill={INK} />
          </g>
        );
      })}
    </g>
  );
};

/** Bunga kamboja: lima kelopak pucat dengan pusat kekuningan. */
export const BungaKamboja: React.FC<{ x: number; y: number; s?: number; rot?: number; col?: string }> = ({ x, y, s = 1, rot = 0, col = '#5a3a22' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {[0, 72, 144, 216, 288].map((a) => <path key={a} transform={`rotate(${a})`} d="M 0 0 C 6 -6 10 -16 4 -22 C -2 -20 -6 -10 0 0 Z" fill={col} />)}
    <circle r={3.5} fill="#8a6234" />
  </g>
);

/** Jejak bau/asap tipis berliku dari satu titik ke titik lain (misal bau kamboja dari jendela). */
export const JejakBau: React.FC<{ id: string; dari: [number, number]; ke: [number, number]; t: number; o?: number; col?: string }> = ({ id, dari, ke, t, o = 0.45, col = '#2a160a' }) => {
  const [ax, ay] = dari, [bx, by] = ke;
  const lines = [0, 1, 2].map((i) => {
    const w = Math.sin(t * 1.5 + i) * 10;
    return `M ${ax} ${ay + i * 8} C ${ax + (bx - ax) * 0.3} ${ay - 30 + w} ${ax + (bx - ax) * 0.7} ${by + 30 - w} ${bx} ${by + i * 6}`;
  });
  return (
    <Kabur id={id} kuat={2.5}>
      <g fill="none" stroke={col} strokeLinecap="round" opacity={o}>{lines.map((d, i) => <path key={i} d={d} strokeWidth={5 - i * 1.2} />)}</g>
    </Kabur>
  );
};
