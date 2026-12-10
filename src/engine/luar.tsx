import React from 'react';
import { Glow, H, INK, W } from './kit';

/**
 * Latar luar berlapis dengan paralaks.
 * Lapisan jauh berwarna lebih pucat (kabut udara), lapisan dekat gelap pekat.
 * Pakai <Lapis k={...} pan={...}>: k = 0 (langit, diam) .. 1 (tanah tempat tokoh) .. >1 (benda paling depan).
 */

export const TANAH = 1250; // garis tanah bawaan untuk latar siap pakai

// acak berbenih
export const acak = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

/** Geser lapisan menurut paralaks. pan = geseran kamera (px), k = kedalaman. */
export const Lapis: React.FC<{ k: number; pan: number; panY?: number; children: React.ReactNode }> = ({ k, pan, panY = 0, children }) => (
  <g transform={`translate(${-pan * k} ${-panY * k})`}>{children}</g>
);

export type Suasana = 'senja' | 'malam' | 'subuh';
const LANGIT: Record<Suasana, string[]> = {
  senja: ['#2a1408', '#7a3c14', '#d98a3c', '#f2c070'],
  malam: ['#07040a', '#1a0f0c', '#5a3016', '#b8732e'],
  subuh: ['#0e0c14', '#2e2028', '#8a5a34', '#d9a060'],
};
/** warna lapisan menurut jarak (0 dekat .. 1 jauh) */
export const warnaJarak = (suasana: Suasana, jauh: number) => {
  const far = { senja: [168, 88, 36], malam: [140, 80, 34], subuh: [150, 98, 60] }[suasana];
  const near = [23, 12, 6];
  const c = near.map((v, i) => Math.round(v + (far[i] - v) * jauh));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

export const Langit: React.FC<{ id: string; suasana: Suasana; cakrawala?: number; bulan?: { x: number; y: number; r?: number }; bintang?: boolean }> = ({ id, suasana, cakrawala = 1150, bulan, bintang }) => {
  const c = LANGIT[suasana];
  const r = acak(7);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2={cakrawala} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={c[0]} /><stop offset="0.45" stopColor={c[1]} /><stop offset="0.85" stopColor={c[2]} /><stop offset="1" stopColor={c[3]} />
        </linearGradient>
      </defs>
      <rect x={-2000} y={-500} width={W + 4000} height={H + 1000} fill={`url(#${id}-sky)`} />
      {bintang && Array.from({ length: 70 }, (_, i) => <circle key={i} cx={r() * W * 2.4 - W * 0.7} cy={r() * cakrawala * 0.55} r={r() * 1.8 + 0.4} fill="#f6e7c8" opacity={0.25 + r() * 0.5} />)}
      {bulan && (
        <>
          <Glow id={`${id}-bg`} x={bulan.x} y={bulan.y} r={(bulan.r ?? 46) * 7} o={0.28} c="#f6d9a6" />
          <circle cx={bulan.x} cy={bulan.y} r={bulan.r ?? 46} fill="#f7e6c2" />
          <circle cx={bulan.x - (bulan.r ?? 46) * 0.3} cy={bulan.y - (bulan.r ?? 46) * 0.2} r={(bulan.r ?? 46) * 0.18} fill="#e3cfa6" opacity={0.6} />
        </>
      )}
    </g>
  );
};

/** Punggung gunung/bukit sejajar layar. */
export const Gunung: React.FC<{ y: number; tinggi?: number; col: string; seed?: number }> = ({ y, tinggi = 260, col, seed = 3 }) => {
  const r = acak(seed);
  const pts: string[] = [];
  let h = tinggi * 0.5;
  for (let x = -1400; x <= W + 1400; x += 60) {
    h = Math.max(tinggi * 0.15, Math.min(tinggi, h + (r() - 0.5) * tinggi * 0.35));
    pts.push(`${x} ${y - h}`);
  }
  return <path d={`M -1400 ${H + 400} L ${pts.join(' L ')} L ${W + 1400} ${H + 400} Z`} fill={col} />;
};

