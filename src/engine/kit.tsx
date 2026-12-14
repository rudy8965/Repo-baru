import React from 'react';
import { interpolate, Easing, useCurrentFrame } from 'remotion';
import { getar, tiup, useAngin } from './angin';

export const W = 1080;
export const H = 1920;
export const FPS = 60;
export const INK = '#170c06';
/** hitam pekat untuk tokoh (lebih gelap dari properti, supaya siluet karakter tegas) */
export const HITAM = '#030100';

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const ease = (t: number) => Easing.inOut(Easing.cubic)(clamp(t));
/** interpolasi berkunci dengan easing halus; keys = [[detik, nilai], ...] */
export const key = (t: number, keys: [number, number][]) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i];
    const [t0, v0] = keys[i - 1];
    if (t <= t1) return v0 + (v1 - v0) * ease((t - t0) / (t1 - t0 || 1));
  }
  return keys[keys.length - 1][1];
};
export const lin = (t: number, a: number, b: number, va: number, vb: number) =>
  interpolate(t, [a, b], [va, vb], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

/** Latar kelir: dinding amber dengan sumber cahaya hangat, butiran, vinyet, lantai gelap. */
export const Backdrop: React.FC<{
  id: string; lx: number; ly: number; r?: number; floor: number; bright?: number;
  tone?: 'amber' | 'dusk' | 'night' | 'flash' | 'bulan' | 'kelabu' | 'biru';
  lantaiTerang?: number; // 0..1 lantai di dekat lampu ikut terang (agar bayangan lantai terlihat)
}> = ({ id, lx, ly, r = 900, floor, bright = 1, tone = 'amber', lantaiTerang = 0 }) => {
  const pal = {
    amber: ['#e2b56c', '#b77a35', '#6d3f19', '#2a160a', '#140a05'],
    dusk: ['#f0bf72', '#c4843a', '#7a4818', '#2e180a', '#120804'],
    night: ['#b88444', '#7c4e22', '#3c220e', '#1a0d06', '#0b0503'],
    flash: ['#d7a861', '#a26a2e', '#4e2c12', '#140a05', '#070302'],
    bulan: ['#8ea3bf', '#566d8c', '#2b3a52', '#111a28', '#070b12'],
    kelabu: ['#bdb6a6', '#8f897c', '#5a564f', '#2a2723', '#100e0c'],
    biru: ['#4d5d78', '#36445c', '#222c3e', '#121824', '#080b10'],
  }[tone];
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-wall`} cx={lx} cy={ly} r={r} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={pal[0]} />
          <stop offset="0.3" stopColor={pal[1]} />
          <stop offset="0.62" stopColor={pal[2]} />
          <stop offset="0.9" stopColor={pal[3]} />
          <stop offset="1" stopColor={pal[4]} />
        </radialGradient>
        <linearGradient id={`${id}-floor`} x1="0" y1={floor} x2="0" y2={H} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#1b0d07" />
          <stop offset="0.45" stopColor="#0d0604" />
          <stop offset="1" stopColor="#040201" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-wall)`} opacity={bright} />
      <rect width={W} height={H} fill="#0a0503" opacity={1 - bright} />
      <rect y={floor} width={W} height={H - floor} fill={`url(#${id}-floor)`} />
      {lantaiTerang > 0 && (
        <>
          <defs>
            <radialGradient id={`${id}-fl`} cx={lx} cy={floor} r={Math.min(900, r * 0.8)} gradientTransform={`translate(0 ${floor}) scale(1 0.3) translate(0 ${-floor})`} gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor={pal[1]} stopOpacity={0.75 * lantaiTerang * bright} />
              <stop offset="0.6" stopColor={pal[2]} stopOpacity={0.35 * lantaiTerang * bright} />
              <stop offset="1" stopColor={pal[3]} stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect y={floor} width={W} height={H - floor} fill={`url(#${id}-fl)`} />
        </>
      )}
    </g>
  );
};

