import React from 'react';
import { Glow, INK, W, H } from './kit';
import { acak, Beringin, Kabut, Lapis, Tanah, warnaJarak } from './luar';
import { BarisHutan, GarisHutan, Pakis, PohonHutan } from './hutan';

/**
 * Aset jalan hutan malam berhujan dan truk tua (dibuat untuk "Penumpang Hujan", bisa dipakai lagi).
 * Semua siluet kelir: badan hitam, cahaya hangat dari lampu truk / lampu kabin.
 */

const KAYU = '#3a2213';

// ----------------------------------------------------------------- hujan, kilat, percikan
/** Hujan: garis-garis miring jatuh terus. lebat = jumlah garis, miring = derajat, o = keburaman. */
export const Hujan: React.FC<{ t: number; lebat?: number; miring?: number; o?: number; col?: string; seed?: number; panjang?: number; w?: number; h?: number }> = ({
  t, lebat = 220, miring = 12, o = 0.35, col = '#e9d8b8', seed = 3, panjang = 70, w = W, h = H,
}) => {
  const r = acak(seed * 41);
  const dx = Math.tan((miring * Math.PI) / 180);
  return (
    <g stroke={col} strokeLinecap="round" opacity={o}>
      {Array.from({ length: lebat }, (_, i) => {
        const x0 = r() * (w + 400) - 200, v = 1700 + r() * 900, fase = r() * 3000, L = panjang * (0.6 + r() * 0.8);
        const y = ((t * v + fase) % (h + 300)) - 150;
        const x = x0 + y * dx;
        return <line key={i} x1={x} y1={y} x2={x - L * dx} y2={y - L} strokeWidth={1 + r() * 1.6} opacity={0.4 + r() * 0.6} />;
      })}
    </g>
  );
};

/** Intensitas kilat (0..1) pada waktu t; waktu = detik saat kilat menyambar. */
export const kilat = (t: number, waktu: number[]) => {
  let v = 0;
  for (const k of waktu) {
    const d = t - k;
    if (d >= 0 && d < 0.6) v = Math.max(v, d < 0.08 ? 1 : d < 0.16 ? 0.25 : d < 0.24 ? 0.8 : Math.max(0, 0.8 - (d - 0.24) * 2.4));
  }
  return v;
};
export const Kilat: React.FC<{ v: number; col?: string }> = ({ v, col = '#dfe6f0' }) => (v > 0 ? <rect x={-500} y={-500} width={W + 1000} height={H + 1000} fill={col} opacity={v * 0.55} style={{ mixBlendMode: 'screen' }} /> : null);

/** Percikan air hujan di garis tanah / genangan. */
export const Percikan: React.FC<{ t: number; y: number; x0?: number; x1?: number; n?: number; o?: number; seed?: number }> = ({ t, y, x0 = 0, x1 = W, n = 40, o = 0.5, seed = 5 }) => {
  const r = acak(seed * 13);
  return (
    <g stroke="#e9d8b8" fill="none" strokeWidth={1.6} opacity={o}>
      {Array.from({ length: n }, (_, i) => {
        const x = x0 + r() * (x1 - x0), per = 0.35 + r() * 0.4, f = ((t + r() * per) % per) / per;
        const a = 6 + f * 14;
        return <path key={i} d={`M ${x - a} ${y + 2} Q ${x - a * 0.5} ${y - a * 0.9} ${x} ${y - 2} Q ${x + a * 0.5} ${y - a * 0.9} ${x + a} ${y + 2}`} opacity={1 - f} />;
      })}
    </g>
  );
};

/** Genangan memantulkan cahaya. */
export const Genangan: React.FC<{ x: number; y: number; w: number; t: number; terang?: number }> = ({ x, y, w, t, terang = 0.5 }) => (
  <g>
    <ellipse cx={x} cy={y} rx={w / 2} ry={w * 0.06} fill="#c89050" opacity={terang * 0.45} />
    {[0, 1, 2].map((i) => {
      const f = ((t * 0.9 + i / 3) % 1);
      return <ellipse key={i} cx={x + (i - 1) * w * 0.22} cy={y} rx={4 + f * w * 0.12} ry={(4 + f * w * 0.12) * 0.25} fill="none" stroke="#f0d6a6" strokeWidth={1.4} opacity={(1 - f) * terang} />;
    })}
  </g>
);

