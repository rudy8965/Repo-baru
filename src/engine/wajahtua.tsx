import React from 'react';
import { HITAM as INK } from './kit';

/**
 * Wajah asli Mbah Sarmi: dada ke atas, menghadap kamera. Digambar tangan (bukan oval putih):
 * rambut abu panjang kusut, tulang pipi menonjol, pipi cekung, mata cekung, keriput, bercak luka kecil.
 * (x,y) = tengah dagu. s = skala (wajah ±130 px tinggi saat s=1). cahaya = arah datang sinar hangat.
 * gelap 0..1 = seberapa tenggelam dalam bayangan (1 = hampir siluet, dipakai saat membelakangi cahaya).
 * tangan 0..1 = telapak kanan terangkat ke depan (susuk = benda hitam di telapak). tunduk 0..1 = menunduk menangis.
 */
export const WajahTua: React.FC<{
  id: string; x: number; y: number; s?: number; t?: number; cahaya?: 1 | -1; gelap?: number;
  tangan?: number; susuk?: number; tunduk?: number; senyum?: number;
  /** rapi = nenek biasa: rambut disanggul, tanpa luka, mata tidak cekung, kebaya bermotif */
  rapi?: boolean;
}> = ({ id, x, y, s = 1, t = 0, cahaya = -1, gelap = 0, tangan = 0, susuk = 0, tunduk = 0, senyum = 0, rapi = false }) => {
  const c = cahaya; // -1 = dari kiri layar
  const ay = Math.sin(t * 1.3) * 1.2; // goyang kecil rambut
  const isak = tunduk > 0 ? Math.sin(t * 18) * 0.8 * tunduk : 0;
  const kulitT = '#8d7a62', kulitG = '#2c211a';
  const rambutT = '#8f877b', rambutG = '#3a342e';
  // titik bantu wajah (koordinat lokal, dagu = 0,0, atas kepala ≈ -150)
  const wajah = 'M 0 0 C -16 0 -30 -8 -38 -22 C -46 -36 -50 -52 -52 -70 C -54 -92 -50 -112 -40 -126 C -28 -142 -14 -146 0 -146 C 14 -146 28 -142 40 -126 C 50 -112 54 -92 52 -70 C 50 -52 46 -36 38 -22 C 30 -8 16 0 0 0 Z';
  return (
    <g transform={`translate(${x} ${y + isak}) scale(${s}) rotate(${tunduk * 14})`}>
      <defs>
        <linearGradient id={`${id}-k`} x1={c < 0 ? 0 : 1} y1="0.2" x2={c < 0 ? 1 : 0} y2="0.8">
          <stop offset="0" stopColor={kulitT} /><stop offset="0.45" stopColor="#5a4a3a" /><stop offset="1" stopColor={kulitG} />
        </linearGradient>
        <linearGradient id={`${id}-r`} x1={c < 0 ? 0 : 1} y1="0" x2={c < 0 ? 1 : 0} y2="0">
          <stop offset="0" stopColor={rambutT} /><stop offset="1" stopColor={rambutG} />
        </linearGradient>
        <radialGradient id={`${id}-m`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#0a0604" /><stop offset="0.7" stopColor="#1a120c" /><stop offset="1" stopColor="#1a120c" stopOpacity={0} /></radialGradient>
        <filter id={`${id}-h`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={1.6} /></filter>
        <clipPath id={`${id}-w`}><path d={wajah} /></clipPath>
      </defs>

      {/* rambut belakang: massa panjang jatuh ke bahu (rapi: sanggul kecil di belakang kepala) */}
      {rapi && <ellipse cx={-c * 30} cy={-150} rx={30} ry={24} fill={`url(#${id}-r)`} />}
      {!rapi && <path d={`M -54 -120 C -70 -90 -76 -30 -84 30 C -88 70 -86 100 -90 136 L -78 120 L -72 142 L -60 124 L 60 124 L 72 142 L 78 120 L 90 136 C 86 100 88 70 84 30 C 76 -30 70 -90 54 -120 C 40 -150 -40 -150 -54 -120 Z`} fill={rambutG} />}
      {/* bahu & kebaya gelap */}
      <path d="M -18 4 C -22 22 -40 34 -78 46 C -118 60 -136 100 -140 170 L 140 170 C 136 100 118 60 78 46 C 40 34 22 22 18 4 Z" fill={INK} />
      <path d="M -10 30 L 0 70 L 10 30" stroke="#3a2a1e" strokeWidth={2} fill="none" opacity={0.7} />
      {rapi && <g fill="#5a3e26" opacity={0.6}>{[[-90, 90], [-60, 120], [-110, 140], [70, 100], [100, 130], [50, 150], [-30, 150]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={4} />)}<path d="M -30 46 C -20 60 20 60 30 46" stroke="#5a3e26" strokeWidth={2} fill="none" /></g>}
      {/* leher kurus: urat menonjol */}
      <path d="M -17 -14 C -18 0 -18 14 -22 28 L 22 28 C 18 14 18 0 17 -14 Z" fill={`url(#${id}-k)`} />
      <g stroke={kulitG} strokeWidth={1.4} fill="none" opacity={0.7}><path d="M -9 -6 C -10 6 -12 16 -14 26" /><path d="M 9 -6 C 10 6 12 16 14 26" /><path d="M -3 4 C -1 10 1 10 3 4" /></g>

      {/* wajah */}
      <path d={wajah} fill={`url(#${id}-k)`} />
      <g clipPath={`url(#${id}-w)`}>
        {/* tulang pipi menonjol + pipi cekung */}
        <ellipse cx={c * 30} cy={-62} rx={13} ry={18} fill={kulitT} opacity={0.35} filter={`url(#${id}-h)`} />
        <path d="M -44 -56 C -36 -40 -30 -30 -26 -16 C -36 -22 -44 -36 -46 -52 Z" fill={kulitG} opacity={0.75} filter={`url(#${id}-h)`} />
        <path d="M 44 -56 C 36 -40 30 -30 26 -16 C 36 -22 44 -36 46 -52 Z" fill={kulitG} opacity={0.75} filter={`url(#${id}-h)`} />
        <ellipse cx={-c * 34} cy={-48} rx={14} ry={22} fill={kulitG} opacity={0.5} filter={`url(#${id}-h)`} />
        {/* pelipis cekung */}
        <ellipse cx={-46} cy={-100} rx={8} ry={14} fill={kulitG} opacity={0.45} filter={`url(#${id}-h)`} />
        <ellipse cx={46} cy={-100} rx={8} ry={14} fill={kulitG} opacity={0.45} filter={`url(#${id}-h)`} />
        {/* keriput dahi */}
        <g stroke={kulitG} strokeWidth={1.2} fill="none" opacity={0.45}>
          <path d="M -24 -118 C -10 -122 10 -121 22 -117" /><path d="M -18 -109 C -6 -112 6 -111 16 -108" />
          <path d="M -5 -102 L -3 -95" /><path d="M 5 -102 L 3 -95" />
        </g>
        {/* rongga mata dalam */}
        <g opacity={rapi ? 0.35 : 1}>
          <ellipse cx={-19} cy={-82} rx={14} ry={11} fill={`url(#${id}-m)`} />
          <ellipse cx={19} cy={-82} rx={14} ry={11} fill={`url(#${id}-m)`} />
        </g>
        {/* alis tipis jarang */}
        <g stroke={rambutG} strokeWidth={1.6} fill="none" strokeLinecap="round"><path d="M -32 -95 C -24 -99 -14 -98 -7 -94" /><path d="M 32 -95 C 24 -99 14 -98 7 -94" /></g>
        {/* mata: kelopak turun, bola mata redup, satu titik pantul kecil */}
        <path d="M -27 -81 C -21 -86 -15 -86 -10 -81 C -15 -78 -21 -78 -27 -81 Z" fill="#0b0705" />
        <path d="M 10 -81 C 15 -86 21 -86 27 -81 C 21 -78 15 -78 10 -81 Z" fill="#0b0705" />
        <circle cx={-17} cy={-82} r={1.1} fill="#d9c9a2" opacity={0.75} /><circle cx={19} cy={-82} r={1.1} fill="#d9c9a2" opacity={0.75} />
        <g stroke={kulitG} strokeWidth={1.1} fill="none" opacity={0.8}>
          {/* kantung mata & kerut sudut mata */}
          <path d="M -28 -76 C -21 -70 -14 -70 -9 -75" /><path d="M -27 -71 C -21 -66 -15 -66 -11 -70" />
          <path d="M 28 -76 C 21 -70 14 -70 9 -75" /><path d="M 27 -71 C 21 -66 15 -66 11 -70" />
          <path d="M -32 -84 L -40 -88" /><path d="M -32 -80 L -41 -80" /><path d="M -31 -76 L -39 -72" />
          <path d="M 32 -84 L 40 -88" /><path d="M 32 -80 L 41 -80" /><path d="M 31 -76 L 39 -72" />
        </g>
        {/* hidung panjang tipis */}
        <path d={`M ${-c * 2} -86 C ${-c * 3} -72 ${-c * 4} -60 ${-c * 6} -52`} stroke={kulitG} strokeWidth={1.6} fill="none" opacity={0.7} />
        <path d="M -9 -50 C -6 -46 -2 -46 0 -48 C 2 -46 6 -46 9 -50" stroke={kulitG} strokeWidth={1.8} fill="none" />
        <ellipse cx={-5} cy={-49} rx={2.2} ry={1.4} fill="#120c08" /><ellipse cx={5} cy={-49} rx={2.2} ry={1.4} fill="#120c08" />
        {/* lipatan hidung–mulut dalam */}
        <g stroke={kulitG} strokeWidth={1.6} fill="none" opacity={0.85}><path d="M -12 -52 C -20 -42 -22 -32 -18 -20" /><path d="M 12 -52 C 20 -42 22 -32 18 -20" /></g>
        {/* mulut tipis turun, kerut bibir */}
        <path d={`M -13 -29 C -6 ${-31 + senyum * -4} 6 ${-31 + senyum * -4} 13 -29`} stroke="#1a100a" strokeWidth={2} fill="none" />
        <path d={senyum > 0 ? `M -13 -29 Q -16 ${-32 - senyum * 4} -18 ${-34 - senyum * 5} M 13 -29 Q 16 ${-32 - senyum * 4} 18 ${-34 - senyum * 5}` : 'M -13 -29 L -16 -25 M 13 -29 L 16 -25'} stroke="#1a100a" strokeWidth={1.6} fill="none" />
        <g stroke={kulitG} strokeWidth={0.8} fill="none" opacity={0.4}>
          {[-9, -5, -1, 3, 7].map((k) => <path key={`u${k}`} d={`M ${k} -35 L ${k + 1} -31`} />)}
          {[-8, -3, 2, 7].map((k) => <path key={`b${k}`} d={`M ${k} -27 L ${k + 1} -23`} />)}
          <path d="M -10 -14 C -4 -11 4 -11 10 -14" /><path d="M -24 -12 C -28 -18 -30 -26 -30 -34" /><path d="M 24 -12 C 28 -18 30 -26 30 -34" />
        </g>
        {/* bercak & luka kecil */}
        {!rapi && [[-30, -60, 2.2, '#3a1a10'], [34, -66, 1.8, '#2a140c'], [-12, -112, 1.6, '#3a1a10'], [22, -40, 2.4, '#4a1e12'], [-36, -38, 1.5, '#2a140c'], [8, -16, 1.4, '#3a1a10'], [40, -90, 1.6, '#2a140c'], [-40, -96, 1.3, '#3a1a10'], [14, -122, 1.2, '#2a140c']].map(([a, b, r, col], i) => (
          <g key={i}><circle cx={a as number} cy={b as number} r={r as number} fill={col as string} opacity={0.85} /><circle cx={(a as number) - 0.6} cy={(b as number) - 0.6} r={(r as number) * 0.35} fill="#a8866a" opacity={0.3} /></g>
        ))}
        {/* goresan luka di pipi tempat susuk dicabut */}
        {!rapi && <path d="M 26 -54 L 32 -60 M 28 -52 L 34 -56" stroke="#5a1c10" strokeWidth={1.4} opacity={0.9} />}
      </g>

      {rapi ? (
        // rambut abu disisir ke belakang: belahan tengah, menutup ubun-ubun sampai pelipis
        <g>
          <path d="M 0 -150 C -30 -152 -52 -136 -54 -112 C -52 -118 -46 -124 -40 -126 C -30 -134 -14 -138 0 -140 C 14 -138 30 -134 40 -126 C 46 -124 52 -118 54 -112 C 52 -136 30 -152 0 -150 Z" fill={`url(#${id}-r)`} />
          <g stroke={rambutG} strokeWidth={0.9} fill="none" opacity={0.6}><path d="M -4 -148 C -20 -146 -36 -138 -46 -122" /><path d="M 4 -148 C 20 -146 36 -138 46 -122" /><path d="M -2 -144 C -16 -140 -28 -134 -36 -126" /></g>
        </g>
      ) : (<>
      {/* rambut depan: belah tengah, dua tirai rambut abu kusut jatuh di sisi wajah, ujung bergerigi, beberapa helai lepas */}
      {[-1, 1].map((k) => (
        <g key={`t${k}`}>
          <path d={`M ${k * 2} -149 C ${k * 26} -150 ${k * 46} -136 ${k * 52} -112 C ${k * 56} -90 ${k * 56} -60 ${k * 58} -30 C ${k * 60} 10 ${k * 66} 50 ${k * 70 + ay} 96 L ${k * 62} 82 L ${k * 58 + ay} 104 L ${k * 50} 84 L ${k * 44} 98 C ${k * 42} 60 ${k * 40} 20 ${k * 38} -10 C ${k * 36} -40 ${k * 36} -66 ${k * 38} -92 C ${k * 38} -112 ${k * 22} -132 ${k * 2} -149 Z`} fill={`url(#${id}-r)`} />
          <g stroke={k * c > 0 ? rambutG : '#6e665c'} strokeWidth={1} fill="none" opacity={0.7}>
            <path d={`M ${k * 10} -146 C ${k * 34} -134 ${k * 44} -100 ${k * 46} -60 C ${k * 48} -20 ${k * 52} 30 ${k * 56} 90`} />
            <path d={`M ${k * 20} -144 C ${k * 42} -126 ${k * 50} -90 ${k * 52} -50 C ${k * 54} 0 ${k * 60} 40 ${k * 64} 92`} />
            <path d={`M ${k * 6} -147 C ${k * 26} -136 ${k * 38} -110 ${k * 40} -80`} />
          </g>
        </g>
      ))}
      <g fill="none" strokeLinecap="round" stroke={rambutT}>
        <path d={`M -6 -148 C -18 -128 -26 -104 -24 -82 C -22 -62 -28 -44 -34 ${-24 + ay}`} strokeWidth={1.1} opacity={0.75} />
        <path d={`M 4 -148 C 12 -126 14 -110 10 -96 C 6 -84 12 -70 16 ${-58 + ay}`} strokeWidth={0.9} opacity={0.6} />
        <path d={`M -14 -146 C -26 -120 -34 -90 -32 -60 C -30 -40 -36 -20 -42 ${10 + ay}`} strokeWidth={0.8} opacity={0.55} />
        <path d={`M 18 -145 C 30 -122 32 -96 28 -74`} strokeWidth={0.8} opacity={0.5} />
      </g>
      </>)}
      {/* telapak tangan terangkat (opsional) */}
      {tangan > 0 && (
        <g transform={`translate(${-c * -70} ${60 - tangan * 70}) rotate(${-c * 8}) scale(0.8)`} opacity={Math.min(1, tangan * 2)}>
          {/* telapak kurus menghadap kamera: jari panjang berbuku, kuku gelap */}
          <path d="M -18 60 C -20 40 -22 22 -20 4 C -18 -4 12 -6 16 2 C 18 20 16 40 14 60 Z" fill="#5e4c3c" />
          <g stroke="#5e4c3c" strokeLinecap="round" fill="none">
            <path d="M -16 2 C -18 -14 -19 -26 -20 -36" strokeWidth={6} />
            <path d="M -6 0 C -6 -18 -7 -32 -7 -46" strokeWidth={6.4} />
            <path d="M 4 0 C 5 -16 5 -30 6 -42" strokeWidth={6.2} />
            <path d="M 13 4 C 15 -10 17 -20 18 -30" strokeWidth={5.4} />
            <path d="M 15 30 C 24 22 28 12 32 2" strokeWidth={6.4} />
          </g>
          <g stroke={kulitG} strokeWidth={1} fill="none" opacity={0.8}>
            <path d="M -21 -18 L -17 -18" /><path d="M -9 -20 L -4 -20" /><path d="M 2 -18 L 7 -18" /><path d="M 13 -10 L 18 -10" />
            <path d="M -14 16 C -6 10 4 10 12 16" /><path d="M -12 30 C -4 24 4 26 8 36" />
          </g>
          {[[-20, -36], [-7, -46], [6, -42], [18, -30], [32, 2]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={2.2} fill="#2a1a12" />)}
          {susuk > 0 && (
            <g>
              <ellipse cx={-2} cy={24} rx={9 * susuk} ry={6 * susuk} fill="#6a1a10" opacity={0.18} filter={`url(#${id}-h)`} />
              {/* susuk: jarum hitam kecil sedikit bengkok, bekas darah di ujungnya */}
              <path d="M -9 28 C -4 25 2 22 7 18" stroke="#050302" strokeWidth={2.2} strokeLinecap="round" fill="none" />
              <circle cx={7} cy={18} r={1.3} fill="#4a0e08" />
            </g>
          )}
        </g>
      )}

      {/* tenggelam dalam bayangan */}
      {gelap > 0 && <g opacity={gelap}><path d={wajah} fill={INK} opacity={0.55} /></g>}
    </g>
  );
};