/** Butiran kertas dan vinyet di atas seluruh gambar. */
export const Grain: React.FC<{ id: string; dark?: number; w?: number; h?: number }> = ({ id, dark = 0.55, w: GW = W, h: GH = H }) => {
  const f = useCurrentFrame();
  return (
    <g pointerEvents="none">
      <defs>
        <filter id={`${id}-gr`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85 0.35" numOctaves={2} seed={Math.floor(f / 2) % 7} />
          <feColorMatrix values="0 0 0 0 0.12  0 0 0 0 0.07  0 0 0 0 0.03  0 0 0 0.4 -0.1" />
        </filter>
        <radialGradient id={`${id}-vg`} cx="0.5" cy="0.36" r="0.75">
          <stop offset="0.45" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity={dark} />
        </radialGradient>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0.55" />
          <stop offset="0.12" stopColor="#000" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width={GW} height={GH} filter={`url(#${id}-gr)`} />
      <rect width={GW} height={GH} fill={`url(#${id}-vg)`} />
      <rect width={GW} height={GH} fill={`url(#${id}-top)`} />
    </g>
  );
};

/** Lingkaran cahaya lembut (pendar lampu). */
export const Glow: React.FC<{ id: string; x: number; y: number; r: number; o?: number; c?: string }> = ({ id, x, y, r, o = 0.5, c = '#ffd895' }) => (
  <g>
    <defs>
      <radialGradient id={id}>
        <stop offset="0" stopColor={c} stopOpacity={o} />
        <stop offset="1" stopColor={c} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
  </g>
);

/** Kamera: zoom di sekitar titik (cx, cy) + geser. */
export const Cam: React.FC<{ z?: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z = 1, cx = W / 2, cy = 700, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${cx + dx} ${cy + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);

// ---------------------------------------------------------------- tokoh

export type Pose = {
  lean: number; // condong badan (derajat, + ke depan)
  head: number; // tunduk kepala relatif badan
  aF: [number, number]; // lengan depan: bahu (dari bawah, + ke depan), siku
  aB: [number, number];
  lF: [number, number]; // kaki depan: paha (dari bawah, + ke depan), lutut (tekuk)
  lB: [number, number];
  drop?: number; // turunkan pinggul (jongkok)
};

/**
 * Pustaka pose. Sudut lengan/paha diukur dari arah bawah (+ = ke depan), siku/lutut = tekukan.
 * Duduk di kursi: tinggi dudukan ±25 satuan dari lantai (kali s). Rebah: pakai POSE.berdiri + <Figure rot={-90}>.
 */
export const POSE = {
  berdiri: { lean: 2, head: 4, aF: [6, 8], aB: [-4, 6], lF: [3, 2], lB: [-3, 2] } as Pose,
  duduk: { lean: 4, head: 6, aF: [30, 50], aB: [24, 56], lF: [88, 88], lB: [84, 84] } as Pose,
  bersila: { lean: 6, head: 8, aF: [28, 60], aB: [24, 64], lF: [80, 166], lB: [74, 160] } as Pose,
  jongkok: { lean: 32, head: 6, aF: [44, 30], aB: [36, 34], lF: [76, 152], lB: [68, 146] } as Pose,
  terduduk: { lean: -22, head: 14, aF: [-36, -4], aB: [-44, -6], lF: [86, 6], lB: [80, 14] } as Pose,
  kaget: { lean: -8, head: -12, aF: [128, 64], aB: [116, 60], lF: [10, 4], lB: [-14, 6] } as Pose,
  menunjuk: { lean: 2, head: -2, aF: [94, 0], aB: [-4, 8], lF: [6, 3], lB: [-6, 3] } as Pose,
  membawa: { lean: 0, head: 10, aF: [18, 84], aB: [12, 88], lF: [3, 2], lB: [-3, 2] } as Pose,
  mengintip: { lean: 24, head: 14, aF: [64, 54], aB: [30, 40], lF: [12, 8], lB: [-16, 10] } as Pose,
  meraih: { lean: 8, head: 2, aF: [82, 8], aB: [-6, 10], lF: [8, 4], lB: [-10, 5] } as Pose,
  tunduk: { lean: 12, head: 34, aF: [40, 120], aB: [34, 124], lF: [3, 2], lB: [-3, 2] } as Pose,
  takut: { lean: -4, head: 18, aF: [60, 110], aB: [50, 116], lF: [8, 14], lB: [-12, 16] } as Pose,
  timpuh: { lean: 14, head: 10, aF: [30, 40], aB: [24, 44], lF: [82, 172], lB: [78, 170] } as Pose,
};
export type NamaPose = keyof typeof POSE;

export const mixPose = (a: Pose, b: Pose, k: number): Pose => {
  const m = (x: number, y: number) => x + (y - x) * k;
  return {
    lean: m(a.lean, b.lean), head: m(a.head, b.head),
    aF: [m(a.aF[0], b.aF[0]), m(a.aF[1], b.aF[1])], aB: [m(a.aB[0], b.aB[0]), m(a.aB[1], b.aB[1])],
    lF: [m(a.lF[0], b.lF[0]), m(a.lF[1], b.lF[1])], lB: [m(a.lB[0], b.lB[0]), m(a.lB[1], b.lB[1])],
    drop: m(a.drop ?? 0, b.drop ?? 0),
  };
};
/** pose berkunci: [[detik, pose], ...] */
export const poseAt = (t: number, keys: [number, Pose][]): Pose => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) return mixPose(keys[i - 1][1], keys[i][1], ease((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])));
  }
  return keys[keys.length - 1][1];
};
/** lari kecil perempuan berkain: langkah pendek-cepat, lutut menekuk halus, lengan menekuk mengayun */
export const runKain = (ph: number): Pose => {
  const s = Math.sin(ph);
  // tekukan lutut halus: paling besar saat kaki berayun ke depan (bukan patah)
  const flex = (p: number) => 12 + 46 * Math.pow(0.5 + 0.5 * Math.sin(p - 1.1), 2);
  return {
    lean: 15 + Math.sin(ph * 2) * 1.5, head: -6 - Math.sin(ph * 2) * 1.5,
    aF: [-s * 40 + 4, 48 + Math.max(0, -s) * 26],
    aB: [s * 40 + 4, 48 + Math.max(0, s) * 26],
    lF: [s * 31, flex(ph)],
    lB: [-s * 31, flex(ph + Math.PI)],
  };
};
/** siklus jalan/lari */
export const gait = (ph: number, run = 0): Pose => {
  const s = Math.sin(ph), c = Math.cos(ph);
  const A = 22 + run * 18;
  return {
    lean: 3 + run * 14, head: 2 - run * 4,
    aF: [-s * (16 + run * 30), 14 + run * 50 + Math.max(0, -s) * 10],
    aB: [s * (16 + run * 30), 14 + run * 50 + Math.max(0, s) * 10],
    lF: [s * A, 6 + Math.max(0, -c) * (22 + run * 40)],
    lB: [-s * A, 6 + Math.max(0, c) * (22 + run * 40)],
    drop: run * 2,
  };
};

/**
 * Jalan natural: tumit mendarat dengan lutut hampir lurus, lutut menekuk saat kaki berayun ke depan,
 * pinggul naik-turun dari geometri kaki, badan sedikit bergoyang, kepala menahan stabil, lengan berayun
 * berlawanan dengan siku menekuk halus. kain = langkah perempuan berkain (lebih pendek, lengan lebih rapat).
 */
export const jalan = (ph: number, o: { kain?: boolean; lelah?: number; A?: number } = {}): Pose => {
  const A = o.A ?? (o.kain ? 17 : 23);
  const kA = A / (o.kain ? 17 : 23); // langkah pendek = lutut & lengan ikut lebih kecil
  const D = 45 * Math.sin((A * Math.PI) / 180); // jangkauan telapak dari bawah pinggul
  const sm = (f: number) => f * f * (3 - 2 * f);
  // satu kaki: 60% siklus menapak (telapak bergerak lurus & rata ke belakang -> tidak meluncur), 40% mengayun ke depan
  const kaki = (u0: number): [number, number, number] => {
    const u = ((u0 % 1) + 1) % 1;
    if (u < 0.6) {
      const f = u / 0.6, off = D * (1 - 2 * f);
      return [(Math.asin(off / 45) * 180) / Math.PI, 3 + 9 * Math.sin(Math.PI * Math.min(1, f * 2.2)) * 0.6, off];
    }
    const f = (u - 0.6) / 0.4, off = -D + 2 * D * sm(f);
    return [(Math.asin(off / 45) * 180) / Math.PI + Math.sin(Math.PI * f) * 6 * kA, 4 + (o.kain ? 24 : 32) * (0.45 + 0.55 * kA) * Math.pow(Math.sin(Math.PI * f), 2), off];
  };
  const u = ph / (Math.PI * 2);
  const F = kaki(u), B = kaki(u + 0.5);
  const lengan = (o.kain ? 14 : 20) * (0.5 + 0.5 * kA);
  const bob = Math.cos(ph * 2);
  return {
    lean: 4 + (o.lelah ?? 0) * 8 + bob * 0.6,
    head: 1 - bob * 0.9 + (o.lelah ?? 0) * 6,
    // lengan berayun berlawanan dengan kaki di sisinya, siku menekuk saat ke depan
    aF: [(B[2] / D) * lengan + 2, 12 + Math.max(0, B[2] / D) * 16],
    aB: [(F[2] / D) * lengan + 2, 12 + Math.max(0, F[2] / D) * 16],
    lF: [F[0], F[1]],
    lB: [B[0], B[1]],
  };
};
/** jarak tempuh satu siklus jalan (2 langkah) dalam satuan tokoh */
export const langkahSiklus = (kain = false) => 4 * 46 * Math.sin(((kain ? 17 : 23) * Math.PI) / 180);
/**
 * Tokoh berjalan mengikuti posisi x(t) dari kunci [[detik, x], ...]: fase langkah dihitung dari jarak tempuh
 * (kaki tidak meluncur), mulai/berhenti dicampur halus dengan pose berdiri sesuai kecepatan.
 */