// ----------------------------------------------------------------- truk tampak samping
/**
 * Truk tua tampak samping, menghadap kanan (dir=-1 menghadap kiri). (x,y) = tengah bawah roda.
 * Kabin di depan, bak kayu berpapan di belakang. lampu = sorot lampu depan, kabin = lampu kabin menyala,
 * pintu = pintu kabin terbuka (0..1), maju = jarak tempuh (roda berputar), goyang = guncangan mesin.
 * penumpang = isi jendela kabin (koordinat lokal truk, jendela x 150..285, y -318..-228).
 */
export const Truk: React.FC<{
  id: string; x: number; y: number; s?: number; dir?: 1 | -1; t: number;
  lampu?: number; kabin?: number; pintu?: number; maju?: number; goyang?: number; asap?: number; rem?: number;
  penumpang?: React.ReactNode; col?: string;
}> = ({ id, x, y, s = 1, dir = 1, t, lampu = 1, kabin = 0.3, pintu = 0, maju = 0, goyang = 0.3, asap = 0.5, rem = 0, penumpang, col = INK }) => {
  const by = Math.sin(t * 23) * 1.6 * goyang + Math.sin(t * 7.3) * 1.2 * goyang;
  const rot = (maju / 56) * (180 / Math.PI);
  const roda = (rx: number) => (
    <g transform={`translate(${rx} -56)`}>
      <circle r={58} fill={col} />
      <circle r={30} fill="none" stroke="#2a1a10" strokeWidth={4} />
      <g transform={`rotate(${rot})`} stroke="#2a1a10" strokeWidth={4}>{[0, 60, 120].map((a) => <line key={a} x1={-24 * Math.cos((a * Math.PI) / 180)} y1={-24 * Math.sin((a * Math.PI) / 180)} x2={24 * Math.cos((a * Math.PI) / 180)} y2={24 * Math.sin((a * Math.PI) / 180)} />)}</g>
      <circle r={7} fill="#2a1a10" />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s * dir} ${s})`}>
      <defs>
        <linearGradient id={`${id}-beam`} x1="310" y1="0" x2="1300" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffe2a8" stopOpacity={0.75} />
          <stop offset="0.35" stopColor="#f3b965" stopOpacity={0.35} />
          <stop offset="1" stopColor="#f3b965" stopOpacity={0} />
        </linearGradient>
        <clipPath id={`${id}-win`}><rect x={150} y={-318} width={135} height={90} rx={8} /></clipPath>
      </defs>
      {/* sorot lampu depan */}
      {lampu > 0 && <path d="M 308 -165 L 1400 -330 L 1400 40 Z" fill={`url(#${id}-beam)`} opacity={lampu} />}
      {lampu > 0 && <ellipse cx={700} cy={0} rx={420} ry={26} fill="#f0c27a" opacity={0.28 * lampu} />}
      {/* asap knalpot */}
      {asap > 0 && Array.from({ length: 6 }, (_, i) => {
        const f = (t * 0.6 + i / 6) % 1;
        return <circle key={i} cx={-400 - f * 220} cy={-96 - f * 90 + Math.sin(t * 2 + i) * 6} r={12 + f * 40} fill="#6a5a4a" opacity={(1 - f) * 0.35 * asap} />;
      })}
      <g transform={`translate(0 ${by})`}>
        {/* sasis */}
        <rect x={-390} y={-132} width={700} height={30} fill={col} />
        <rect x={-405} y={-108} width={40} height={14} fill={col} />
        {/* bak kayu */}
        <rect x={-390} y={-312} width={470} height={186} fill={col} />
        <g stroke={KAYU} strokeWidth={3}>
          {[-280, -248, -216, -184, -152].map((yy) => <line key={yy} x1={-382} y1={yy} x2={72} y2={yy} />)}
          {[-300, -170, -40].map((xx) => <line key={xx} x1={xx} y1={-306} x2={xx} y2={-132} strokeWidth={8} />)}
        </g>
        <rect x={-396} y={-322} width={482} height={14} fill={col} />
        {/* kabin */}
        <path d="M 90 -110 L 90 -348 Q 92 -362 108 -362 L 262 -362 Q 290 -360 300 -330 L 318 -230 L 322 -126 L 322 -110 Z" fill={col} />
        {/* jendela kabin */}
        <rect x={150} y={-318} width={135} height={90} rx={8} fill={kabin > 0 ? '#e9a95c' : '#1a1410'} opacity={kabin > 0 ? 0.35 + kabin * 0.6 : 1} />
        {kabin > 0 && <Glow id={`${id}-kg`} x={215} y={-275} r={110} o={0.25 * kabin} c="#ffd28a" />}
        <g clipPath={`url(#${id}-win)`}>{penumpang}</g>
        <line x1={218} y1={-318} x2={218} y2={-228} stroke={col} strokeWidth={5} />
        {/* pintu & spion */}
        <path d="M 140 -330 L 140 -128 L 296 -128" stroke="#2a1a10" strokeWidth={3} fill="none" />
        <rect x={300} y={-300} width={10} height={50} fill={col} /><rect x={306} y={-318} width={22} height={52} rx={5} fill={col} />
        {/* lampu depan & lampu rem */}
        <circle cx={314} cy={-160} r={12} fill={lampu > 0 ? '#fff0c8' : '#2a1a10'} />
        {lampu > 0 && <Glow id={`${id}-lg`} x={316} y={-160} r={70} o={0.6 * lampu} c="#ffe8b0" />}
        <rect x={-398} y={-150} width={14} height={18} fill={rem > 0 ? '#ff5a3a' : '#5a1a10'} />
        {rem > 0 && <Glow id={`${id}-rg`} x={-400} y={-142} r={60} o={0.5 * rem} c="#ff6a40" />}
        {/* pintu terbuka: ambang menyala, daun pintu berayun ke luar */}
        {pintu > 0 && (
          <g>
            <rect x={142} y={-330} width={152} height={202} fill="#f2be74" opacity={0.85 * pintu} />
            <path d={`M 296 -330 L ${296 + 150 * pintu * 0.55} ${-318 - 20 * pintu} L ${296 + 150 * pintu * 0.55} ${-120 + 14 * pintu} L 296 -128 Z`} fill={col} />
            <path d={`M 296 -128 L ${420} -60 L 0 -60 Z`} fill="#f2be74" opacity={0} />
          </g>
        )}
        {roda(-250)}{roda(-130)}{roda(220)}
        <path d="M 150 -112 Q 220 -186 290 -112 Z" fill={col} />
      </g>
    </g>
  );
};

