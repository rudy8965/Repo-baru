import React from 'react';
import { HITAM, INK } from './kit';

/**
 * Lapisan suasana untuk membuat visual "hidup": debu tersorot cahaya, berkas sinar, ngengat di lampu,
 * asap tipis dari api, kabut tanah, dan elemen latar depan yang buram (kedalaman).
 * Semua deterministik (pakai benih), aman untuk render bertahap.
 */
const acak = (seed: number) => {
  let a = seed * 9301 + 49297;
  return () => {
    a = (a * 9301 + 49297) % 233280;
    return a / 233280;
  };
};

/** Debu melayang di dalam lingkaran cahaya (cx,cy,r); berkilau saat tersorot. */
export const Debu: React.FC<{ cx: number; cy: number; r: number; t: number; n?: number; seed?: number; o?: number; warna?: string }> = ({ cx, cy, r, t, n = 34, seed = 7, o = 0.7, warna = '#ffe2b0' }) => {
  const R = acak(seed);
  return (
    <g pointerEvents="none">
      {Array.from({ length: n }, (_, i) => {
        const a = R() * Math.PI * 2, d = Math.sqrt(R()) * r, sp = 0.15 + R() * 0.35, ph = R() * 10, ukuran = 0.8 + R() * 1.8;
        const x = cx + Math.cos(a) * d + Math.sin(t * sp + ph) * 14;
        const y = cy + Math.sin(a) * d - ((t * 6 * sp + ph * 9) % 40) + 20;
        const kedip = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * (1.3 + sp * 2) + ph), 2);
        const pudar = 1 - Math.min(1, Math.hypot(x - cx, y - cy) / r);
        return <circle key={i} cx={x} cy={y} r={ukuran} fill={warna} opacity={o * kedip * pudar} />;
      })}
    </g>
  );
};

/** Berkas sinar dari sumber (x,y) melebar ke bawah sampai lantai; terlihat karena debu/udara. */
export const Berkas: React.FC<{ id: string; x: number; y: number; ke: number; lebarAtas: number; lebarBawah: number; miring?: number; t?: number; o?: number; warna?: string }> = ({ id, x, y, ke, lebarAtas, lebarBawah, miring = 0, t = 0, o = 0.22, warna = '#ffd59a' }) => {
  const gerak = 1 + Math.sin(t * 0.7) * 0.06;
  return (
    <g pointerEvents="none" style={{ mixBlendMode: 'screen' }}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1={y} x2="0" y2={ke} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={warna} stopOpacity={o * gerak} />
          <stop offset="0.7" stopColor={warna} stopOpacity={o * 0.35} />
          <stop offset="1" stopColor={warna} stopOpacity={0} />
        </linearGradient>
        <filter id={`${id}-b`} x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation={10} /></filter>
      </defs>
      <path d={`M ${x - lebarAtas / 2} ${y} L ${x + lebarAtas / 2} ${y} L ${x + miring + lebarBawah / 2} ${ke} L ${x + miring - lebarBawah / 2} ${ke} Z`} fill={`url(#${id}-g)`} filter={`url(#${id}-b)`} />
    </g>
  );
};

/** Ngengat kecil berputar tak beraturan di sekitar nyala lampu. */
export const Ngengat: React.FC<{ x: number; y: number; t: number; n?: number; s?: number; seed?: number }> = ({ x, y, t, n = 4, s = 1, seed = 3 }) => {
  const R = acak(seed);
  return (
    <g pointerEvents="none">
      {Array.from({ length: n }, (_, i) => {
        const r = (18 + R() * 30) * s, sp = 2 + R() * 3, ph = R() * 6;
        const a = t * sp + ph + Math.sin(t * 7 + ph) * 0.6;
        const px = x + Math.cos(a) * r, py = y + Math.sin(a * 1.3) * r * 0.6;
        const kepak = Math.abs(Math.sin(t * 40 + ph));
        return (
          <g key={i} transform={`translate(${px} ${py}) scale(${s})`}>
            <ellipse cx={-2.2 * kepak} cy={0} rx={2.6 * kepak + 0.4} ry={1.4} fill={INK} />
            <ellipse cx={2.2 * kepak} cy={0} rx={2.6 * kepak + 0.4} ry={1.4} fill={INK} />
            <circle r={0.9} fill={INK} />
          </g>
        );
      })}
    </g>
  );
};