/** Barisan pucuk pohon (hutan jauh/tengah). */
export const BarisPohon: React.FC<{ y: number; tinggi?: number; col: string; seed?: number; rapat?: number }> = ({ y, tinggi = 160, col, seed = 5, rapat = 70 }) => {
  const r = acak(seed);
  const el: React.ReactNode[] = [];
  for (let x = -1400; x <= W + 1400; x += rapat * (0.6 + r() * 0.8)) {
    const h = tinggi * (0.55 + r() * 0.6), w = h * (0.35 + r() * 0.25);
    el.push(<ellipse key={`a${x}`} cx={x} cy={y - h * 0.62} rx={w} ry={h * 0.48} />);
    el.push(<ellipse key={`b${x}`} cx={x + w * 0.5} cy={y - h * 0.45} rx={w * 0.8} ry={h * 0.36} />);
    if (r() > 0.6) el.push(<path key={`c${x}`} d={`M ${x - 4} ${y} L ${x - 3} ${y - h * 0.4} L ${x + 3} ${y - h * 0.4} L ${x + 4} ${y} Z`} />);
  }
  return <g fill={col}><rect x={-1400} y={y - 4} width={W + 2800} height={H} />{el}</g>;
};

/** Pohon beringin besar dengan akar gantung yang bergoyang. */
export const Beringin: React.FC<{ x: number; y: number; s?: number; t: number; col?: string }> = ({ x, y, s = 1, t, col = INK }) => {
  const r = acak(11);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={col} stroke={col}>
      <path d="M -60 0 C -50 -120 -40 -260 -30 -360 L 30 -360 C 40 -260 60 -120 80 0 Z" stroke="none" />
      <path d="M -60 0 C -90 -10 -130 -4 -160 4 M 80 0 C 110 -8 150 0 190 6" strokeWidth={18} fill="none" />
      {[[-20, -330, -240, -470], [10, -340, 230, -480], [0, -350, -40, -560], [5, -350, 120, -560]].map(([a, b, c, d], i) => (
        <path key={i} d={`M ${a} ${b} Q ${(a + c) / 2} ${b - 80} ${c} ${d}`} strokeWidth={22 - i * 3} fill="none" strokeLinecap="round" />
      ))}
      {Array.from({ length: 16 }, (_, i) => {
        const cx = -330 + r() * 660, cy = -470 - r() * 200, rx = 90 + r() * 90;
        return <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={rx * 0.62} stroke="none" />;
      })}
      {Array.from({ length: 22 }, (_, i) => {
        const ax = -300 + i * 28 + r() * 10, ay = -400 - r() * 60, len = 120 + r() * 230;
        const sw = Math.sin(t * 0.9 + i) * 8;
        return <path key={`r${i}`} d={`M ${ax} ${ay} Q ${ax + sw} ${ay + len * 0.5} ${ax + sw * 1.6} ${ay + len}`} strokeWidth={2.4} fill="none" opacity={0.9} />;
      })}
    </g>
  );
};

/** Pohon kelapa. */
export const Kelapa: React.FC<{ x: number; y: number; s?: number; t: number; col?: string; lengkung?: number }> = ({ x, y, s = 1, t, col = INK, lengkung = 60 }) => {
  const sw = Math.sin(t * 1.1 + x) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={col} stroke={col}>
      <path d={`M -10 0 Q ${lengkung} -260 ${lengkung * 0.6} -520 L ${lengkung * 0.6 + 12} -520 Q ${lengkung + 14} -260 10 0 Z`} stroke="none" />
      <g transform={`translate(${lengkung * 0.6 + 6} -522)`}>
        {[-160, -125, -90, -55, -20, 15, 50, 160, 195].map((a, i) => (
          <path key={i} transform={`rotate(${a + sw})`} d="M 0 0 Q 70 -30 150 10 Q 70 -14 0 6 Z" stroke="none" />
        ))}
        <circle r={12} stroke="none" />
      </g>
    </g>
  );
};