/** Truk tampak belakang: bak kayu berpapan, lampu belakang merah, roda ganda. (x,y) = tengah bawah. */
export const TrukBelakang: React.FC<{ id: string; x: number; y: number; s?: number; t: number; rem?: number; ketuk?: number; col?: string }> = ({ id, x, y, s = 1, t, rem = 0.4, ketuk = 0, col = INK }) => {
  const gg = ketuk > 0 ? Math.sin(t * 60) * 2.5 * ketuk : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-190} y={-520} width={380} height={110} rx={14} fill={col} />
      <g transform={`translate(${gg} 0)`}>
        <rect x={-280} y={-430} width={560} height={300} fill={col} />
        <g stroke={KAYU} strokeWidth={3}>{[-390, -350, -310, -270, -230, -190].map((yy) => <line key={yy} x1={-270} y1={yy} x2={270} y2={yy} />)}</g>
        <g stroke={KAYU} strokeWidth={9}>{[-180, 0, 180].map((xx) => <line key={xx} x1={xx} y1={-424} x2={xx} y2={-136} />)}</g>
        <rect x={-290} y={-440} width={580} height={16} fill={col} />
      </g>
      <rect x={-300} y={-134} width={600} height={36} fill={col} />
      {[-1, 1].map((k) => (
        <g key={k}>
          <rect x={k * 250 - 26} y={-128} width={52} height={22} fill={rem > 0 ? '#e0452a' : '#4a140c'} />
          {rem > 0 && <Glow id={`${id}-r${k}`} x={k * 250} y={-117} r={90} o={0.45 * rem} c="#ff5a3a" />}
          <rect x={k * 190 - 60} y={-104} width={120} height={104} rx={14} fill={col} />
          <rect x={k * 285 - 14} y={-98} width={28} height={80} fill={col} />
        </g>
      ))}
      <rect x={-40} y={-100} width={80} height={60} fill={col} />
      <ellipse cx={0} cy={0} rx={330} ry={14} fill="#c89050" opacity={0.25 * rem} />
    </g>
  );
};

