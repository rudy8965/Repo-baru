import React from 'react';
import { INK, W } from './kit';
import { acak } from './luar';
import { getar, tiup, useAngin } from './angin';

/**
 * Hutan detail: garis cakrawala hutan bergerigi (jauh), pohon hutan bercabang dengan tajuk dari banyak gumpal daun
 * (tengah), pakis dan sulur (dekat). Semua ikut angin (<Angin>), tajuk dan sulur paling banyak bergerak.
 */

/** Garis hutan jauh: siluet tajuk bergerigi + beberapa pohon menjulang dan batang tipis. */
export const GarisHutan: React.FC<{ y: number; tinggi?: number; col: string; seed?: number; t?: number; x0?: number; x1?: number }> = ({
  y, tinggi = 260, col, seed = 3, t = 0, x0 = -1400, x1 = W + 1400,
}) => {
  const r = acak(seed * 53);
  const { kuat, arah } = useAngin();
  const pts: string[] = [`M ${x0} ${y + 10}`, `L ${x0} ${y - tinggi * 0.55}`];
  const fase = [r() * 9, r() * 9, r() * 9];
  let x = x0;
  const extra: React.ReactNode[] = [];
  while (x <= x1) {
    const base = tinggi * (0.55 + 0.18 * Math.sin(x * 0.004 + fase[0]) + 0.12 * Math.sin(x * 0.011 + fase[1]) + 0.08 * Math.sin(x * 0.027 + fase[2]));
    const g = tiup(t, x, kuat * 0.5, arah, x * 0.01) * 3;
    // tepi tajuk: deretan gumpal kecil bersambung
    const step = 14 + r() * 22, hy = y - base;
    pts.push(`Q ${x + step * 0.5 + g} ${hy - step * (0.55 + r() * 0.5)} ${x + step + g} ${hy + r() * 4}`);
    if (r() > 0.93) {
      // pohon menjulang: batang tipis + tajuk payung
      const h = base + tinggi * (0.35 + r() * 0.4), w = 30 + r() * 50;
      extra.push(
        <g key={x}>
          <path d={`M ${x - 3} ${y} L ${x - 2 + g} ${y - h} L ${x + 2 + g} ${y - h} L ${x + 3} ${y} Z`} />
          {Array.from({ length: 6 }, (_, k) => <ellipse key={k} cx={x + g + (k - 2.5) * w * 0.32} cy={y - h - Math.sin((k / 5) * Math.PI) * w * 0.35} rx={w * 0.34} ry={w * 0.22} />)}
        </g>,
      );
    }
    x += step;
  }
  pts.push(`L ${x1} ${y + 10} Z`);
  return <g fill={col}><path d={pts.join(' ')} />{extra}<rect x={x0} y={y} width={x1 - x0} height={900} /></g>;
};

/** Pohon hutan: batang meruncing berakar papan, 3–5 cabang, tajuk dari gumpal-gumpal daun, sulur menggantung. */
export const PohonHutan: React.FC<{ x: number; y: number; s?: number; t: number; col?: string; seed?: number; tinggi?: number; lebar?: number; sulur?: number; tebal?: number; polos?: boolean }> = ({
  x, y, s = 1, t, col = INK, seed = 1, tinggi = 620, lebar = 1, sulur = 3, tebal = 1, polos = false,
}) => {
  const r = acak(seed * 71 + 5);
  const { kuat, arah } = useAngin();
  const A = tiup(t, x, kuat, arah, seed);
  const bw = (16 + r() * 10) * tebal;
  const lean = (r() - 0.5) * 40;
  const top: [number, number] = [lean + A * tinggi * 0.02, -tinggi];
  // cabang: dari batang, naik menyamping
  const cab = Array.from({ length: 3 + Math.floor(r() * 3) }, (_, i) => {
    const f = 0.42 + i * 0.12 + r() * 0.08, side = i % 2 ? 1 : -1;
    const bx = lean * f, by = -tinggi * f;
    const len = tinggi * (0.22 + r() * 0.18) * lebar;
    const ang = (35 + r() * 30) * side;
    const ex = bx + Math.sin((ang * Math.PI) / 180) * len, ey = by - Math.cos((ang * Math.PI) / 180) * len;
    return { bx, by, ex, ey, w: bw * (0.55 - i * 0.07), sw: A * (0.6 + f) * 12 + getar(t, x + i * 30, kuat, seed + i) * 3 };
  });
  const gumpal = (cx: number, cy: number, rad: number, n: number, k: string, sw: number) => (
    <g key={k} transform={`translate(${sw} ${Math.abs(sw) * 0.08})`}>
      {Array.from({ length: n * 2 }, (_, j) => {
        const a = r() * Math.PI * 2, d = rad * Math.sqrt(r()) * 0.8, rr = rad * (0.2 + r() * 0.18);
        return <circle key={j} cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d * 0.62} r={rr} />;
      })}
      {/* daun kecil di tepi tajuk: tepi bergerigi */}
      {Array.from({ length: n * 2 }, (_, j) => {
        const a = (j / (n * 2)) * Math.PI * 2 + r() * 0.3, d = rad * (0.95 + r() * 0.15);
        const px = cx + Math.cos(a) * d, py = cy + Math.sin(a) * d * 0.62, L = rad * (0.09 + r() * 0.07);
        const deg = (a * 180) / Math.PI + 90;
        return <path key={`l${j}`} transform={`translate(${px} ${py}) rotate(${deg})`} d={`M 0 0 C ${L * 0.4} ${-L * 0.4} ${L * 0.3} ${-L} 0 ${-L * 1.3} C ${-L * 0.3} ${-L} ${-L * 0.4} ${-L * 0.4} 0 0 Z`} />;
      })}
    </g>
  );
  const crown = tinggi * 0.13 * lebar;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={col} stroke={col}>
      {/* akar papan */}
      <path d={`M ${-bw * 2.6} 0 Q ${-bw * 1.1} ${-6} ${-bw * 0.9} ${-tinggi * 0.08} L ${bw * 0.9} ${-tinggi * 0.08} Q ${bw * 1.2} ${-6} ${bw * 2.4} 0 Z`} stroke="none" />
      {/* batang */}
      <path d={`M ${-bw} 0 C ${-bw * 0.9} ${-tinggi * 0.35} ${lean * 0.5 - bw * 0.6} ${-tinggi * 0.7} ${top[0] - bw * 0.35} ${top[1]} L ${top[0] + bw * 0.35} ${top[1]} C ${lean * 0.5 + bw * 0.6} ${-tinggi * 0.7} ${bw * 0.9} ${-tinggi * 0.35} ${bw} 0 Z`} stroke="none" />
      {cab.map((c, i) => <path key={i} d={`M ${c.bx} ${c.by} Q ${(c.bx + c.ex) / 2} ${c.by - 20} ${c.ex + c.sw} ${c.ey}`} strokeWidth={c.w} fill="none" strokeLinecap="round" />)}
      {!polos && cab.map((c, i) => gumpal(c.ex, c.ey, crown * (0.75 + r() * 0.4), 10, `g${i}`, c.sw))}
      {!polos && gumpal(top[0], top[1] - crown * 0.3, crown * 1.25, 14, 'top', A * 16)}
      {/* sulur menggantung dari cabang */}
      {Array.from({ length: sulur }, (_, i) => {
        const c = cab[i % cab.length], len = tinggi * (0.15 + r() * 0.25);
        const sw = tiup(t - 0.3, x + i * 40, kuat, arah, seed + i) * (8 + len * 0.05) + c.sw;
        const sx = c.ex * (0.5 + r() * 0.4) + c.sw * 0.6, sy = c.ey * (0.5 + r() * 0.4) + crown * 0.4;
        return <path key={`s${i}`} d={`M ${sx} ${sy} Q ${sx + sw * 0.4} ${sy + len * 0.5} ${sx + sw} ${sy + len}`} strokeWidth={2.2} fill="none" />;
      })}
    </g>
  );
};

