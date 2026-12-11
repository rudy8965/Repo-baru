import React from 'react';
import { HITAM as INK } from './kit';

/**
 * Wajah perempuan muda yang cantik, menghadap kamera — digambar tangan (bukan oval putih).
 * Rambut hitam belah tengah disanggul, alis melengkung, mata almond, bibir penuh.
 * senyum 0..1: dari bibir tertutup sampai senyum yang terlalu lebar (sudut bibir naik jauh, celah gelap), mata tetap terbuka tanpa berkedip.
 * (x,y) = tengah dagu, s = skala (wajah ±140 px tinggi saat s=1), cahaya = arah sinar hangat (-1 dari kiri layar).
 */
export const WajahMuda: React.FC<{ id: string; x: number; y: number; s?: number; t?: number; senyum?: number; cahaya?: 1 | -1; susuk?: number }> = ({ id, x, y, s = 1, t = 0, senyum = 0, cahaya = -1, susuk = 0 }) => {
  const c = cahaya;
  const kulitT = '#a07a58', kulitG = '#2e2016';
  const sm = Math.max(0, senyum);
  // sudut bibir: makin senyum makin lebar dan naik; di atas 0.6 melebar melewati batas wajar
  const lebih = Math.max(0, sm - 0.5);
  const lebar = 12 + sm * 5 + lebih * 34;
  const naik = sm * 4 + lebih * 22;
  const celah = Math.max(0, sm - 0.35) * 6;
  const ay = Math.sin(t * 1.1) * 1;
  const wajah = 'M 0 0 C -12 0 -25 -7 -34 -20 C -43 -34 -47 -52 -47 -72 C -48 -98 -42 -118 -30 -131 C -20 -141 -10 -144 0 -144 C 10 -144 20 -141 30 -131 C 42 -118 48 -98 48 -70 C 47 -52 43 -34 34 -20 C 25 -7 12 0 0 0 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`${id}-k`} x1={c < 0 ? 0 : 1} y1="0.2" x2={c < 0 ? 1 : 0} y2="0.8">
          <stop offset="0" stopColor={kulitT} /><stop offset="0.5" stopColor="#7a5a40" /><stop offset="1" stopColor={kulitG} />
        </linearGradient>
        <filter id={`${id}-h`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={1.8} /></filter>
        <clipPath id={`${id}-w`}><path d={wajah} /></clipPath>
      </defs>
      {/* sanggul & rambut belakang */}
      <ellipse cx={-c * 34} cy={-146} rx={34} ry={27} fill="#0c0806" />
      <path d="M -50 -110 C -58 -80 -56 -50 -52 -30 L 52 -30 C 56 -50 58 -80 50 -110 C 40 -150 -40 -150 -50 -110 Z" fill="#0c0806" />
      {/* bahu, kebaya dengan kerah renda */}
      <path d="M -16 2 C -20 20 -38 32 -74 44 C -112 58 -130 96 -134 170 L 134 170 C 130 96 112 58 74 44 C 38 32 20 20 16 2 Z" fill={INK} />
      <path d="M -40 40 C -24 62 -10 74 0 92 C 10 74 24 62 40 40" stroke="#4a3424" strokeWidth={2} fill="none" opacity={0.8} />
      <g fill="#4a3424" opacity={0.7}>{[-34, -26, -18, -10, 10, 18, 26, 34].map((k) => <circle key={k} cx={k} cy={46 + Math.abs(k) * 0.9 - (Math.abs(k) > 20 ? 8 : 0)} r={1.6} />)}</g>
      {/* leher halus */}
      <path d="M -15 -14 C -16 0 -16 14 -19 28 L 19 28 C 16 14 16 0 15 -14 Z" fill={`url(#${id}-k)`} />
      <path d="M -15 -6 C -8 -2 8 -2 15 -6" stroke={kulitG} strokeWidth={1} fill="none" opacity={0.4} />
      {/* wajah */}
      <path d={wajah} fill={`url(#${id}-k)`} />
      <g clipPath={`url(#${id}-w)`}>
        {/* bayangan lembut sisi gelap, pipi berisi */}
        <ellipse cx={-c * 40} cy={-60} rx={18} ry={40} fill={kulitG} opacity={0.45} filter={`url(#${id}-h)`} />
        {/* tulang pipi tinggi: sorot cahaya di sisi terang, cekung halus di bawahnya */}
        <ellipse cx={c * 26} cy={-64} rx={10} ry={7} fill={kulitT} opacity={0.5} filter={`url(#${id}-h)`} />
        {/* bayang di bawah mata */}
        <ellipse cx={-18} cy={-74} rx={11} ry={4} fill={kulitG} opacity={0.3} filter={`url(#${id}-h)`} />
        <ellipse cx={18} cy={-74} rx={11} ry={4} fill={kulitG} opacity={0.3} filter={`url(#${id}-h)`} />
        {/* alis melengkung rapi */}
        <g stroke="#160e08" strokeWidth={2.2} fill="none" strokeLinecap="round">
          <path d="M -32 -96 C -25 -103 -15 -103 -7 -98" /><path d="M 32 -96 C 25 -103 15 -103 7 -98" />
        </g>
        {/* mata almond, terbuka lebar tanpa berkedip */}
        {[-1, 1].map((k) => (
          <g key={`m${k}`}>
            <path d={`M ${k * 30} -82 C ${k * 25} -90 ${k * 13} -91 ${k * 7} -83 C ${k * 13} -77 ${k * 24} -76 ${k * 30} -82 Z`} fill="#e8dcc4" opacity={0.85} />
            <circle cx={k * 18} cy={-83} r={5.4} fill="#1a0f08" />
            <circle cx={k * 18} cy={-83} r={2.4 + sm * 1.8} fill="#050302" />
            <circle cx={k * 18 - 1.6} cy={-85} r={0.9} fill="#fff4dc" opacity={0.8 - sm * 0.5} />
            <path d={`M ${k * 31} -82 C ${k * 25} -91 ${k * 13} -92 ${k * 6} -83`} stroke="#0c0806" strokeWidth={2.4} fill="none" strokeLinecap="round" />
            <path d={`M ${k * 31} -82 L ${k * 35} -86`} stroke="#0c0806" strokeWidth={1.6} strokeLinecap="round" />
          </g>
        ))}
        {/* hidung kecil */}
        <path d={`M ${-c * 5} -80 C ${-c * 6} -68 ${-c * 7} -60 ${-c * 6} -54 C ${-c * 3} -52 ${-c * 1} -52 0 -53 Z`} fill={kulitG} opacity={0.35} filter={`url(#${id}-h)`} />
        <path d="M -7 -50 C -4 -47 -1 -47 0 -49 C 1 -47 4 -47 7 -50" stroke={kulitG} strokeWidth={1.5} fill="none" opacity={0.8} />
        {/* bibir: senyum melebar */}
        <path d={`M ${-lebar} ${-30 - naik} C ${-lebar * 0.5} ${-25 + celah} ${lebar * 0.5} ${-25 + celah} ${lebar} ${-30 - naik} C ${lebar * 0.5} ${-30 - celah * 0.2} ${-lebar * 0.5} ${-30 - celah * 0.2} ${-lebar} ${-30 - naik} Z`} fill="#140806" opacity={celah > 0 ? 0.95 : 0} />
        <path d={`M ${-lebar} ${-30 - naik} C ${-lebar * 0.5} ${-34} ${lebar * 0.5} ${-34} ${lebar} ${-30 - naik}`} fill="none" stroke="#3a1610" strokeWidth={2.4} strokeLinecap="round" />
        <path d={`M ${-lebar} ${-30 - naik} C ${-lebar * 0.5} ${-22 + celah} ${lebar * 0.5} ${-22 + celah} ${lebar} ${-30 - naik}`} fill="none" stroke="#5a2418" strokeWidth={3} strokeLinecap="round" />
        {/* lesung saat tersenyum */}
        {sm > 0.3 && <g stroke={kulitG} strokeWidth={1.4} fill="none" opacity={(sm - 0.3) * 1.1}><path d={`M ${-lebar - 3} ${-33 - naik} q -2 4 0 8`} /><path d={`M ${lebar + 3} ${-33 - naik} q 2 4 0 8`} /></g>}
        {/* titik susuk di pipi, berdenyut samar */}
        {susuk > 0 && <circle cx={c * 26} cy={-58} r={1.8} fill="#0a0403" opacity={susuk * (0.6 + 0.3 * Math.sin(t * 4))} />}
      </g>
      {/* rambut depan: belah tengah, disisir ke samping menutup pelipis, satu-dua helai lepas */}
      <path d="M 0 -146 C -30 -148 -50 -132 -50 -104 C -48 -112 -44 -118 -36 -122 C -26 -130 -12 -134 0 -136 C 12 -134 26 -130 36 -122 C 44 -118 48 -112 50 -104 C 50 -132 30 -148 0 -146 Z" fill="#0c0806" />
      <path d={`M -48 -104 C -50 -90 -50 -80 -48 -70 C -46 -76 -46 -92 -44 -106 Z`} fill="#0c0806" />
      <path d={`M 48 -104 C 50 -90 50 -80 48 -70 C 46 -76 46 -92 44 -106 Z`} fill="#0c0806" />
      <path d={`M -20 -134 C -34 -116 -40 -96 -40 ${-74 + ay}`} stroke="#0c0806" strokeWidth={1.4} fill="none" opacity={0.85} />
      <path d={`M 24 -132 C 36 -118 42 -100 44 ${-84 + ay}`} stroke="#0c0806" strokeWidth={1} fill="none" opacity={0.7} />
      {/* kilau rambut dari lampu */}
      <path d={`M ${c * 8} -140 C ${c * 24} -138 ${c * 38} -128 ${c * 44} -114`} stroke="#6a5038" strokeWidth={2} fill="none" opacity={0.5} />
    </g>
  );
};