/** Asap tipis meliuk naik dari titik api (x,y). */
export const Asap: React.FC<{ id: string; x: number; y: number; t: number; tinggi?: number; o?: number; s?: number }> = ({ id, x, y, t, tinggi = 160, o = 0.18, s = 1 }) => (
  <g pointerEvents="none" transform={`translate(${x} ${y}) scale(${s})`}>
    <defs><filter id={`${id}-f`} x="-100%" y="-20%" width="300%" height="140%"><feGaussianBlur stdDeviation={2.2} /></filter></defs>
    {[0, 1, 2].map((k) => {
      const p = t * 0.9 + k * 2.1;
      const w = (yy: number) => Math.sin(p - yy * 0.035) * (4 + yy * 0.09);
      const pts = Array.from({ length: 9 }, (_, i) => { const yy = (i / 8) * tinggi; return `${w(yy).toFixed(1)} ${(-yy).toFixed(1)}`; });
      return <path key={k} d={`M ${pts.join(' L ')}`} stroke="#d8c8b0" strokeWidth={2.4 - k * 0.5} fill="none" opacity={o * (1 - k * 0.25)} filter={`url(#${id}-f)`} />;
    })}
  </g>
);

/** Kabut rendah yang bergeser pelan di permukaan tanah. */
export const KabutTanah: React.FC<{ id: string; y: number; t: number; o?: number; warna?: string; lebar?: number }> = ({ id, y, t, o = 0.22, warna = '#9a8a78', lebar = 1080 }) => (
  <g pointerEvents="none">
    <defs><filter id={`${id}-f`} x="-10%" y="-100%" width="120%" height="300%"><feGaussianBlur stdDeviation={18} /></filter></defs>
    <g filter={`url(#${id}-f)`}>
      {[0, 1, 2, 3].map((k) => {
        const x = ((t * (10 + k * 4) + k * 330) % (lebar + 600)) - 300;
        return <ellipse key={k} cx={x} cy={y - 10 - k * 8} rx={260 + k * 40} ry={26 + k * 6} fill={warna} opacity={o * (1 - k * 0.15)} />;
      })}
      {[0, 1, 2].map((k) => {
        const x = lebar - (((t * (8 + k * 3) + k * 410) % (lebar + 600)) - 300);
        return <ellipse key={`b${k}`} cx={x} cy={y + 4 - k * 6} rx={300} ry={22} fill={warna} opacity={o * 0.8} />;
      })}
    </g>
  </g>
);

/**
 * Elemen latar depan yang buram dan sangat gelap di tepi bingkai: memberi kedalaman.
 * jenis: 'kusen' (tiang/kusen pintu), 'daun' (dedaunan menggantung), 'tirai', 'bahu' (kepala & bahu orang lain — over the shoulder).
 * (x,y) koordinat layar adegan; sisi = 1 kanan, -1 kiri.
 */
export const Depan: React.FC<{ id: string; jenis: 'kusen' | 'daun' | 'tirai' | 'bahu'; x: number; y?: number; s?: number; t?: number; kabur?: number; sisi?: 1 | -1 }> = ({ id, jenis, x, y = 0, s = 1, t = 0, kabur = 9, sisi = 1 }) => (
  <g pointerEvents="none">
    <defs><filter id={`${id}-f`} x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation={kabur} /></filter></defs>
    <g filter={`url(#${id}-f)`} transform={`translate(${x} ${y}) scale(${s * sisi} ${s})`} fill={HITAM}>
      {jenis === 'kusen' && <g><rect x={-60} y={-200} width={120} height={2600} /><rect x={-80} y={700} width={160} height={40} /></g>}
      {jenis === 'tirai' && <path d={`M -40 -100 L 160 -100 C ${150 + Math.sin(t * 0.8) * 10} 400 ${120 + Math.sin(t * 0.8 + 1) * 14} 900 ${140 + Math.sin(t * 0.6) * 16} 2400 L -40 2400 Z`} />}
      {jenis === 'daun' && (
        <g transform={`rotate(${Math.sin(t * 0.6) * 2})`}>
          <path d="M 0 -50 C 40 80 60 180 120 320" stroke={HITAM} strokeWidth={14} fill="none" />
          {[60, 130, 200, 270, 330].map((yy, i) => (
            <path key={i} d={`M ${yy * 0.35} ${yy} C ${yy * 0.35 + 70} ${yy - 30} ${yy * 0.35 + 150} ${yy + 10} ${yy * 0.35 + 200} ${yy + 60} C ${yy * 0.35 + 130} ${yy + 50} ${yy * 0.35 + 60} ${yy + 40} ${yy * 0.35} ${yy} Z`} transform={`rotate(${Math.sin(t * 1.1 + i) * 3} ${yy * 0.35} ${yy})`} />
          ))}
        </g>
      )}
      {jenis === 'bahu' && (
        <g>
          <ellipse cx={0} cy={0} rx={150} ry={175} />
          <path d="M -90 120 C -160 170 -300 200 -380 300 L -420 1200 L 420 1200 L 400 300 C 320 200 170 170 90 120 Z" />
        </g>
      )}
    </g>
  </g>
);
