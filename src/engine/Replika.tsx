import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Backdrop, Bayangan, FPS, Figure, Glow, Grain, INK, POSE, PRESET } from './kit';
import { Fonts } from './Cerita';
import { Angin } from './angin';
import { Kabur, Bangku, JamDinding, JendelaPapan, MejaPendek, PintuKamar, Dinding, KalengBiskuit, KalengBulat, LampuGantung, Lilin, PintuMalam, RakRadio, TanganHantu, Celeng } from './rumah';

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

/** Penjaga Lilin: Lastri berselendang duduk di lantai, lilin di meja pendek di depannya. */
export const ReplikaLilin: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="rb" lx={640} ly={680} r={1400} floor={1770} />
      <Dinding id="rbd" pola="anyaman" h={1720} o={0.42} ukuran={200} y={-60} />
      <Glow id="rbg" x={640} y={660} r={300} o={0.25} c="#fff0c8" />
      <rect x={960} y={0} width={120} height={1720} fill="#1a0d06" opacity={0.55} />
      <Glow id="rbg2" x={636} y={640} r={430} o={0.4} c="#fff2c8" />
      <Lilin id="rbl" x={636} y={1198} s={1.26} t={t} tinggi={330} miring={0.05} api={2.5} />
      <rect x={280} y={1195} width={800} height={130} fill={INK} />
      <Figure kind={{ ...PRESET.lastri, kepalaBesar: 0.8 }} x={0} y={1930} s={28} pose={{ ...POSE.bersila, lean: 2, head: 14, aF: [6, 14], aB: [4, 14], lF: [66, 150], lB: [60, 146] }} />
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

/** PL13: lilin di baskom close-up, api mulai goyang. */
export const ReplikaPL13: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="p13" lx={550} ly={660} r={1300} floor={1300} />
      <Kabur id="p13k" kuat={4}><Dinding id="p13d" pola="anyaman" h={1300} o={0.2} ukuran={230} x={-140} y={-120} /></Kabur>
      <Glow id="p13g" x={550} y={680} r={360} o={0.35} c="#fff2c8" />
      <rect x={0} y={1300} width={1080} height={150} fill={INK} />
      <Lilin id="p13l" x={550} y={1300} s={1.48} t={t} tinggi={312} miring={-0.2} api={1.9} goyang={0.4} />
    </Bingkai>
  );
};

/** PL15: Lastri mencondongkan badan ke lilin di meja pendek; bayangan raksasa di dinding. */
export const ReplikaPL15: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const lilin = { x: 700, y: 870 };
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="p15" lx={700} ly={800} r={1150} floor={1450} />
      <Dinding id="p15d" pola="anyaman" h={1450} o={0.36} ukuran={120} />
      <Bayangan id="p15b" lampu={{ x: 530, y: 1080 }} lantai={1450} di={240} dinding={2.4} kuatDinding={0.62} kuatLantai={0}>
        <Figure kind="lastri" x={300} y={1450} s={11.5} pose={{ ...POSE.timpuh, lean: 9, head: 16, aF: [52, 14], aB: [44, 20] }} />
      </Bayangan>
      <MejaPendek x={455} y={1450} w={600} h={295} tebal={40} />
      <Lilin id="p15l" x={700} y={1157} s={0.66} t={t} tinggi={240} miring={0.2} api={1.8} />
    </Bingkai>
  );
};

/** PL08: tengah malam, Lastri kecil di depan lilin, bayangan Parman di dinding, pintu kamar belakang, jam dinding. */
export const ReplikaPL08: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="p08" lx={300} ly={1100} r={1300} floor={1400} />
      <Dinding id="p08d" pola="anyamanHalus" h={1400} o={0.42} ukuran={64} />
      <JamDinding x={285} y={105} s={0.7} t={t} jam={12} />
      <g opacity={0.35}><Kabur id="p08k" kuat={3}><Figure kind="bayu" x={150} y={1330} s={7.8} dir={1} pose={{ ...POSE.berdiri, aF: [14, 16] }} /></Kabur></g>
      <PintuKamar x={790} y={1400} w={320} h={820} kisi={4} />
      <MejaPendek x={210} y={1400} w={240} h={140} tebal={18} />
      <Lilin id="p08l" x={282} y={1262} s={0.32} t={t} tinggi={250} miring={0.1} api={2} />
      <Figure kind="lastri" x={70} y={1410} s={7.8} pose={{ ...POSE.timpuh, lean: 6, head: 8 }} />
    </Bingkai>
  );
};

/** PL14: kamar gelap, pintu tertutup, jendela papan, bangku, bayangan besar di dinding. */
export const ReplikaPL14: React.FC = () => (
  <Bingkai judul="PENJAGA LILIN">
    <Backdrop id="p14" lx={420} ly={500} r={1000} floor={1262} bright={0.62} />
    <Dinding id="p14d" pola="anyamanHalus" h={1262} o={0.3} ukuran={64} />
    <g opacity={0.5}><Kabur id="p14k" kuat={6}><Figure kind="sari" x={560} y={1640} s={13} dir={1} siluet col="#0a0402" pose={{ ...POSE.berdiri, aF: [10, 20] }} /></Kabur></g>
    <rect x={735} y={0} width={45} height={1262} fill={INK} opacity={0.75} />
    <PintuKamar x={90} y={1262} w={370} h={725} kisi={3} />
    <JendelaPapan x={800} y={450} w={300} h={290} />
    <Bangku x={647} y={1262} w={480} h={125} />
  </Bingkai>
);