const keyLin = (t: number, keys: [number, number][]) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) return keys[i - 1][1] + (keys[i][1] - keys[i - 1][1]) * ((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0] || 1));
  return keys[keys.length - 1][1];
};
export const berjalan = (t: number, keys: [number, number][], s: number, kind: NamaPreset | Rupa, o: { kain?: boolean; diam?: Pose; lelah?: number; terus?: boolean } = {}) => {
  const kx = o.terus ? keyLin : key; // terus = langkah tetap (tidak mulai/berhenti di dalam shot)
  const R: Rupa = typeof kind === 'string' ? PRESET[kind] : kind;
  const kain = o.kain ?? (R.bawah === 'kain' || R.bawah === 'daster');
  const sk = s * (R.tinggi ?? 1);
  const x = kx(t, keys);
  // panjang langkah menyesuaikan kecepatan rata-rata (irama ±1-2 langkah/detik); fase dari jarak tempuh -> kaki tidak meluncur
  const T = keys[keys.length - 1][0] - keys[0][0] || 1;
  const vRata = Math.abs(keys[keys.length - 1][1] - keys[0][1]) / T / sk;
  const irama = Math.min(0.95, Math.max(0.5, 0.42 + vRata / 110));
  const Amax = kain ? 17 : 23;
  const A = Math.min(Amax, Math.max(9, (Math.asin(Math.min(1, (vRata / irama) * 0.6 / 90)) * 180) / Math.PI));
  const siklus = (2 * 45 * Math.sin((A * Math.PI) / 180)) / 0.6; // jarak tempuh badan per siklus = sapuan telapak saat menapak
  const jarak = Math.abs(x - keys[0][1]) + (o.terus ? 10 * sk : 0);
  const ph = (jarak / (siklus * sk)) * Math.PI * 2;
  const v = o.terus ? 99 : Math.abs(key(t + 0.06, keys) - key(t - 0.06, keys)) / 0.12 / (s * (R.tinggi ?? 1)); // satuan tokoh/detik
  const k = Math.min(1, v / 8);
  const pose = mixPose(o.diam ?? POSE.berdiri, jalan(ph, { kain, lelah: o.lelah, A }), k * k * (3 - 2 * k));
  return { x, pose };
};

const rad = (d: number) => (d * Math.PI) / 180;
type V = [number, number];
const hull = (pts: V[]): V[] => {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: V, a: V, b: V) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: V[] = [], up: V[] = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...p].reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};
const poly = (pts: V[]) => 'M' + pts.map((p) => p.map((v) => v.toFixed(2)).join(' ')).join(' L') + ' Z';
/** bentuk halus (kurva) melalui titik-titik tertutup */
const smooth = (pts: V[]) => {
  const n = pts.length; let d = '';
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    if (i === 0) d += `M${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`;
    const c1: V = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: V = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(2)} ${c1[1].toFixed(2)} ${c2[0].toFixed(2)} ${c2[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  }
  return d + ' Z';
};

/** Rupa tokoh: bentuk badan, rambut/penutup kepala, pakaian, ukuran. */
export type Rupa = {
  badan: 'perempuan' | 'laki';
  rambut: 'sanggul' | 'terurai' | 'kerudung' | 'kuncir' | 'pendek' | 'peci' | 'caping' | 'botak' | 'blangkon';
  warnaRambut?: string; // rambut berwarna (mis. putih uban) — selain itu ikut warna siluet
  bawah: 'kain' | 'sarung' | 'daster' | 'celana';
  atasan?: 'kebaya' | 'kemeja' | 'kaos';
  tinggi?: number; // 1 = dewasa; anak ±0.62
  gemuk?: number; // lebar badan, 1 = biasa
  bungkuk?: number; // derajat tambahan condong (orang tua)
  selendang?: boolean; // selendang putih di bahu
  selubung?: boolean; // berselubung kain hitam dari kepala sampai lutut
  kepalaBesar?: number; // pengali ukuran kepala (tuyul ±1.5)
  konde?: 'atas' | 'belakang';
  selendangPendek?: boolean; // ujung depan selendang hanya sampai dada
  leher?: number; // tambahan panjang leher (satuan), bawaan 0
  peciTinggi?: number; // tambahan tinggi peci (satuan) // letak sanggul: di ubun-ubun (bawaan) atau konde di belakang kepala
  telinga?: boolean; // telinga lebar runcing (tuyul)
  jenggot?: boolean; // kumis + jenggot tipis runcing (orang tua)
  kacamata?: boolean; // kacamata bundar berbingkai tipis (berkilau)
  sarungKotak?: boolean; // motif kotak-kotak samar di sarung
  koko?: boolean; // baju koko: kerah tegak + kancing depan
};