// ----------------------------------------------------------------- dalam kabin
/**
 * Kabin truk tampak potong dari samping (layar penuh 1080x1920): atap, jendela belakang kecil (kiri),
 * kaca depan miring (kanan) dengan hujan dan wiper, dasbor, setir, jok panjang, bohlam kabin.
 * Tokoh duduk di jok: kaki di lantai y=1330, pantat di y≈1130. lampu = nyala bohlam (0..1).
 * luar = isi pemandangan di kaca depan (koordinat layar). belakang = isi jendela belakang.
 */
export const KabinPotong: React.FC<{
  id: string; t: number; lampu?: number; maju?: number; wiper?: number; luar?: React.ReactNode; belakang?: React.ReactNode; children?: React.ReactNode; dasbor?: number;
}> = ({ id, t, lampu = 1, maju = 1, wiper = 1, luar, belakang, children, dasbor = 1 }) => {
  const fl = lampu * (1 + (Math.sin(t * 19) * 0.5 + Math.sin(t * 31) * 0.3) * 0.06);
  const wa = wiper ? Math.sin(t * 2.6) * 26 : -24;
  const r = acak(19);
  return (
    <g>
      <defs>
        <clipPath id={`${id}-kd`}><path d="M 860 560 L 1080 560 L 1080 1010 L 1010 1010 Z" /></clipPath>
        <clipPath id={`${id}-jb`}><rect x={120} y={660} width={150} height={120} rx={10} /></clipPath>
        <radialGradient id={`${id}-dl`} cx={540} cy={600} r={760} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#d9a35a" stopOpacity={fl} />
          <stop offset="0.35" stopColor="#8a5424" stopOpacity={fl * 0.9} />
          <stop offset="0.8" stopColor="#2a1408" stopOpacity={1} />
          <stop offset="1" stopColor="#0c0603" stopOpacity={1} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="#0a0503" />
      <rect x={0} y={500} width={W} height={860} fill={`url(#${id}-dl)`} />
      {/* kaca depan: luar gelap berhujan + pohon lewat */}
      <g clipPath={`url(#${id}-kd)`}>
        <rect x={840} y={540} width={260} height={480} fill="#140c08" />
        {luar ?? Array.from({ length: 6 }, (_, i) => {
          const xx = 1080 - (((t * 260 * maju + i * 120) % 720)) + 300;
          return <path key={i} d={`M ${xx} 1010 L ${xx + 10} 700 L ${xx + 40} 700 L ${xx + 50} 1010 Z M ${xx - 40} 760 Q ${xx + 25} 560 ${xx + 90} 760 Z`} fill="#050302" opacity={0.8} />;
        })}
        <Hujan t={t} lebat={40} o={0.5} panjang={40} />
        {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={880 + r() * 200} cy={580 + r() * 420} r={2 + r() * 4} fill="#f2d6a0" opacity={0.35} />)}
      </g>
      <line x1={1010} y1={1010} x2={1010 + Math.sin(((wa + 180) * Math.PI) / 180) * 0} y2={1010} stroke={INK} />
      <g transform={`translate(1000 1000) rotate(${-150 + wa})`}><rect x={0} y={-4} width={300} height={8} fill={INK} /></g>
      {/* jendela belakang kecil */}
      <rect x={120} y={660} width={150} height={120} rx={10} fill="#130b07" />
      <g clipPath={`url(#${id}-jb)`}>{belakang}<Hujan t={t + 3} lebat={20} o={0.35} panjang={30} /></g>
      <g fill={INK}>
        {/* atap, dinding belakang, pilar kaca depan */}
        <rect x={0} y={0} width={W} height={520} />
        <path d="M 0 500 L 1080 500 L 1080 560 L 860 560 Q 300 552 0 560 Z" />
        <rect x={0} y={500} width={110} height={900} />
        <path d="M 830 560 L 872 560 L 1022 1010 L 980 1010 Z" />
        {/* dasbor */}
        <path d="M 760 1000 L 1080 990 L 1080 1110 L 790 1120 Q 750 1060 760 1000 Z" />
        {/* tiang setir + setir (tampak samping, elips tipis) */}
        <line x1={890} y1={1060} x2={790} y2={930} stroke={INK} strokeWidth={18} />
        <ellipse cx={780} cy={915} rx={22} ry={118} transform="rotate(-28 780 915)" fill="none" stroke={INK} strokeWidth={16} />
        {/* jok panjang */}
        <path d="M 150 860 Q 150 840 175 840 L 250 840 Q 280 842 282 880 L 300 1110 L 720 1110 Q 740 1112 740 1135 L 740 1160 L 160 1160 Z" />
        <rect x={200} y={1160} width={480} height={170} />
        {/* lantai & pedal */}
        <rect x={0} y={1330} width={W} height={600} />
        <path d="M 870 1330 L 930 1220 L 950 1226 L 900 1330 Z" />
      </g>
      {/* lampu dasbor */}
      {dasbor > 0 && <g><circle cx={960} cy={1030} r={8} fill="#7fd0a0" opacity={0.7 * dasbor} /><circle cx={1000} cy={1028} r={8} fill="#f0b060" opacity={0.7 * dasbor} /><Glow id={`${id}-db`} x={980} y={1030} r={60} o={0.3 * dasbor} c="#f0c080" /></g>}
      {/* bohlam kabin */}
      <rect x={520} y={520} width={44} height={14} fill={INK} />
      <circle cx={542} cy={546} r={12} fill={lampu > 0.05 ? '#fff0c8' : '#2a1a10'} opacity={0.4 + 0.6 * lampu} />
      {lampu > 0.05 && <Glow id={`${id}-bh`} x={542} y={546} r={180} o={0.45 * fl} c="#ffe0a0" />}
      {children}
    </g>
  );
};

