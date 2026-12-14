import React from 'react';
import { Glow, HITAM, INK, Pose } from './kit';

/**
 * Aset baru gelombang kedua (tidak mengubah aset lama):
 * - hidup(): kepala & badan selalu bergerak halus (menoleh kecil, napas) untuk semua tokoh
 * - Gardu: pos ronda kayu dengan kentongan berayun dan teplok gantung
 * - KainGantung: kain/sarung dijemur yang bergoyang pelan
 * - Tekstur: serat kayu / anyaman / noda lembap sebagai lapisan di atas dinding
 */

/** Tambahkan gerak hidup ke pose diam: kepala menoleh & mengangguk kecil, badan bernapas. k = benih per tokoh. */
export const hidup = (p: Pose, t: number, k = 0, kuat = 1): Pose => ({
  ...p,
  head: (p.head ?? 0) + (Math.sin(t * 0.7 + k * 1.7) * 3 + Math.sin(t * 1.9 + k * 2.3) * 1.2) * kuat,
  lean: (p.lean ?? 0) + Math.sin(t * 0.45 + k) * 0.9 * kuat,
});

/** Pos ronda (gardu) kayu: atap sirap, tiang, bale-bale, kentongan berayun, teplok gantung berkedip. (x,y) = tengah bawah. */
export const Gardu: React.FC<{ id: string; x: number; y: number; s?: number; t: number }> = ({ id, x, y, s = 1, t }) => {
  const n = Math.sin(t * 21) * 0.5 + Math.sin(t * 33 + 1) * 0.3 + Math.sin(t * 9) * 0.2;
  const ayun = Math.sin(t * 1.2) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Glow id={`${id}-g`} x={40} y={-300} r={330} o={0.34 * (1 + n * 0.06)} />
      {/* atap sirap bertumpuk */}
      <path d="M -230 -380 L 0 -470 L 230 -380 L 214 -370 L 0 -452 L -214 -370 Z" fill={INK} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-214 + i * 6} ${-370 + i * 10} L 0 ${-452 + i * 14} L ${214 - i * 6} ${-370 + i * 10}`} stroke="#3a2818" strokeWidth={2} fill="none" opacity={0.6} />)}
      <path d="M -214 -370 L 214 -370 L 206 -356 L -206 -356 Z" fill={INK} />
      {/* tiang dan palang */}
      <g fill={INK}>
        <rect x={-196} y={-360} width={16} height={360} /><rect x={180} y={-360} width={16} height={360} />
        <rect x={-196} y={-350} width={392} height={10} />
        {/* bale-bale bambu */}
        <rect x={-200} y={-128} width={400} height={14} /><rect x={-190} y={-114} width={10} height={114} /><rect x={180} y={-114} width={10} height={114} />
      </g>
      {[-160, -110, -60, -10, 40, 90, 140].map((xx) => <rect key={xx} x={xx} y={-127} width={3} height={12} fill="#3a2818" opacity={0.7} />)}
      {/* kentongan menggantung di tiang kanan, berayun */}
      <g transform={`rotate(${ayun} 188 -330)`}>
        <path d="M 188 -330 L 188 -300" stroke={INK} strokeWidth={3} />
        <rect x={174} y={-300} width={28} height={96} rx={12} fill={INK} />
        <rect x={186} y={-286} width={4} height={66} fill="#3a2818" opacity={0.8} />
      </g>
      {/* teplok gantung di palang */}
      <g transform={`rotate(${Math.sin(t * 0.9) * 2} 40 -340)`}>
        <path d="M 40 -340 L 40 -318" stroke={INK} strokeWidth={2.5} />
        <path d="M 30 -318 L 50 -318 L 52 -276 L 28 -276 Z" fill="#f3d7a0" opacity={0.28} stroke={INK} strokeWidth={2.5} />
        <Glow id={`${id}-g2`} x={40} y={-296} r={40} o={0.6} c="#ffe6b0" />
        <ellipse cx={40 + n * 0.6} cy={-296} rx={3} ry={7.5 + n * 1.8} fill="#ffd27a" />
        <ellipse cx={40 + n * 0.4} cy={-293} rx={1.4} ry={3.5} fill="#fff4d6" />
        <rect x={27} y={-278} width={26} height={6} fill={INK} />
      </g>
    </g>
  );
};

/** Kain/sarung dijemur di tali, bergoyang pelan tertiup angin. (x,y) = titik kiri tali. */
export const KainGantung: React.FC<{ x: number; y: number; w?: number; h?: number; t: number; motif?: boolean }> = ({ x, y, w = 160, h = 220, t, motif = true }) => {
  const g = Math.sin(t * 1.1) * 10, g2 = Math.sin(t * 1.6 + 1) * 6;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M -30 0 Q ${w / 2} 18 ${w + 30} 0`} stroke={INK} strokeWidth={3} fill="none" />
      <path d={`M 0 4 L ${w} 6 C ${w + g2} ${h * 0.4} ${w + g} ${h * 0.75} ${w + g * 1.4} ${h} L ${g * 1.2} ${h + 6} C ${g * 0.8} ${h * 0.7} ${g2 * 0.5} ${h * 0.35} 0 4 Z`} fill={INK} />
      {motif && [0.25, 0.5, 0.75].map((f) => <path key={f} d={`M ${g * f * 0.6} ${h * f} L ${w + g * f} ${h * f + 3}`} stroke="#3a2818" strokeWidth={3} opacity={0.6} />)}
    </g>
  );
};

/** Lapisan tekstur di atas dinding: serat kayu vertikal, retak, dan noda lembap. Tidak mengganti dinding asli. */
export const Tekstur: React.FC<{ id: string; w?: number; h: number; jenis?: 'kayu' | 'bambu'; o?: number; seed?: number }> = ({ id, w = 1080, h, jenis = 'kayu', o = 0.35, seed = 1 }) => {
  let a = seed * 7919;
  const R = () => { a = (a * 9301 + 49297) % 233280; return a / 233280; };
  const garis = Array.from({ length: jenis === 'kayu' ? 70 : 40 }, () => {
    const x = R() * w, x2 = x + (R() - 0.5) * 18, y0 = R() * h * 0.3, panjang = h * (0.4 + R() * 0.6);
    return `M ${x.toFixed(1)} ${y0.toFixed(1)} C ${(x + (R() - 0.5) * 10).toFixed(1)} ${(y0 + panjang * 0.4).toFixed(1)} ${(x2 + (R() - 0.5) * 10).toFixed(1)} ${(y0 + panjang * 0.7).toFixed(1)} ${x2.toFixed(1)} ${(y0 + panjang).toFixed(1)}`;
  });
  const noda = Array.from({ length: 5 }, () => [R() * w, h * (0.5 + R() * 0.5), 60 + R() * 140] as const);
  return (
    <g pointerEvents="none" opacity={o}>
      <defs><filter id={`${id}-n`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={30} /></filter></defs>
      {noda.map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.7} fill={HITAM} opacity={0.35} filter={`url(#${id}-n)`} />)}
      <g stroke="#120904" strokeWidth={1.2} fill="none" opacity={0.6}>{garis.map((d, i) => <path key={i} d={d} />)}</g>
      {jenis === 'kayu' && Array.from({ length: 6 }, (_, i) => { const x = R() * w, y = R() * h; return <ellipse key={`m${i}`} cx={x} cy={y} rx={6 + R() * 6} ry={12 + R() * 10} stroke="#120904" strokeWidth={1.4} fill="none" opacity={0.5} />; })}
    </g>
  );
};