/** Preset tokoh. Pakai: <Figure kind="nenek" .../> atau kind={{ ...PRESET.sari, rambut: 'terurai' }} */
export const PRESET = {
  sari: { badan: 'perempuan', rambut: 'sanggul', bawah: 'kain', atasan: 'kebaya' },
  bayu: { badan: 'laki', rambut: 'pendek', bawah: 'celana', atasan: 'kemeja' },
  ibu: { badan: 'perempuan', rambut: 'kerudung', bawah: 'kain', atasan: 'kebaya', gemuk: 1.15, tinggi: 0.97 },
  gadis: { badan: 'perempuan', rambut: 'terurai', bawah: 'daster', atasan: 'kebaya', gemuk: 0.92 },
  nenek: { badan: 'perempuan', rambut: 'sanggul', bawah: 'kain', atasan: 'kebaya', tinggi: 0.9, gemuk: 0.95, bungkuk: 14 },
  kakek: { badan: 'laki', rambut: 'peci', bawah: 'sarung', atasan: 'kemeja', tinggi: 0.93, gemuk: 0.88, bungkuk: 10 },
  bapak: { badan: 'laki', rambut: 'peci', bawah: 'sarung', atasan: 'kemeja', gemuk: 1.2 },
  pemuda: { badan: 'laki', rambut: 'pendek', bawah: 'celana', atasan: 'kaos', tinggi: 1.03, gemuk: 0.9 },
  petani: { badan: 'laki', rambut: 'caping', bawah: 'celana', atasan: 'kaos', gemuk: 1.05 },
  anakLaki: { badan: 'laki', rambut: 'pendek', bawah: 'celana', atasan: 'kaos', tinggi: 0.62, gemuk: 0.85 },
  anakPerempuan: { badan: 'perempuan', rambut: 'kuncir', bawah: 'daster', atasan: 'kebaya', tinggi: 0.6, gemuk: 0.85 },
  kuntilanak: { badan: 'perempuan', rambut: 'terurai', bawah: 'daster', atasan: 'kebaya', tinggi: 1.04, gemuk: 0.9 },
  lastri: { badan: 'perempuan', rambut: 'sanggul', bawah: 'kain', atasan: 'kebaya', selendang: true, konde: 'belakang', gemuk: 1.15, leher: 3 },
  berselubung: { badan: 'laki', rambut: 'pendek', bawah: 'celana', atasan: 'kemeja', selubung: true, gemuk: 1.05 },
  tukang: { badan: 'laki', rambut: 'pendek', bawah: 'celana', atasan: 'kaos', gemuk: 0.95 },
  ningsih: { badan: 'perempuan', rambut: 'sanggul', bawah: 'kain', atasan: 'kebaya', gemuk: 0.95 },
  wiryo: { badan: 'laki', rambut: 'peci', bawah: 'sarung', atasan: 'kemeja', gemuk: 0.8, tinggi: 1.05, leher: 1.5, peciTinggi: 3, kepalaBesar: 1.2 },
  kakekWiryo: { badan: 'laki', rambut: 'peci', bawah: 'sarung', atasan: 'kemeja', tinggi: 0.95, gemuk: 0.82, bungkuk: 12, leher: 0.6, peciTinggi: 1.4, jenggot: true, kacamata: true, sarungKotak: true, koko: true },
  sarmiMuda: { badan: 'perempuan', rambut: 'sanggul', konde: 'belakang', bawah: 'kain', atasan: 'kebaya', tinggi: 1.02, gemuk: 0.9, leher: 1.2 },
  sarmiTua: { badan: 'perempuan', rambut: 'terurai', warnaRambut: '#26231f', bawah: 'kain', atasan: 'kebaya', tinggi: 0.95, gemuk: 0.85, bungkuk: 14 },
  raka: { badan: 'laki', rambut: 'pendek', bawah: 'celana', atasan: 'kaos', tinggi: 0.82, gemuk: 0.85 },
  tetangga: { badan: 'perempuan', rambut: 'kerudung', bawah: 'kain', atasan: 'kebaya', tinggi: 0.96, gemuk: 1.1, bungkuk: 4 },
  dukun: { badan: 'laki', rambut: 'blangkon', bawah: 'sarung', atasan: 'kemeja', tinggi: 0.97, gemuk: 0.9, bungkuk: 8, jenggot: true, koko: true },
  jatmiko: { badan: 'laki', rambut: 'peci', bawah: 'celana', atasan: 'kemeja', gemuk: 1.12, bungkuk: 4 },
  tuyul: { badan: 'laki', rambut: 'botak', bawah: 'celana', atasan: 'kaos', tinggi: 0.52, gemuk: 0.85, kepalaBesar: 1.6, telinga: true },
} satisfies Record<string, Rupa>;
export type NamaPreset = keyof typeof PRESET;

/**
 * Tokoh siluet. Satuan: tinggi berdiri ±100, (x,y) = titik kaki di lantai, s = piksel per satuan.
 * kind = nama preset (sari, bayu, ibu, gadis, nenek, kakek, bapak, pemuda, petani, anakLaki, anakPerempuan, kuntilanak) atau Rupa sendiri.
 */