/** Rumpun bambu. */
export const Bambu: React.FC<{ x: number; y: number; s?: number; t: number; col?: string; seed?: number }> = ({ x, y, s = 1, t, col = INK, seed = 2 }) => {
  const r = acak(seed);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={col} fill={col}>
      {Array.from({ length: 9 }, (_, i) => {
        const bx = -60 + i * 15 + r() * 8, top = -500 - r() * 260, lean = (i - 4) * 22 + Math.sin(t * 0.8 + i) * 10;
        return (
          <g key={i}>
            <path d={`M ${bx} 0 Q ${bx + lean * 0.3} ${top * 0.5} ${bx + lean} ${top}`} strokeWidth={6} fill="none" />
            {Array.from({ length: 6 }, (_, j) => {
              const f = 0.45 + j * 0.1, px = bx + lean * f * f, py = top * f;
              return <path key={j} d={`M ${px} ${py} q ${(j % 2 ? 1 : -1) * 40} 4 ${(j % 2 ? 1 : -1) * 70} 26 q ${(j % 2 ? -1 : 1) * 30} -18 ${(j % 2 ? -1 : 1) * 70} -26 Z`} stroke="none" />;
            })}
          </g>
        );
      })}
    </g>
  );
};

/** Rumah kecil di kejauhan, jendela bisa menyala. */
export const RumahJauh: React.FC<{ id: string; x: number; y: number; s?: number; col?: string; nyala?: number }> = ({ id, x, y, s = 1, col = INK, nyala = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {nyala > 0 && <Glow id={id} x={40} y={-60} r={110} o={0.35 * nyala} />}
    <path d="M -80 -100 L 0 -170 L 160 -170 L 230 -100 Z" fill={col} />
    <rect x={-60} y={-100} width={270} height={100} fill={col} />
    <rect x={20} y={-75} width={34} height={38} fill="#ffc86e" opacity={0.85 * nyala} />
    <rect x={110} y={-70} width={40} height={70} fill="#0a0503" opacity={0.6} />
  </g>
);

/** Tiang listrik kayu; pasang beberapa lalu sambung dengan <Kabel>. */
export const TiangListrik: React.FC<{ x: number; y: number; s?: number; col?: string }> = ({ x, y, s = 1, col = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={col}>
    <rect x={-6} y={-620} width={12} height={620} />
    <rect x={-60} y={-600} width={120} height={8} />
    {[-52, -22, 22, 52].map((d) => <rect key={d} x={d - 3} y={-612} width={6} height={12} />)}
  </g>
);
export const Kabel: React.FC<{ dari: [number, number]; ke: [number, number]; kendur?: number; col?: string }> = ({ dari, ke, kendur = 60, col = INK }) => (
  <g stroke={col} strokeWidth={2} fill="none">
    {[-52, -22, 22, 52].map((d) => (
      <path key={d} d={`M ${dari[0] + d} ${dari[1]} Q ${(dari[0] + ke[0]) / 2} ${(dari[1] + ke[1]) / 2 + kendur} ${ke[0] + d} ${ke[1]}`} />
    ))}
  </g>
);

/** Pagar bambu sepanjang w. */
export const PagarBambu: React.FC<{ x: number; y: number; w: number; s?: number; col?: string }> = ({ x, y, w, s = 1, col = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={col}>
    {Array.from({ length: Math.floor(w / 26) }, (_, i) => <path key={i} d={`M ${i * 26} 0 L ${i * 26} ${-120 - (i % 3) * 8} L ${i * 26 + 8} ${-128 - (i % 3) * 8} L ${i * 26 + 12} 0 Z`} />)}
    <rect x={-6} y={-96} width={w + 10} height={8} /><rect x={-6} y={-46} width={w + 10} height={8} />
  </g>
);

/** Batu nisan. jenis: 0 bulat, 1 runcing, 2 kayu, 3 bersongkok. */
export const Nisan: React.FC<{ x: number; y: number; s?: number; jenis?: number; col?: string; miring?: number }> = ({ x, y, s = 1, jenis = 0, col = INK, miring = 0 }) => {
  const d = [
    'M -20 0 L -20 -60 Q -20 -86 0 -86 Q 20 -86 20 -60 L 20 0 Z',
    'M -18 0 L -18 -64 L 0 -96 L 18 -64 L 18 0 Z',
    'M -8 0 L -8 -70 L -26 -70 L -26 -80 L -8 -80 L -8 -96 L 8 -96 L 8 -80 L 26 -80 L 26 -70 L 8 -70 L 8 0 Z',
    'M -18 0 L -18 -58 Q -24 -64 -14 -70 L -10 -84 Q 0 -98 10 -84 L 14 -70 Q 24 -64 18 -58 L 18 0 Z',
  ][jenis % 4];
  return (
    <g transform={`translate(${x} ${y}) rotate(${miring}) scale(${s})`} fill={col}>
      <path d={d} />
      <path d="M -60 0 Q 0 -26 60 0 Z" />
    </g>
  );
};

/** Pohon kamboja (meranggas) dengan bunga putih kecil. */
export const Kamboja: React.FC<{ x: number; y: number; s?: number; t: number; col?: string; bunga?: number }> = ({ x, y, s = 1, t, col = INK, bunga = 1 }) => {
  const r = acak(21);
  const cab: [number, number, number, number, number][] = [[0, 0, -10, -180, 26], [-10, -180, -120, -300, 16], [-10, -180, 60, -320, 16], [-120, -300, -200, -360, 10], [-120, -300, -90, -420, 10], [60, -320, 150, -380, 10], [60, -320, 30, -440, 10]];
  const ujung = cab.slice(3).map((c) => [c[2], c[3]]);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g stroke={col} strokeLinecap="round" fill="none">
        {cab.map(([a, b, c, d, w], i) => <path key={i} d={`M ${a} ${b} Q ${(a + c) / 2 + 20} ${(b + d) / 2} ${c} ${d}`} strokeWidth={w} />)}
      </g>
      {ujung.map(([ux, uy], i) => (
        <g key={i} transform={`translate(${ux} ${uy}) rotate(${Math.sin(t + i) * 4})`}>
          {Array.from({ length: 6 }, (_, j) => <ellipse key={j} cx={Math.cos(j) * 30} cy={Math.sin(j) * 14 - 8} rx={24} ry={8} transform={`rotate(${j * 60} ${Math.cos(j) * 30} ${Math.sin(j) * 14 - 8})`} fill={col} />)}
          {Array.from({ length: 4 }, (_, j) => <circle key={`b${j}`} cx={(r() - 0.5) * 50} cy={(r() - 0.5) * 30 - 10} r={4} fill="#f4ead6" opacity={0.85 * bunga} />)}
        </g>
      ))}
    </g>
  );
};

/** Sumur tua dengan atap, katrol, tali dan timba. */
export const Sumur: React.FC<{ x: number; y: number; s?: number; t?: number; col?: string; timba?: number }> = ({ x, y, s = 1, t = 0, col = INK, timba = 0.4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={col} stroke={col}>
    <path d="M -110 0 L -110 -110 Q 0 -130 110 -110 L 110 0 Z" stroke="none" />
    <ellipse cx={0} cy={-112} rx={112} ry={16} stroke="none" />
    <rect x={-100} y={-330} width={12} height={220} stroke="none" /><rect x={88} y={-330} width={12} height={220} stroke="none" />
    <path d="M -140 -320 L 0 -400 L 140 -320 Z" stroke="none" />
    <circle cx={0} cy={-300} r={16} stroke="none" />
    <line x1={0} y1={-300} x2={Math.sin(t) * 3} y2={-300 + 140 + timba * 60} strokeWidth={2.5} />
    <path d={`M ${-18 + Math.sin(t) * 3} ${-160 + timba * 60} L ${18 + Math.sin(t) * 3} ${-160 + timba * 60} L ${14 + Math.sin(t) * 3} ${-130 + timba * 60} L ${-14 + Math.sin(t) * 3} ${-130 + timba * 60} Z`} stroke="none" />
  </g>
);

/** Langgar/surau kecil dengan atap tumpang dan jendela menyala. */
export const Langgar: React.FC<{ id: string; x: number; y: number; s?: number; col?: string; nyala?: number }> = ({ id, x, y, s = 1, col = INK, nyala = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {nyala > 0 && <Glow id={id} x={0} y={-90} r={220} o={0.3 * nyala} />}
    <g fill={col}>
      <rect x={-150} y={-170} width={300} height={170} />
      <path d="M -200 -160 L -90 -250 L 90 -250 L 200 -160 Z" />
      <path d="M -110 -245 L -40 -320 L 40 -320 L 110 -245 Z" />
      <path d="M -6 -320 L -6 -370 L 6 -370 L 6 -320 Z" /><circle cx={0} cy={-376} r={9} />
      <rect x={-170} y={-8} width={340} height={8} />
    </g>
    {[-100, -40, 40, 100].map((wx) => <path key={wx} d={`M ${wx - 18} -50 L ${wx - 18} -110 Q ${wx} -130 ${wx + 18} -110 L ${wx + 18} -50 Z`} fill="#ffc96e" opacity={0.85 * nyala} />)}
  </g>
);

/** Gubuk panggung di sawah. */
export const Gubuk: React.FC<{ x: number; y: number; s?: number; col?: string }> = ({ x, y, s = 1, col = INK }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={col}>
    {[-90, -30, 30, 90].map((px) => <rect key={px} x={px - 5} y={-180} width={10} height={180} />)}
    <rect x={-110} y={-90} width={220} height={14} />
    <path d="M -150 -170 L 0 -290 L 150 -170 Z" />
    <rect x={-100} y={-180} width={200} height={12} />
  </g>
);

/** Petak sawah: pematang berlapis sampai cakrawala, kilau air memantulkan langit. */
export const Sawah: React.FC<{ y0: number; y1: number; suasana: Suasana; t: number }> = ({ y0, y1, suasana, t }) => {
  const rows = 9;
  return (
    <g>
      {Array.from({ length: rows }, (_, i) => {
        const f = i / (rows - 1); // 0 jauh .. 1 dekat
        const yy = y0 + (y1 - y0) * f * f;
        const col = warnaJarak(suasana, 0.75 - f * 0.75);
        return (
          <g key={i}>
            <rect x={-1400} y={yy} width={W + 2800} height={(y1 - y0) * 0.3} fill={col} />
            <rect x={-1400} y={yy + 4 + f * 6} width={W + 2800} height={2 + f * 5} fill="#e8b46c" opacity={0.18 + 0.05 * Math.sin(t * 1.5 + i)} />
          </g>
        );
      })}
    </g>
  );
};

/** Jalan tanah yang menyempit ke kejauhan. */
export const JalanTanah: React.FC<{ y0: number; y1: number; cx?: number; col?: string }> = ({ y0, y1, cx = W / 2, col = '#2c1a0e' }) => (
  <path d={`M ${cx - 30} ${y0} L ${cx + 30} ${y0} L ${cx + 520} ${y1} L ${cx - 520} ${y1} Z`} fill={col} opacity={0.35} />
);

/** Semak dan ilalang paling depan (bergoyang). */
export const Semak: React.FC<{ x: number; y: number; s?: number; t: number; col?: string; seed?: number; lebar?: number }> = ({ x, y, s = 1, t, col = INK, seed = 9, lebar = 360 }) => {
  const r = acak(seed);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={col}>
      {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={-lebar / 2 + r() * lebar} cy={-20 - r() * 30} rx={50 + r() * 50} ry={34 + r() * 30} />)}
      {Array.from({ length: 26 }, (_, i) => {
        const bx = -lebar / 2 + r() * lebar, h = 90 + r() * 150, sw = Math.sin(t * 1.4 + i * 0.7) * 12;
        return <path key={`g${i}`} d={`M ${bx - 4} 0 Q ${bx + sw * 0.5} ${-h * 0.5} ${bx + sw} ${-h} Q ${bx + sw * 0.5 + 2} ${-h * 0.5} ${bx + 4} 0 Z`} />;
      })}
    </g>
  );
};

/** Pita kabut yang bergerak pelan. */
export const Kabut: React.FC<{ id: string; y: number; t: number; o?: number; tebal?: number; col?: string }> = ({ id, y, t, o = 0.25, tebal = 120, col = '#d8b282' }) => (
  <g opacity={o}>
    <defs><filter id={id} x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation={tebal * 0.35} /></filter></defs>
    <g filter={`url(#${id})`} fill={col}>
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={((t * 18 + i * 420) % 1900) - 400} cy={y + Math.sin(i * 2) * tebal * 0.2} rx={460} ry={tebal * 0.4} />)}
    </g>
  </g>
);