/**
 * Pandangan dari balik kaca depan (layar penuh): jalan hutan menyempit ke titik hilang, pohon lewat di kiri-kanan,
 * sorot lampu di aspal, hujan dan tetes di kaca, wiper berayun, dasbor dan setir di bawah.
 * jauh = isi di ujung jalan (koordinat layar, titik hilang 540,1010). maju = kecepatan.
 */
export const KacaDepan: React.FC<{ id: string; t: number; maju?: number; lampu?: number; wiper?: boolean; jauh?: React.ReactNode; tangan?: boolean; kilatV?: number }> = ({
  id, t, maju = 1, lampu = 1, wiper = true, jauh, tangan = true, kilatV = 0,
}) => {
  const r = acak(23);
  const vx = 540, vy = 1010;
  const wa = wiper ? Math.sin(t * 2.4) * 38 : 30;
  const pohon = (side: number) => Array.from({ length: 7 }, (_, i) => {
    const z = (((i / 7) + t * 0.12 * maju) % 1); // 0 jauh .. 1 dekat
    const k = 0.08 + z * z * 3.2;
    const px = vx + side * (110 + 380 * k), base = vy + 210 * k;
    return { z, el: <g key={`${side}${i}`} transform={`translate(${px} ${base}) scale(${k})`} opacity={Math.min(1, z * 3)}>
      <PohonHutan x={0} y={0} t={t} seed={i * 7 + (side > 0 ? 3 : 0)} tinggi={560} />
      <Pakis x={-side * 60} y={0} s={0.9} t={t} seed={i} />
    </g> };
  }).sort((a, b) => a.z - b.z).map((p) => p.el);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="400" x2="0" y2={vy} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0a0604" /><stop offset="0.8" stopColor="#3a2414" /><stop offset="1" stopColor="#6a4220" />
        </linearGradient>
        <radialGradient id={`${id}-sorot`} cx={vx} cy={1250} r={520} gradientTransform={`translate(0 1250) scale(1 0.45) translate(0 -1250)`} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f6cf8a" stopOpacity={0.95 * lampu} /><stop offset="0.6" stopColor="#c98a44" stopOpacity={0.3 * lampu} /><stop offset="1" stopColor="#c98a44" stopOpacity={0} />
        </radialGradient>
        <clipPath id={`${id}-kaca`}><path d="M 70 420 Q 540 380 1010 420 L 1060 1330 L 20 1330 Z" /></clipPath>
      </defs>
      <rect width={W} height={H} fill="#060302" />
      <g clipPath={`url(#${id}-kaca)`}>
        <rect x={0} y={380} width={W} height={1000} fill={`url(#${id}-sky)`} />
        <path d={`M ${vx - 30} ${vy} L ${vx + 30} ${vy} L 1300 1400 L -220 1400 Z`} fill="#4a2e18" />
        <rect x={0} y={vy - 6} width={W} height={10} fill="#2a1a10" />
        <rect x={0} y={vy} width={W} height={400} fill={`url(#${id}-sorot)`} />
        {[0, 1, 2, 3].map((i) => {
          const z = ((i / 4) + t * 0.35 * maju) % 1, k = 0.1 + z * z * 3;
          return <rect key={i} x={vx - 3 * k} y={vy + 200 * k} width={6 * k} height={30 * k} fill="#e8c890" opacity={0.6 * z} />;
        })}
        <Glow id={`${id}-vg`} x={vx} y={vy - 10} r={160} o={0.25 * lampu} c="#f0c080" />
        {jauh}
        {pohon(-1)}{pohon(1)}
        <Hujan t={t} lebat={160} o={0.45} miring={4} />
        {Array.from({ length: 50 }, (_, i) => {
          const x = r() * W, y = 420 + r() * 900, rr = 3 + r() * 7;
          return <g key={i}><circle cx={x} cy={y} r={rr} fill="#f2d6a0" opacity={0.22} /><circle cx={x - rr * 0.3} cy={y - rr * 0.3} r={rr * 0.35} fill="#fff4dc" opacity={0.35} /></g>;
        })}
        {kilatV > 0 && <rect x={0} y={380} width={W} height={1000} fill="#dfe6f0" opacity={kilatV * 0.45} />}
      </g>
      {/* bingkai kaca & wiper */}
      <path d={`M 0 0 L ${W} 0 L ${W} ${H} L 0 ${H} Z M 70 420 Q 540 380 1010 420 L 1060 1330 L 20 1330 Z`} fill={INK} fillRule="evenodd" />
      <g transform={`translate(300 1320) rotate(${-90 + wa})`}><rect x={-5} y={0} width={10} height={520} fill={INK} /><rect x={-12} y={120} width={6} height={400} fill={INK} /></g>
      <g transform={`translate(820 1320) rotate(${-90 + wa})`}><rect x={-5} y={0} width={10} height={480} fill={INK} /></g>
      {/* dasbor */}
      <path d="M 0 1330 Q 540 1290 1080 1330 L 1080 1920 L 0 1920 Z" fill="#0c0705" />
      <circle cx={230} cy={1400} r={36} fill="none" stroke="#3a2a1a" strokeWidth={4} /><circle cx={320} cy={1400} r={36} fill="none" stroke="#3a2a1a" strokeWidth={4} />
      <circle cx={230} cy={1400} r={30} fill="#f0b060" opacity={0.25} /><circle cx={320} cy={1400} r={30} fill="#f0b060" opacity={0.2} />
      <line x1={230} y1={1400} x2={250} y2={1380} stroke="#f0c080" strokeWidth={3} /><line x1={320} y1={1400} x2={300} y2={1385} stroke="#f0c080" strokeWidth={3} />
      {/* setir (bagian atas) dengan dua tangan */}
      <path d="M 40 1720 Q 275 1380 510 1720" fill="none" stroke={INK} strokeWidth={34} />
      {tangan && (
        <g fill={INK}>
          <ellipse cx={120} cy={1560} rx={44} ry={56} transform="rotate(-30 120 1560)" />
          <ellipse cx={430} cy={1560} rx={44} ry={56} transform="rotate(30 430 1560)" />
          <path d="M 70 1600 L -40 1800 L 60 1840 L 130 1640 Z" /><path d="M 480 1600 L 600 1800 L 500 1840 L 420 1640 Z" />
        </g>
      )}
    </g>
  );
};