export const Figure: React.FC<{
  x: number; y: number; s: number; dir?: 1 | -1; pose: Pose; kind: NamaPreset | Rupa;
  col?: string; hold?: React.ReactNode; holdBack?: React.ReactNode; opacity?: number;
  rot?: number; // putar seluruh tokoh di titik kaki (mis. 90 = rebah)
  siluet?: boolean; // semua bagian satu warna (untuk bayangan di dinding), selendang tidak putih
  wajah?: string; // warna wajah pucat (hantu); kosong = siluet biasa
  wajahO?: number; // kekuatan wajah pucat (bawaan 0.55)
  luka?: number; // 0..1 keriput dan luka kecil di wajah pucat
  senyum?: number; // 0..1 senyum tipis pada wajah pucat
}> = ({ x, y, s: s0, dir = 1, pose: pose0, kind, col = HITAM, hold, holdBack, opacity = 1, rot = 0, siluet = false, wajah, wajahO = 0.55, senyum = 0, luka = 0 }) => {
  const R: Rupa = typeof kind === 'string' ? PRESET[kind] : kind;
  const tg = R.tinggi ?? 1, gm = R.gemuk ?? 1, bk = R.bungkuk ?? 0;
  const s = s0 * tg;
  const pose: Pose = bk ? { ...pose0, lean: pose0.lean + bk, head: pose0.head - bk * 0.6 } : pose0;
  // angin pada rambut & kain (hanya di adegan yang dibungkus <Angin>; tanpa itu tokoh tidak terpengaruh)
  const ang = useAngin();
  const tNow = useCurrentFrame() / FPS;
  const wAngin = ang.ada && ang.kuat > 0 ? (tiup(tNow - 0.1, x, ang.kuat, ang.arah, 3.3) + getar(tNow, x, ang.kuat, 5) * 0.25) * dir : 0; // satuan lokal, + = arah hadap
  const fid = `wj${React.useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const kepala = R.kepalaBesar ?? (tg < 0.8 ? 1 + (1 - tg) * 0.7 : 1); // anak: kepala relatif lebih besar
  const TH = 23, SH = 23, TO = 31, UA = 16, FA = 15;
  const leg = (h: number, k: number) => {
    const knee: V = [Math.sin(rad(h)) * TH, Math.cos(rad(h)) * TH];
    const ank: V = [knee[0] + Math.sin(rad(h - k)) * SH, knee[1] + Math.cos(rad(h - k)) * SH];
    return { knee, ank };
  };
  const LF = leg(...pose.lF), LB = leg(...pose.lB);
  const hipH = Math.max(LF.ank[1], LB.ank[1]) + 2.5;
  const P: V = [0, -hipH];
  const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
  const kF = add(P, LF.knee), fF = add(P, LF.ank), kB = add(P, LB.knee), fB = add(P, LB.ank);
  const L = rad(pose.lean);
  const up: V = [Math.sin(L), -Math.cos(L)];
  const nrm: V = [Math.cos(L), Math.sin(L)]; // tegak lurus badan (ke depan)
  const S = add(P, [up[0] * TO, up[1] * TO]);
  const HA = rad(pose.lean + pose.head);
  const hUp: V = [Math.sin(HA), -Math.cos(HA)];
  const LH = 10.5 + (R.leher ?? 0);
  const C = add(S, [hUp[0] * LH + Math.cos(HA) * 1.2, hUp[1] * LH + Math.sin(HA) * 1.2]);
  const arm = (a: number, e: number) => {
    const el = add(S, [Math.sin(rad(a)) * UA, Math.cos(rad(a)) * UA]);
    const hd = add(el, [Math.sin(rad(a + e)) * FA, Math.cos(rad(a + e)) * FA]);
    return { el, hd };
  };
  const AF = arm(...pose.aF), AB = arm(...pose.aB);
  const at = (p: V, f: number, n0: number): V => { const n = n0 * gm; return [p[0] + up[0] * f + nrm[0] * n, p[1] + up[1] * f + nrm[1] * n]; };

  const line = (a: V, b: V, w: number, k?: string) => (
    <line key={k} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth={w} strokeLinecap="round" />
  );
  const foot = (f: V, k: string) => <path key={k} d={poly([[f[0] - 2.2, f[1] - 2.6], [f[0] + 5.8, f[1] - 0.6], [f[0] + 5.8, f[1] + 1.2], [f[0] - 2.4, f[1] + 1.2]])} />;
  const geser = (p: V, k: number): V => (wAngin ? [p[0] + wAngin * k, p[1]] : p);
  const w = R.badan === 'perempuan';
  const atasan = R.atasan ?? (w ? 'kebaya' : 'kemeja');

  // badan
  const torso = w
    ? smooth([at(P, -1, -7.2), at(P, 9, -6), at(P, 18, -6.2), at(P, 27, -6.8), at(P, 32, -3.4), at(P, 32, 3.6), at(P, 27, 7.4), at(P, 18, 6.4), at(P, 9, 6), at(P, -1, 7)])
    : atasan === 'kaos'
      ? smooth([at(P, -3, -7), at(P, 6, -6), at(P, 22, -6.8), at(P, 30, -5.8), at(P, 32, 0), at(P, 30, 6), at(P, 22, 6.6), at(P, 6, 6.2), at(P, -3, 7), at(P, -4, 0)])
      : smooth([geser(at(P, -13, -8.6), 1.3), at(P, 4, -6), at(P, 22, -6.6), at(P, 30, -5.6), at(P, 32, 0), at(P, 30, 5.8), at(P, 22, 6.4), at(P, 4, 6.2), geser(at(P, -13, 8.8), 1.3), geser(at(P, -14.5, 0), 1.3)]);

  // bawahan: kain/daster sampai mata kaki, sarung sampai betis, celana = kaki saja
  const mix = (a: V, b: V, k: number): V => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  const hemF0 = R.bawah === 'sarung' ? mix(kF, fF, 0.72) : fF, hemB0 = R.bawah === 'sarung' ? mix(kB, fB, 0.72) : fB;
  const kainGerak = R.bawah === 'daster' ? 6 : R.bawah === 'kain' ? 3.8 : 3;
  const hemF: V = [hemF0[0] + wAngin * kainGerak, hemF0[1]], hemB: V = [hemB0[0] + wAngin * kainGerak, hemB0[1]];
  const kFk: V = [kF[0] + wAngin * kainGerak * 0.45, kF[1]], kBk: V = [kB[0] + wAngin * kainGerak * 0.45, kB[1]];
  const hw = R.bawah === 'daster' ? 5.6 : 4.2, hip = R.bawah === 'daster' ? 7.4 : 6.6;
  const rok = R.bawah !== 'celana';
  const skirt = rok ? poly(hull([at(P, 1, -hip), at(P, 1, hip), [kFk[0] + 4.6 * gm, kFk[1]], [kFk[0] - 4.4 * gm, kFk[1]], [kBk[0] + 4.4 * gm, kBk[1]], [kBk[0] - 4.6 * gm, kBk[1]],
    [hemF[0] + hw, hemF[1] - 3.5], [hemF[0] - hw, hemF[1] - 3.5], [hemB[0] + hw, hemB[1] - 3.5], [hemB[0] - hw, hemB[1] - 3.5]])) : '';

  const neckA = at(S, -1, 0.6);
  const neckB: V = [C[0] - hUp[0] * 5, C[1] - hUp[1] * 5];
  const cs = Math.cos(HA), sn = Math.sin(HA);
  const hp = (f: number, u: number): V => [C[0] + cs * f + hUp[0] * u, C[1] + sn * f + hUp[1] * u]; // titik relatif kepala: f = ke depan, u = ke atas
  const rambutLaki = smooth([hp(-6.8, 0.5), hp(-4, 6.8), hp(3, 7.6), hp(6.6, 4.2), hp(0, 2)]);
  const rambut = (() => {
    switch (R.rambut) {
      case 'sanggul': return R.konde === 'belakang'
        ? <><ellipse cx={hp(-7.4, 2.2)[0]} cy={hp(-7.4, 2.2)[1]} rx={3.4} ry={3.9} /><circle cx={hp(-0.6, 0)[0]} cy={hp(-0.6, 0)[1]} r={6.6} /></>
        : <><circle cx={hp(-1.2, 8.6)[0]} cy={hp(-1.2, 8.6)[1]} r={3.7} /><circle cx={hp(-0.6, 0)[0]} cy={hp(-0.6, 0)[1]} r={6.6} /></>;
      case 'terurai': {
        // rambut panjang jatuh di punggung, ujungnya bergerak sedikit mengikuti badan
        // ujung rambut paling banyak tertiup, sedikit terangkat saat angin kencang
        const ujung = geser(at(S, -16, -6.5), 12), tengah = geser(at(S, -4, -7.5), 5);
        if (wAngin) { ujung[1] -= Math.abs(wAngin) * 5; tengah[1] -= Math.abs(wAngin) * 1.5; }
        const helai = Math.abs(wAngin) > 0.25 ? [0, 1, 2].map((k) => {
          const a0 = at(S, -6 - k * 4, -6.5), e: V = [ujung[0] + wAngin * (5 + k * 3), ujung[1] - 2 + k * 3 - Math.abs(wAngin) * 2];
          const ombak = Math.sin(tNow * 6.5 + k * 1.7) * 3;
          return <path key={k} d={`M ${a0[0]} ${a0[1]} C ${a0[0] + (e[0] - a0[0]) * 0.35} ${a0[1] - 3 + ombak} ${a0[0] + (e[0] - a0[0]) * 0.7} ${e[1] + 3 - ombak} ${e[0]} ${e[1] + ombak * 0.6}`} strokeWidth={1.1} fill="none" />;
        }) : null;
        return <><circle cx={hp(-0.6, 0.4)[0]} cy={hp(-0.6, 0.4)[1]} r={7} /><path d={smooth([hp(-6.6, 3), hp(-7.6, -4), tengah, ujung, geser(at(S, -15, -1.5), 6), at(S, -2, -1), hp(-2, -5)])} />{helai}</>;
      }
      case 'kerudung': return <><circle cx={C[0]} cy={C[1]} r={7.4} /><path d={smooth([hp(-7, 2), hp(0, 8), hp(6.6, 2.6), hp(4.6, -6), geser(at(S, -2, 7.5), 3), geser(at(S, -5, 0), 4), geser(at(S, -2, -7.5), 3)])} /></>;
      case 'kuncir': return <><circle cx={hp(-0.6, 0)[0]} cy={hp(-0.6, 0)[1]} r={6.6} /><path d={smooth([hp(-5.6, 3.6), geser(hp(-11, 1), 1.5), geser(hp(-12, -6), 3), geser(hp(-8, -3), 2.2), hp(-5, 0.5)])} /></>;
      case 'pendek': return <path d={rambutLaki} />;
      case 'peci': return <><path d={rambutLaki} /><path d={poly([hp(-6.4, 3.4), hp(6.4, 3.4), hp(5.8, 7.6 + (R.peciTinggi ?? 0)), hp(-5.8, 7.6 + (R.peciTinggi ?? 0))])} /></>;
      case 'caping': return <path d={poly([hp(-15, 3.4), hp(15, 3.4), hp(0, 12)])} />;
      case 'blangkon': return <><path d={rambutLaki} />
        <path d={smooth([hp(-7.2, 1.6), hp(-6.4, 6.6), hp(0, 8.4), hp(6.2, 6), hp(6.6, 2.2), hp(0, 3.2)])} />
        <ellipse cx={hp(-8.2, -0.6)[0]} cy={hp(-8.2, -0.6)[1]} rx={3} ry={3.4} />
        <path d={poly([hp(-7.6, -2.4), hp(-11.4, -6.4), hp(-9.4, -6.6), hp(-6.6, -3.4)])} /></>;
      default: return null;
    }
  })();
  const face = (
    <g transform={kepala !== 1 ? `translate(${C[0]} ${C[1]}) scale(${kepala}) translate(${-C[0]} ${-C[1]})` : undefined}>
      {/* kepala: tengkorak + dagu sedikit menonjol ke depan */}
      <ellipse cx={C[0]} cy={C[1]} rx={6.4} ry={7} transform={`rotate(${pose.lean + pose.head} ${C[0]} ${C[1]})`} />
      <ellipse cx={C[0] + Math.cos(HA) * 3.2 - hUp[0] * 3.4} cy={C[1] + Math.sin(HA) * 3.2 - hUp[1] * 3.4} rx={3.4} ry={3.2} />
      {R.warnaRambut && !siluet ? <g fill={R.warnaRambut} stroke={R.warnaRambut}>{rambut}</g> : rambut}
      {wajah && (
        // wajah pucat samar: oval putih kebiruan di sisi depan kepala, mata cekung gelap, senyum tipis; tepi dikaburkan
        <g stroke="none" filter={`url(#${fid})`}>
          <defs><filter id={fid} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={0.55} /></filter></defs>
          <ellipse cx={hp(1.4, -0.4)[0]} cy={hp(1.4, -0.4)[1]} rx={6.6} ry={7.6} transform={`rotate(${pose.lean + pose.head} ${hp(1.4, -0.4)[0]} ${hp(1.4, -0.4)[1]})`} fill={wajah} opacity={0.12 * wajahO / 0.55} />
          <ellipse cx={hp(1.8, -0.6)[0]} cy={hp(1.8, -0.6)[1]} rx={4.6} ry={6} transform={`rotate(${pose.lean + pose.head} ${hp(1.8, -0.6)[0]} ${hp(1.8, -0.6)[1]})`} fill={wajah} opacity={wajahO} />
          <ellipse cx={hp(3.6, 1.4)[0]} cy={hp(3.6, 1.4)[1]} rx={0.8} ry={1.1} fill={col} opacity={0.5} />
          <ellipse cx={hp(0.6, 1.4)[0]} cy={hp(0.6, 1.4)[1]} rx={0.65} ry={0.9} fill={col} opacity={0.4} />
          {luka > 0 && <g fill={col} stroke={col} strokeWidth={0.28} opacity={0.75 * luka}>
            {[[2.6, 3.2, 1.6], [4.6, -0.4, 1.4], [1.2, -3.8, 1.8], [3.4, -5.6, 1.2], [0.4, 1.8, 1.2]].map(([a, b, l], i) => <path key={`k${i}`} d={`M ${hp(a, b)[0]} ${hp(a, b)[1]} l ${l} ${0.35}`} fill="none" />)}
            {[[3.2, 0.6], [1.6, -1.6], [4.2, -3.2], [2.2, 4.2], [0.8, -6], [5.2, 1.8], [2.8, -2.4]].map(([a, b], i) => <circle key={`l${i}`} cx={hp(a, b)[0]} cy={hp(a, b)[1]} r={0.38 + (i % 3) * 0.12} stroke="none" />)}
          </g>}
          {senyum > 0 && <path d={`M ${hp(0.4, -2.6)[0]} ${hp(0.4, -2.6)[1]} Q ${hp(2.6, -2.6 - senyum * 1.6)[0]} ${hp(2.6, -2.6 - senyum * 1.6)[1]} ${hp(5, -2.2)[0]} ${hp(5, -2.2)[1]}`} stroke={col} strokeWidth={0.45} fill="none" opacity={senyum * 0.7} />}
        </g>
      )}
      {R.jenggot && (
        <g stroke="none" fill={wajah ? '#cfd3d2' : col} opacity={wajah ? 0.75 : 1}>
          <path d={`M ${hp(4.4, -2.2)[0]} ${hp(4.4, -2.2)[1]} Q ${hp(7.4, -2.6)[0]} ${hp(7.4, -2.6)[1]} ${hp(7.8, -3.8)[0]} ${hp(7.8, -3.8)[1]} Q ${hp(5.6, -3.4)[0]} ${hp(5.6, -3.4)[1]} ${hp(4, -3)[0]} ${hp(4, -3)[1]} Z`} />
          <path d={`M ${hp(1.6, -5.2)[0]} ${hp(1.6, -5.2)[1]} Q ${hp(4.6, -6)[0]} ${hp(4.6, -6)[1]} ${hp(5.4, -5)[0]} ${hp(5.4, -5)[1]} Q ${hp(5.6, -10)[0]} ${hp(5.6, -10)[1]} ${hp(4.6, -13)[0]} ${hp(4.6, -13)[1]} Q ${hp(2.2, -9.4)[0]} ${hp(2.2, -9.4)[1]} ${hp(0.6, -6.4)[0]} ${hp(0.6, -6.4)[1]} Z`} />
        </g>
      )}
      {R.kacamata && (
        <g fill="none" strokeWidth={0.45} stroke={wajah ? '#3a3a3a' : '#d8c29a'} opacity={wajah ? 0.7 : 0.55}>
          <circle cx={hp(4.2, 1.3)[0]} cy={hp(4.2, 1.3)[1]} r={1.5} />
          <path d={`M ${hp(2.7, 1.5)[0]} ${hp(2.7, 1.5)[1]} L ${hp(-2.4, 2.2)[0]} ${hp(-2.4, 2.2)[1]}`} />
        </g>
      )}
      {R.telinga && <path d={`M ${hp(-1, 1)[0]} ${hp(-1, 1)[1]} L ${hp(-9.5, 6.5)[0]} ${hp(-9.5, 6.5)[1]} L ${hp(-3.5, -2.5)[0]} ${hp(-3.5, -2.5)[1]} Z`} />}
    </g>
  );

  return (
    <g transform={`translate(${x} ${y})${rot ? ` rotate(${rot * dir})` : ''} scale(${s * dir} ${s})`} fill={col} stroke={col} opacity={opacity}>
      {holdBack}
      {/* lengan belakang */}
      {line(S, AB.el, 4.8)}{line(AB.el, AB.hd, 4)}<circle cx={AB.hd[0]} cy={AB.hd[1]} r={2.5} stroke="none" />
      {/* kaki */}
      {line(P, kB, (rok ? 7 : 8.4) * gm)}{line(kB, fB, (rok ? 5.4 : 6.6) * gm)}{foot(fB, 'fb')}
      {line(P, kF, (rok ? 7 : 8.4) * gm)}{line(kF, fF, (rok ? 5.4 : 6.6) * gm)}{foot(fF, 'ff')}
      {rok && <path d={skirt} stroke="none" />}
      {rok && R.sarungKotak && !siluet && (
        <g stroke="none">
          <defs><clipPath id={`${fid}-sk`}><path d={skirt} /></clipPath></defs>
          <g clipPath={`url(#${fid}-sk)`} opacity={0.22}>
            {Array.from({ length: 9 }, (_, i) => <rect key={`h${i}`} x={-30} y={P[1] - 2 + i * 3.4} width={60} height={0.9} fill="#c9a26a" />)}
            {Array.from({ length: 14 }, (_, i) => <rect key={`v${i}`} x={-24 + i * 3.4} y={P[1] - 4} width={0.9} height={40} fill="#c9a26a" />)}
          </g>
        </g>
      )}
      <path d={torso} stroke="none" />
      {line(neckA, neckB, 4.2)}
      {R.koko && !siluet && (
        <g stroke="none">
          <path d={`M ${at(S, 0.5, 2.6)[0]} ${at(S, 0.5, 2.6)[1]} L ${at(S, 3.2, 2.2)[0]} ${at(S, 3.2, 2.2)[1]} L ${at(S, 3.2, 3.8)[0]} ${at(S, 3.2, 3.8)[1]} L ${at(S, 0.5, 4.2)[0]} ${at(S, 0.5, 4.2)[1]} Z`} />
          {[3, 8, 13].map((f) => <circle key={f} cx={at(S, -f, 5.6)[0]} cy={at(S, -f, 5.6)[1]} r={0.45} fill="#8a6a44" opacity={0.8} />)}
        </g>
      )}
      {face}
      {R.selendang && (() => {
        // selendang putih seperti Lastri (Penjaga Lilin): pita lebar menutup bahu & punggung atas,
        // ujung depan menjuntai lurus sampai dada/perut dengan rumbai kecil; ujung ikut angin.
        const pj = R.selendangPendek ? 11 : 15;
        const ujungA = geser(at(S, -pj, 9.2), 1.6), ujungB = geser(at(S, -pj - 0.4, 6.6), 1.9);
        return (
          <g fill={siluet ? col : "#ece6da"} stroke="none">
            <path d={smooth([at(S, 1.5, -12), at(S, 3.8, -5), at(S, 4.6, 2), at(S, 2.2, 7.6), at(S, -1, 9.4), ujungA, ujungB, at(S, -5, 6.6), at(S, -5, 2), at(S, -7.5, -5.5), at(S, -7, -12)])} />
            {[0, 1, 2].map((k) => { const p0 = mix(ujungA, ujungB, 0.2 + k * 0.3); return <path key={k} d={`M ${p0[0] - 0.5} ${p0[1]} l 0.5 1.6 l 0.5 -1.6 Z`} />; })}
            {!siluet && <path d={smooth([at(S, 0, -10), at(S, 1.5, 3), at(S, -4.5, 3.6), at(S, -6, -8)])} fill="#d6cfc1" opacity={0.6} />}
          </g>
        );
      })()}
      {R.selubung && (
        // kain hitam disampirkan dari kepala: tudung mengikuti bentuk kepala, jatuh di bahu sampai lutut; kaki tetap terlihat
        <path d={smooth([hp(-8.4, 2.6), hp(-4, 8.6), hp(3, 8.8), hp(7.6, 3), hp(6.4, -4), at(S, 0.5, 8.6), geser(at(P, -12, 9.6), 2.2), geser(at(P, -15, 3), 2.6), geser(at(P, -13, -9.6), 2.4), at(S, -2, -9.2), hp(-8, -4)])} stroke="none" />
      )}

      {/* lengan depan */}
      {line(S, AF.el, 5)}{line(AF.el, AF.hd, 4.2)}
      <g transform={`translate(${AF.hd[0]} ${AF.hd[1]}) rotate(${-(pose.aF[0] + pose.aF[1])})`} stroke="none">
        <ellipse cx={0} cy={1.4} rx={2.3} ry={3.2} />
        {/* jari */}
        <path d="M -1.6 2.6 L -2.2 6.2 M -0.4 3 L -0.6 6.8 M 0.8 3 L 1.1 6.6 M 1.9 2.4 L 2.7 5.6" stroke={col} strokeWidth={0.8} strokeLinecap="round" fill="none" />
        {hold}
      </g>
    </g>
  );
};