/** Tanah tempat tokoh berpijak. */
export const Tanah: React.FC<{ y: number; col?: string }> = ({ y, col = '#1b0d07' }) => {
  const gid = `tanah-${Math.round(y)}-${col.replace(/[^a-z0-9]/gi, '')}`;
  return (
  <g>
    <defs>
      <linearGradient id={gid} x1="0" y1={y} x2="0" y2={H} gradientUnits="userSpaceOnUse"><stop offset="0" stopColor={col} /><stop offset="1" stopColor="#040201" /></linearGradient>
    </defs>
    <rect x={-1400} y={y} width={W + 2800} height={H} fill={`url(#${gid})`} />
  </g>
  );
};

// ----------------------------------------------------------------- latar siap pakai
// Tokoh diletakkan di atas lapisan tanah (y = TANAH), lalu <LatarXxxDepan> digambar sesudah tokoh.
type LP = { id: string; t: number; pan?: number; suasana?: Suasana };

export const LatarDesa: React.FC<LP> = ({ id, t, pan = 0, suasana = 'malam' }) => (
  <g>
    <Langit id={id} suasana={suasana} bulan={suasana === 'malam' ? { x: 780 - pan * 0.02, y: 330 } : undefined} bintang={suasana === 'malam'} />
    <Lapis k={0.08} pan={pan}><Gunung y={1000} tinggi={240} col={warnaJarak(suasana, 0.92)} seed={4} /></Lapis>
    <Lapis k={0.2} pan={pan}><BarisPohon y={1080} tinggi={170} col={warnaJarak(suasana, 0.75)} seed={8} /></Lapis>
    <Kabut id={`${id}-k1`} y={1060} t={t} o={suasana === 'malam' ? 0.12 : 0.2} />
    <Lapis k={0.45} pan={pan}>
      <g>
        <RumahJauh id={`${id}-r1`} x={-120} y={1150} s={0.9} col={warnaJarak(suasana, 0.5)} nyala={1} />
        <Kelapa x={260} y={1150} s={0.7} t={t} col={warnaJarak(suasana, 0.5)} />
        <RumahJauh id={`${id}-r2`} x={620} y={1150} s={0.75} col={warnaJarak(suasana, 0.5)} nyala={0.6} />
        <Bambu x={1100} y={1150} s={0.7} t={t} col={warnaJarak(suasana, 0.5)} />
        <Tanah y={1148} col={warnaJarak(suasana, 0.45)} />
      </g>
    </Lapis>
    <Lapis k={0.75} pan={pan}>
      <TiangListrik x={-40} y={1200} col={warnaJarak(suasana, 0.22)} />
      <TiangListrik x={900} y={1200} col={warnaJarak(suasana, 0.22)} />
      <Kabel dari={[-40, 600]} ke={[900, 600]} col={warnaJarak(suasana, 0.22)} />
      <PagarBambu x={120} y={1210} w={560} s={0.9} col={warnaJarak(suasana, 0.22)} />
    </Lapis>
    <Lapis k={1} pan={pan}><Tanah y={TANAH} /><JalanTanah y0={TANAH} y1={H} /></Lapis>
  </g>
);