/** Kaca spion samping (close-up): lengan spion, cermin oval basah, isi pantulan = pantul (koordinat cermin: tengah 0,0, lebar ±150). */
export const Spion: React.FC<{ id: string; x: number; y: number; s?: number; t: number; pantul?: React.ReactNode }> = ({ id, x, y, s = 1, t, pantul }) => {
  const r = acak(29);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><clipPath id={`${id}-c`}><rect x={-150} y={-210} width={300} height={420} rx={70} /></clipPath>
        <linearGradient id={`${id}-g`} x1="0" y1="-210" x2="0" y2="210" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#3a2818" /><stop offset="1" stopColor="#120a06" /></linearGradient></defs>
      <path d="M 160 -40 L 330 -100 L 340 -70 L 170 0 Z M 160 60 L 330 120 L 320 150 L 150 90 Z" fill={INK} />
      <rect x={-172} y={-232} width={344} height={464} rx={86} fill={INK} />
      <g clipPath={`url(#${id}-c)`}>
        <rect x={-150} y={-210} width={300} height={420} fill={`url(#${id}-g)`} />
        {pantul}
        {Array.from({ length: 26 }, (_, i) => {
          const dy = ((t * (40 + i * 3) + r() * 400) % 420) - 210;
          return <ellipse key={i} cx={-140 + r() * 280} cy={dy} rx={3 + r() * 5} ry={5 + r() * 7} fill="#f2d6a0" opacity={0.3} />;
        })}
        <path d="M -150 -210 L 150 -60 L 150 -20 L -150 -170 Z" fill="#fff" opacity={0.05} />
      </g>
    </g>
  );
};