/** bedong bayi putih bercahaya */
export const Bedong: React.FC<{ id: string; x: number; y: number; s: number; rot?: number; gunting?: number; o?: number }> = ({ id, x, y, s, rot = 0, gunting = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s} ${s * 0.8})`} opacity={o}>
    <defs>
      <filter id={`${id}-bl`} x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="3" /></filter>
      <radialGradient id={`${id}-g`} cx="0.45" cy="0.4" r="0.7"><stop offset="0" stopColor="#fbf6ea" /><stop offset="1" stopColor="#d9d0bd" /></radialGradient>
    </defs>
    <path d="M -46 0 C -46 -14 -36 -20 -27 -18 C -20 -24 30 -24 44 -10 C 52 -2 46 12 30 16 C 10 20 -24 20 -34 14 C -44 12 -46 6 -46 0 Z" fill="#fff4dc" opacity={0.6} filter={`url(#${id}-bl)`} />
    <path d="M -46 0 C -46 -14 -36 -20 -27 -18 C -20 -24 30 -24 44 -10 C 52 -2 46 12 30 16 C 10 20 -24 20 -34 14 C -44 12 -46 6 -46 0 Z" fill={`url(#${id}-g)`} />
    {gunting > 0 && (
      <g transform="translate(-6 -10) scale(0.5)" opacity={gunting} stroke={INK} fill="none" strokeWidth={2.6}>
        <circle cx={-4} cy={-3} r={3.6} /><circle cx={-4} cy={5} r={3.6} /><path d="M 0 -1 L 12 3 M 0 3 L 12 -1" />
      </g>
    )}
  </g>
);