export const LatarHutan: React.FC<LP> = ({ id, t, pan = 0, suasana = 'malam' }) => (
  <g>
    <Langit id={id} suasana={suasana} bulan={{ x: 300 - pan * 0.02, y: 380, r: 40 }} />
    <Lapis k={0.1} pan={pan}><BarisPohon y={1000} tinggi={260} col={warnaJarak(suasana, 0.9)} seed={2} rapat={60} /></Lapis>
    <Kabut id={`${id}-k1`} y={980} t={t} o={0.22} tebal={160} />
    <Lapis k={0.3} pan={pan}><BarisPohon y={1100} tinggi={420} col={warnaJarak(suasana, 0.65)} seed={12} rapat={110} /></Lapis>
    <Lapis k={0.6} pan={pan}>
      <Beringin x={-80} y={1200} s={0.9} t={t} col={warnaJarak(suasana, 0.3)} />
      <Bambu x={760} y={1200} s={1} t={t} col={warnaJarak(suasana, 0.3)} />
    </Lapis>
    <Kabut id={`${id}-k2`} y={1180} t={t + 20} o={0.16} />
    <Lapis k={1} pan={pan}><Tanah y={TANAH} /></Lapis>
  </g>
);

export const LatarMakam: React.FC<LP> = ({ id, t, pan = 0, suasana = 'malam' }) => (
  <g>
    <Langit id={id} suasana={suasana} bulan={{ x: 820 - pan * 0.02, y: 300, r: 52 }} bintang />
    <Lapis k={0.12} pan={pan}><BarisPohon y={1060} tinggi={200} col={warnaJarak(suasana, 0.85)} seed={31} /></Lapis>
    <Lapis k={0.35} pan={pan}>
      <Langgar id={`${id}-lg`} x={-60} y={1130} s={0.55} col={warnaJarak(suasana, 0.6)} nyala={0.8} />
      {Array.from({ length: 10 }, (_, i) => <Nisan key={i} x={200 + i * 90} y={1140} s={0.5} jenis={i} col={warnaJarak(suasana, 0.6)} miring={(i % 3 - 1) * 4} />)}
      <Tanah y={1138} col={warnaJarak(suasana, 0.55)} />
    </Lapis>
    <Kabut id={`${id}-k1`} y={1130} t={t} o={0.3} />
    <Lapis k={0.7} pan={pan}>
      <Kamboja x={760} y={1200} s={1.1} t={t} col={warnaJarak(suasana, 0.2)} />
      {[80, 250, 420].map((nx, i) => <Nisan key={nx} x={nx} y={1200} s={0.9} jenis={i + 1} col={warnaJarak(suasana, 0.2)} miring={(i - 1) * 5} />)}
      <Tanah y={1198} col={warnaJarak(suasana, 0.2)} />
    </Lapis>
    <Lapis k={1} pan={pan}><Tanah y={TANAH} /></Lapis>
  </g>
);

