import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Backdrop, FPS, Figure, Grain, INK, POSE, PRESET } from './kit';
import { Fonts } from './Cerita';
import { Angin } from './angin';
import { Dinding, KalengBiskuit, KalengBulat, LampuGantung, Lilin, PintuMalam, RakRadio, TanganHantu, Celeng } from './rumah';

/** Adegan pembanding: dibuat ulang dari frame video referensi untuk memastikan aset sama. */
const Bingkai: React.FC<{ judul: string; children: React.ReactNode }> = ({ judul, children }) => (
  <AbsoluteFill style={{ background: '#050201' }}>
    <Fonts />
    <svg width={1080} height={1920}>
      <Angin suasana="diam">{children}</Angin>
      <defs>
        <linearGradient id="rp-bot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.6" stopColor="#030101" stopOpacity="0" /><stop offset="0.75" stopColor="#030101" stopOpacity="0.55" /><stop offset="1" stopColor="#020100" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#rp-bot)" />
      <Grain id="rpg" dark={0.55} />
      <text x={540} y={150} textAnchor="middle" fontFamily="Crimson" fontSize={34} letterSpacing={6.5} fill="#a68b69" opacity={0.9}>{judul}</text>
    </svg>
  </AbsoluteFill>
);

/** Penjaga Lilin: pintu belakang terbuka ke malam biru. */
export const ReplikaPintu: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="ra" lx={420} ly={640} r={900} floor={1275} bright={0.5} />
      <rect width={1080} height={1275} fill="#5a1e0c" opacity={0.18} />
      <Dinding id="rad" pola="anyamanHalus" h={1275} o={0.28} ukuran={58} />
      <rect x={0} y={0} width={40} height={1275} fill={INK} />
      <rect x={1040} y={0} width={40} height={1275} fill={INK} />
      <LampuGantung id="ral" x={230} y={70} />
      <RakRadio x={220} y={228} radio={false} />
      <PintuMalam id="rap" x={380} y={1275} w={430} h={820} t={t} buka={0.82} tumpah={0} />
    </Bingkai>
  );
};

/** Penjaga Lilin: Lastri berselendang di depan lilin di meja. */
export const ReplikaLilin: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="rb" lx={640} ly={640} r={820} floor={1300} />
      <Dinding id="rbd" pola="anyaman" h={1300} o={0.42} ukuran={200} />
      <rect x={1000} y={0} width={80} height={1300} fill="#000" opacity={0.35} />
      <Lilin id="rbl" x={655} y={1190} s={1.15} t={t} tinggi={340} miring={0.15} />
      <rect x={380} y={1195} width={760} height={105} fill={INK} />
      <Figure kind={{ ...PRESET.lastri, kepalaBesar: 0.62 }} x={170} y={1960} s={24} pose={{ ...POSE.duduk, lean: 2, head: 6, aF: [12, 30], aB: [6, 30] }} />
    </Bingkai>
  );
};

/** Kurang Selembar: dua orang bersila di depan kaleng, dinding anyaman kotak serong. */
export const ReplikaKotak: React.FC = () => (
  <Bingkai judul="KURANG SELEMBAR">
    <Backdrop id="rc" lx={440} ly={620} r={950} floor={1290} />
    <Dinding id="rcd" pola="kotak" h={1290} o={0.5} ukuran={52} />
    <Figure kind={{ ...PRESET.bayu, gemuk: 0.85 }} x={190} y={1290} s={9} pose={{ ...POSE.bersila, head: 4, aF: [44, 40], aB: [38, 44] }} />
    <Figure kind={{ ...PRESET.sari, gemuk: 0.85 }} x={800} y={1290} s={9} dir={-1} pose={{ ...POSE.bersila, head: 14, aF: [30, 26] }} />
    <KalengBulat x={490} y={1290} s={0.8} />
  </Bingkai>
);

/** Kurang Selembar: tangan hantu menjulur ke kaleng uang. */
export const ReplikaTangan: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="rd" lx={760} ly={420} r={1100} floor={1180} />
      <KalengBiskuit x={412} y={1180} s={2.38} uang={7} />
      <TanganHantu x={820} y={330} s={1.25} t={t} />
    </Bingkai>
  );
};

/** Penjaga Lilin: punggung celeng di depan dinding gedek kelabu. */
export const ReplikaCeleng: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="re" lx={540} ly={700} r={1200} floor={1500} tone="bulan" bright={0.6} />
      <rect width={1080} height={1500} fill="#2a2a2e" opacity={0.55} />
      <Dinding id="red" pola="anyamanHalus" terang h={1500} o={0.42} bintik />
      <Celeng x={260} y={1880} s={2.6} t={t} jalan={0.15} />
    </Bingkai>
  );
};