/** gunting kecil siluet (dipegang tangan) */
export const Gunting: React.FC<{ s?: number; glint?: number }> = ({ s = 1, glint = 0 }) => (
  <g transform={`scale(${s})`}>
    <g stroke={INK} fill="none" strokeWidth={0.9}>
      <circle cx={-1.6} cy={5} r={1.7} /><circle cx={1.6} cy={5} r={1.7} />
    </g>
    <path d="M -0.6 6.2 L 0.4 15 L 0.9 15 L 0.4 6.2 Z M 0.6 6.2 L -0.2 15 L -0.7 15 L -0.2 6.2 Z" fill={INK} />
    {glint > 0 && <line x1={0.3} y1={8} x2={0.6} y2={14} stroke="#ffe7b0" strokeWidth={0.5} opacity={glint} />}
  </g>
);


/**
 * Bayangan tokoh/benda dari satu lampu. Bungkus elemen (mis. <Figure>) dengan ini:
 *   <Bayangan id="b1" lampu={{ x: 760, y: 545 }} lantai={1215} di={sx} dinding={1.35}><Figure .../></Bayangan>
 * - Bayangan lantai: jatuh menjauhi lampu, makin panjang kalau lampu makin rendah atau makin jauh ke samping.
 * - Bayangan dinding (opsional, untuk dalam ruangan): bentuk tokoh diperbesar dari titik lampu, kabur, terpotong di garis lantai.
 * Elemen aslinya digambar di atas bayangan.
 */