/** Close-up pedal rem dan sepatu sopir. tekan 0..1. */
export const PedalRem: React.FC<{ tekan: number }> = ({ tekan }) => {
  const a = tekan * 24;
  return (
    <g>
      <rect x={0} y={1460} width={W} height={460} fill={INK} />
      <path d="M 0 1460 L 1080 1400 L 1080 1470 L 0 1520 Z" fill="#1a0f08" />
      <g transform={`translate(700 700) rotate(${a})`}>
        <rect x={-14} y={0} width={28} height={660} fill={INK} />
        <rect x={-110} y={640} width={220} height={60} rx={12} fill={INK} />
        <g stroke="#3a2a1a" strokeWidth={4}>{[-80, -40, 0, 40, 80].map((xx) => <line key={xx} x1={xx} y1={650} x2={xx} y2={690} />)}</g>
      </g>
      <g transform={`translate(${380 + tekan * 120} ${1110 + tekan * 220}) rotate(${-28 + tekan * 14})`} fill={INK}>
        <path d="M -620 -150 L -60 -110 L 300 -60 Q 400 -40 400 40 L 380 90 L -100 90 L -640 40 Z" />
        <rect x={-660} y={-260} width={260} height={320} rx={40} />
      </g>
    </g>
  );
};

/** Close-up setir dari kursi sopir dengan dua tangan mencengkeram; getar = gemetar (0..1). */
export const SetirDekat: React.FC<{ t: number; getar?: number }> = ({ t, getar = 0 }) => {
  const g = (k: number) => (Math.sin(t * 47 + k) * 0.6 + Math.sin(t * 31 + k * 2) * 0.4) * 6 * getar;
  const tangan = (cx: number, cy: number, rot: number, k: number) => (
    <g transform={`translate(${cx + g(k)} ${cy + g(k + 3)}) rotate(${rot})`} fill={INK}>
      <path d="M -70 120 L -90 520 L 90 520 L 70 120 Z" />
      <ellipse cx={0} cy={40} rx={78} ry={100} />
      {[-48, -16, 16, 48].map((fx, i) => <ellipse key={i} cx={fx} cy={-48 - (i % 3) * 6} rx={20} ry={40} />)}
      <ellipse cx={-80} cy={10} rx={22} ry={46} transform="rotate(-30 -80 10)" />
    </g>
  );
  return (
    <g>
      <g transform={`translate(${g(9) * 0.3} 0)`}>
        <circle cx={540} cy={1250} r={430} fill="none" stroke={INK} strokeWidth={70} />
        <path d="M 540 1250 L 160 1330 M 540 1250 L 920 1330 M 540 1250 L 540 1680" stroke={INK} strokeWidth={60} />
        <circle cx={540} cy={1250} r={110} fill={INK} />
        <circle cx={540} cy={1250} r={36} fill="#3a2a1a" />
      </g>
      {tangan(170, 930, -40, 1)}{tangan(910, 930, 40, 5)}
    </g>
  );
};

/** Teks ketukan besar bergetar (TOK... TOK...). muncul = waktu tiap kata muncul. */
export const TeksKetuk: React.FC<{ t: number; muncul: number[]; y?: number; teks?: string }> = ({ t, muncul, y = 820, teks = 'TOK' }) => (
  <g>
    {muncul.map((m, i) => {
      if (t < m) return null;
      const f = Math.min(1, (t - m) / 0.12), gg = t - m < 0.3 ? Math.sin((t - m) * 90) * 8 : 0;
      return <text key={i} x={270 + i * 270 + gg} y={y + i * 40} textAnchor="middle" fontFamily="SpecialElite" fontSize={110 * (1.3 - f * 0.3)} fill="#efe3cc" opacity={f * 0.9}>{teks}</text>;
    })}
  </g>
);