/** Pakis: pelepah melengkung dengan anak daun kecil berjajar. */
export const Pakis: React.FC<{ x: number; y: number; s?: number; t: number; col?: string; seed?: number; n?: number }> = ({ x, y, s = 1, t, col = INK, seed = 2, n = 8 }) => {
  const r = acak(seed * 17 + 3);
  const { kuat, arah } = useAngin();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={col} stroke={col}>
      {Array.from({ length: n }, (_, i) => {
        const ang = -75 + (150 * i) / (n - 1) + (r() - 0.5) * 10, len = 110 + r() * 70;
        const sw = tiup(t, x + i * 10, kuat, arah, seed + i) * 6 + getar(t, x + i, kuat, i) * 2;
        const a = ((ang + sw) * Math.PI) / 180;
        const ex = Math.sin(a) * len, ey = -Math.cos(a) * len * 0.75 + len * 0.25 * Math.abs(Math.sin(a));
        const cx = Math.sin(a) * len * 0.5, cy = -Math.cos(a) * len * 0.75;
        const at = (u: number): [number, number] => [2 * (1 - u) * u * cx + u * u * ex, 2 * (1 - u) * u * cy + u * u * ey];
        return (
          <g key={i}>
            <path d={`M 0 0 Q ${cx} ${cy} ${ex} ${ey}`} strokeWidth={2.4} fill="none" />
            {Array.from({ length: 9 }, (_, j) => {
              const u = 0.18 + j * 0.09, [px, py] = at(u), L = 18 * (1 - u * 0.7);
              return <g key={j}><path d={`M ${px} ${py} l ${-L * 0.6} ${-L * 0.5}`} strokeWidth={3} /><path d={`M ${px} ${py} l ${L * 0.6} ${-L * 0.5}`} strokeWidth={3} /></g>;
            })}
          </g>
        );
      })}
    </g>
  );
};

/** Barisan pohon hutan (lapisan tengah): pohon beragam tinggi + semak rendah di kaki. */
export const BarisHutan: React.FC<{ y: number; col: string; t: number; seed?: number; rapat?: number; tinggi?: number; x0?: number; x1?: number; sulur?: number }> = ({
  y, col, t, seed = 7, rapat = 190, tinggi = 600, x0 = -900, x1 = W + 900, sulur = 2,
}) => {
  const r = acak(seed * 29 + 1);
  const el: React.ReactNode[] = [];
  for (let x = x0; x <= x1; x += rapat * (0.6 + r() * 0.8)) {
    el.push(<PohonHutan key={x} x={x} y={y} t={t} col={col} seed={seed * 100 + Math.round(x)} tinggi={tinggi * (0.65 + r() * 0.55)} lebar={0.8 + r() * 0.5} sulur={sulur} />);
  }
  return (
    <g fill={col}>
      {el}
      {Array.from({ length: Math.ceil((x1 - x0) / 60) }, (_, i) => <ellipse key={`b${i}`} cx={x0 + i * 60 + r() * 30} cy={y - 6} rx={50 + r() * 40} ry={22 + r() * 26} />)}
      <rect x={x0} y={y - 4} width={x1 - x0} height={400} />
    </g>
  );
};
