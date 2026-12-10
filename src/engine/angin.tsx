import React from 'react';

// ----------------------------------------------------------------- angin
/**
 * Angin per adegan, dipilih dari isi narasi:
 *   diam      – dalam ruangan / tidak ada angin (rambut & kain diam, pohon diam)
 *   tenang    – narasi santai: daun bergerak pelan, tanpa hembusan (bawaan)
 *   sedang    – ada angin sepoi, hembusan ringan sesekali
 *   mencekam  – suasana tegang: hembusan tak beraturan, daun gelisah
 *   kencang   – narasi menyebut angin kencang/badai
 * Pakai: <Angin suasana="tenang"> ... </Angin> (bisa juga kuat={0..2} manual).
 */
export type SuasanaAngin = 'diam' | 'tenang' | 'sedang' | 'mencekam' | 'kencang';
export const KEKUATAN_ANGIN: Record<SuasanaAngin, number> = { diam: 0, tenang: 0.3, sedang: 0.75, mencekam: 1.25, kencang: 1.8 };
type AnginVal = { kuat: number; arah: 1 | -1; ada: boolean };
const AnginCtx = React.createContext<AnginVal>({ kuat: KEKUATAN_ANGIN.tenang, arah: 1, ada: false });
export const Angin: React.FC<{ suasana?: SuasanaAngin; kuat?: number; arah?: 1 | -1; children: React.ReactNode }> = ({ suasana = 'tenang', kuat, arah = 1, children }) => (
  <AnginCtx.Provider value={{ kuat: kuat ?? KEKUATAN_ANGIN[suasana], arah, ada: true }}>{children}</AnginCtx.Provider>
);
export const useAngin = () => React.useContext(AnginCtx);

/**
 * Nilai angin di titik x pada waktu t (kira-kira -1..1.6).
 * Goyangan dasar yang tenang + hembusan sesekali yang merambat dari satu sisi layar ke sisi lain,
 * sehingga pohon di kiri bergerak lebih dulu dari pohon di kanan.
 * fase: geser untuk tiap bagian (daun/cabang) supaya tidak bergerak serempak.
 */
export const tiup = (t: number, x: number, kuat = 1, arah: 1 | -1 = 1, fase = 0) => {
  if (kuat <= 0) return 0;
  // hembusan hanya muncul kalau angin sedang ke atas; angin tenang = goyang pelan saja
  const hembus = Math.max(0, Math.min(1, (kuat - 0.5) / 1.0));
  const tt = t - (arah * x) / 420; // hembusan merambat ±420 px/detik
  let gust = 0;
  for (let k = -1; k < 40; k++) {
    const c = 2.2 + k * 5.7 + Math.sin(k * 12.9) * 1.6; // waktu puncak hembusan
    gust += Math.exp(-(((tt - c) / 1.1) ** 2)) * (0.6 + 0.4 * Math.sin(k * 7.3) ** 2);
  }
  gust *= hembus;
  const base = Math.sin(tt * 1.05 + fase) * 0.55 + Math.sin(tt * 2.27 + fase * 1.7) * 0.25 + Math.sin(tt * 3.9 + fase * 2.3) * 0.08 * hembus;
  // suasana mencekam: sentakan kecil tak beraturan
  const sentak = kuat > 1.1 && kuat < 1.6 ? Math.sin(tt * 5.3 + fase) * Math.max(0, Math.sin(tt * 0.7 + fase * 0.3)) * 0.25 : 0;
  return kuat * (base * (0.5 + 0.5 * gust) + arah * gust * 0.75 + sentak);
};
/** getaran cepat daun (lebih kuat saat hembusan) */
export const getar = (t: number, x: number, kuat = 1, fase = 0) =>
  kuat * (Math.sin(t * 7.1 + fase * 3.1 + x * 0.01) * 0.6 + Math.sin(t * 11.3 + fase * 1.3) * 0.4) * (0.35 + 0.4 * Math.abs(tiup(t, x, 1, 1, fase)));