/** Filter kilas balik: sepia pudar + pinggir gelap. Bungkus adegan masa lalu dengannya. */
export const KilasBalik: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <g>
    <defs>
      <filter id={`${id}-sp`}>
        <feColorMatrix type="matrix" values="0.42 0.5 0.12 0 0.03  0.34 0.44 0.1 0 0.02  0.24 0.32 0.08 0 0.01  0 0 0 1 0" />
      </filter>
      <radialGradient id={`${id}-vg`} cx="0.5" cy="0.45" r="0.7"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.8" /></radialGradient>
    </defs>
    <g filter={`url(#${id}-sp)`}>{children}</g>
    <rect width={W} height={H} fill={`url(#${id}-vg)`} />
  </g>
);

/**
 * Jalan hutan malam berhujan (layar penuh): langit gelap, barisan pohon jauh dan tengah, beringin raksasa (opsional),
 * jalan tanah dengan genangan di y=tanah, pohon dekat di kiri/kanan. pan = geser paralaks. Isi tengah (truk, tokoh) lewat children,
 * depan = pohon/semak paling depan (digambar sesudah children).
 */
export const JalanHutan: React.FC<{
  id: string; t: number; pan?: number; tanah?: number; beringin?: { x: number; s?: number } | null; children?: React.ReactNode; depan?: boolean; terang?: number; kilatV?: number;
}> = ({ id, t, pan = 0, tanah = 1250, beringin = null, children, depan = true, terang = 1, kilatV = 0 }) => {
  const r = acak(31);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2={tanah} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#060304" /><stop offset="0.55" stopColor="#1e120c" /><stop offset="0.9" stopColor={terang > 0.6 ? '#5a3418' : '#3a2212'} /><stop offset="1" stopColor="#7a4a22" />
        </linearGradient>
      </defs>
      <rect x={-500} y={-500} width={W + 1000} height={H + 1000} fill={`url(#${id}-sky)`} />
      {kilatV > 0 && <rect x={-500} y={-500} width={W + 1000} height={tanah + 500} fill="#c8d2e0" opacity={kilatV * 0.5} />}
      <Lapis k={0.08} pan={pan}><GarisHutan y={tanah - 230} tinggi={260} col={warnaJarak('malam', 0.82)} seed={4} t={t} /></Lapis>
      <Kabut id={`${id}-k1`} y={tanah - 230} t={t} o={0.2} tebal={170} col="#a07448" />
      <Lapis k={0.2} pan={pan}><GarisHutan y={tanah - 120} tinggi={330} col={warnaJarak('malam', 0.66)} seed={9} t={t} /></Lapis>
      <Kabut id={`${id}-k2`} y={tanah - 60} t={t + 20} o={0.14} tebal={140} col="#a07448" />
      <Lapis k={0.45} pan={pan}><BarisHutan y={tanah - 30} tinggi={640} col={warnaJarak('malam', 0.46)} seed={17} rapat={200} t={t} /></Lapis>
      {beringin && <Lapis k={0.5} pan={pan}><Beringin x={beringin.x} y={tanah - 20} s={beringin.s ?? 1.4} t={t} col={warnaJarak('malam', 0.33)} /></Lapis>}
      <Lapis k={0.7} pan={pan}><BarisHutan y={tanah - 4} tinggi={900} col={warnaJarak('malam', 0.2)} seed={23} rapat={560} t={t} sulur={4} x0={-700} x1={1800} /></Lapis>
      <Lapis k={1} pan={pan}>
        <Tanah y={tanah} col="#1a0d07" />
        {Array.from({ length: 6 }, (_, i) => <Genangan key={i} x={-200 + i * 420 + r() * 120} y={tanah + 40 + r() * 120} w={160 + r() * 160} t={t + i} terang={0.35 * terang} />)}
      </Lapis>
      {children}
      {depan && (
        <Lapis k={1.6} pan={pan}>
          <PohonHutan x={-10} y={tanah + 420} s={2.4} t={t} seed={41} tinggi={1000} tebal={1.6} sulur={5} polos />
          <PohonHutan x={1110} y={tanah + 420} s={2.2} t={t} seed={43} tinggi={1000} tebal={1.5} sulur={5} polos />
          <Pakis x={60} y={tanah + 140} s={2.2} t={t} seed={3} />
          <Pakis x={1020} y={tanah + 150} s={2} t={t} seed={5} />
        </Lapis>
      )}
      <Hujan t={t} lebat={200} o={0.35} />
      <Percikan t={t} y={tanah + 20} n={36} o={0.45} />
    </g>
  );
};