export const LatarSawah: React.FC<LP> = ({ id, t, pan = 0, suasana = 'senja' }) => (
  <g>
    <Langit id={id} suasana={suasana} cakrawala={1000} bulan={suasana === 'malam' ? { x: 700, y: 360 } : undefined} />
    {suasana !== 'malam' && <Glow id={`${id}-mh`} x={540 - pan * 0.02} y={980} r={520} o={0.45} c="#ffcf85" />}
    <Lapis k={0.06} pan={pan}><Gunung y={1000} tinggi={300} col={warnaJarak(suasana, 0.9)} seed={9} /></Lapis>
    <Lapis k={0.15} pan={pan}><BarisPohon y={1010} tinggi={90} col={warnaJarak(suasana, 0.8)} seed={14} rapat={50} /></Lapis>
    <Sawah y0={1008} y1={TANAH} suasana={suasana} t={t} />
    <Lapis k={0.45} pan={pan}>
      <Gubuk x={760} y={1110} s={0.55} col={warnaJarak(suasana, 0.55)} />
      <Kelapa x={140} y={1110} s={0.6} t={t} col={warnaJarak(suasana, 0.55)} lengkung={-50} />
      <Kelapa x={220} y={1112} s={0.5} t={t + 1} col={warnaJarak(suasana, 0.55)} />
    </Lapis>
    <Lapis k={1} pan={pan}><Tanah y={TANAH} col="#1d0f07" /></Lapis>
  </g>
);

/** Lapisan paling depan (digambar SESUDAH tokoh): semak/ilalang gelap di tepi bawah. */
export const LatarDepan: React.FC<{ t: number; pan?: number; kiri?: boolean; kanan?: boolean }> = ({ t, pan = 0, kiri = true, kanan = true }) => (
  <Lapis k={1.35} pan={pan}>
    {kiri && <Semak x={40} y={TANAH + 70} s={1.2} t={t} seed={3} />}
    {kanan && <Semak x={1080} y={TANAH + 80} s={1.35} t={t} seed={6} />}
  </Lapis>
);