/**
 * Garis cahaya tepi (rim light): sisi siluet yang menghadap lampu tersorot tipis hangat, supaya tokoh hitam
 * terpisah dari latar gelap. pusat = titik tengah tokoh, lampu = sumber cahaya (koordinat adegan).
 */
export const TepiCahaya: React.FC<{ id: string; lampu: { x: number; y: number }; pusat: [number, number]; kuat?: number; warna?: string; tebal?: number; children: React.ReactNode }> = ({ id, lampu, pusat, kuat = 1, warna = '#ffc27a', tebal = 3.2, children }) => {
  const dx = lampu.x - pusat[0], dy = lampu.y - pusat[1], d = Math.hypot(dx, dy) || 1;
  const ox = (dx / d) * tebal, oy = (dy / d) * tebal;
  return (
    <g>
      <defs>
        <filter id={`${id}-f`} x="-20%" y="-20%" width="140%" height="140%">
          <feFlood floodColor={warna} />
          <feComposite in2="SourceAlpha" operator="in" />
          <feGaussianBlur stdDeviation={0.8} />
        </filter>
        <filter id={`${id}-h`} x="-40%" y="-40%" width="180%" height="180%">
          <feFlood floodColor={warna} />
          <feComposite in2="SourceAlpha" operator="in" />
          <feGaussianBlur stdDeviation={7} />
        </filter>
      </defs>
      <g opacity={0.22 * kuat} filter={`url(#${id}-h)`} transform={`translate(${ox * 1.5} ${oy * 1.5})`}>{children}</g>
      <g opacity={0.85 * kuat} filter={`url(#${id}-f)`} transform={`translate(${ox} ${oy})`}>{children}</g>
      {children}
    </g>
  );
};

export const Bayangan: React.FC<{
  id: string; lampu: { x: number; y: number }; lantai: number; di: number;
  dinding?: number; kuatLantai?: number; kuatDinding?: number; tepi?: number; children: React.ReactNode;
}> = ({ id, lampu, lantai, di, dinding, kuatLantai = 0.6, kuatDinding = 0.32, tepi = 1, children }) => {
  const H = Math.max(80, lantai - lampu.y);
  const kx = Math.max(-2.6, Math.min(2.6, ((di - lampu.x) / H) * 1.1));
  const ky = 0.16;
  const f = dinding ?? 1;
  return (
    <g>
      <defs>
        {[['bl', 3], ['bw', 7]].map(([k, sd]) => (
          <filter key={k} id={`${id}-${k}`} x="-60%" y="-60%" width="220%" height="220%">
            <feFlood floodColor="#050201" />
            <feComposite in2="SourceAlpha" operator="in" />
            <feGaussianBlur stdDeviation={sd} />
          </filter>
        ))}
        <clipPath id={`${id}-cw`}><rect x={-5000} y={-5000} width={10000} height={5000 + lantai} /></clipPath>
        <clipPath id={`${id}-cf`}><rect x={-5000} y={lantai - 2} width={10000} height={5000} /></clipPath>
      </defs>
      {dinding && (
        <g clipPath={`url(#${id}-cw)`} opacity={kuatDinding}>
          <g filter={`url(#${id}-bw)`}><g transform={`matrix(${f} 0 0 ${f} ${lampu.x * (1 - f)} ${lampu.y * (1 - f)})`}>{children}</g></g>
        </g>
      )}
      <g clipPath={`url(#${id}-cf)`} opacity={kuatLantai}>
        <g filter={`url(#${id}-bl)`}><g transform={`matrix(1 0 ${-kx} ${-ky} ${kx * lantai} ${(1 + ky) * lantai})`}>{children}</g></g>
      </g>
      {tepi > 0 ? <TepiCahaya id={`${id}-tc`} lampu={lampu} pusat={[di, lantai - 220]} kuat={tepi}>{children}</TepiCahaya> : children}
    </g>
  );
};

/** Titik tengah kepala tokoh di layar (sama dengan perhitungan <Figure>), untuk close-up kamera. */
export const kepalaDi = (x: number, y: number, s0: number, pose0: Pose, kind: NamaPreset | Rupa, dir: 1 | -1 = 1): [number, number] => {
  const R: Rupa = typeof kind === 'string' ? PRESET[kind] : kind;
  const tg = R.tinggi ?? 1, bk = R.bungkuk ?? 0, s = s0 * tg;
  const pose: Pose = bk ? { ...pose0, lean: pose0.lean + bk, head: pose0.head - bk * 0.6 } : pose0;
  const rad = (d: number) => (d * Math.PI) / 180;
  const leg = (h: number, k: number) => Math.cos(rad(h)) * 23 + Math.cos(rad(h - k)) * 23;
  const hipH = Math.max(leg(...pose.lF), leg(...pose.lB)) + 2.5;
  const L = rad(pose.lean), HA = rad(pose.lean + pose.head);
  const S: [number, number] = [Math.sin(L) * 31, -hipH - Math.cos(L) * 31];
  const LH = 10.5 + (R.leher ?? 0);
  const C: [number, number] = [S[0] + Math.sin(HA) * LH + Math.cos(HA) * 1.2, S[1] - Math.cos(HA) * LH + Math.sin(HA) * 1.2];
  return [x + C[0] * s * dir, y + C[1] * s];
};
