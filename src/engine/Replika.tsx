import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Backdrop, Bayangan, FPS, Figure, Glow, Grain, INK, POSE, PRESET, gait } from './kit';
import { Fonts } from './Cerita';
import { Angin } from './angin';
import { Bintik, JendelaMalam, KabutLantai, KainSelimut, TumpukanKain, Kabur, Bangku, JamDinding, JendelaPapan, MejaPendek, PintuKamar, Dinding, KalengBiskuit, KalengBulat, LampuGantung, Lilin, PintuMalam, RakRadio, TanganHantu, Celeng } from './rumah';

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

// ------------------------------------------------------------- kelompok 2: malam biru Penjaga Lilin
/** PL10: celeng di depan dinding gedek kelabu, jendela papan di kanan atas. */
export const ReplikaPL10: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="p10" lx={400} ly={600} r={1300} floor={1235} tone="kelabu" bright={0.55} />
      <Dinding id="p10d" pola="anyamanHalus" terang h={1235} o={0.18} ukuran={80} />
      <JendelaPapan x={660} y={120} w={440} h={545} col="#0b0b0b" garis="#2a2826" />
      <Celeng x={230} y={1520} s={1.8} t={t} jalan={0.2} col="#0e0c0b" />
    </Bingkai>
  );
};

/** PL11: subuh, Parman tidur di bale, jendela malam pegunungan, tumpukan kain hitam. */
export const ReplikaPL11: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="p11" lx={460} ly={500} r={1300} floor={1311} tone="kelabu" />
      <Dinding id="p11d" pola="anyamanHalus" h={1311} o={0.16} ukuran={70} />
      <JendelaMalam id="p11j" x={264} y={276} w={405} h={384} t={t} sinar={0} bulan={false} tengah={false} />
      <rect x={864} y={0} width={36} height={1311} fill={INK} />
      <Bangku x={24} y={1311} w={810} h={200} />
      <Figure kind="berselubung" x={790} y={1112} s={8.6} dir={-1} rot={90} pose={{ ...POSE.berdiri, head: -4 }} />
      <TumpukanKain x={630} y={1305} s={1.1} uang={4} />
    </Bingkai>
  );
};

/** PL22: ruang kelabu berkabut, jendela & pintu gelap, sosok kabur di tengah. */
export const ReplikaPL22: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="p22" lx={540} ly={300} r={1500} floor={1300} tone="kelabu" bright={0.5} />
      <rect x={0} y={0} width={1080} height={240} fill="#7d7a76" opacity={0.25} />
      <rect x={0} y={240} width={1080} height={8} fill="#000" opacity={0.3} />
      <JendelaPapan x={84} y={591} w={250} h={280} col="#151413" garis="#2e2b28" />
      <PintuKamar x={618} y={1300} w={405} h={634} col="#161513" garis="#2a2724" kisi={2} />
      <KabutLantai id="p22k" y={1130} t={t} o={0.55} warna="#b5b9c2" />
      <Kabur id="p22b" kuat={10}><g opacity={0.8}><Figure kind="berselubung" x={640} y={1420} s={7} pose={POSE.berdiri} col="#0c0c0c" /></g></Kabur>
    </Bingkai>
  );
};

/** PL24: Parman berselubung masuk dari pintu belakang yang terbuka; Lastri duduk menoleh. */
export const ReplikaPL24: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="p24" lx={700} ly={500} r={1300} floor={1290} tone="biru" />
      <Dinding id="p24d" pola="anyamanHalus" terang h={1290} o={0.14} ukuran={80} />
      <PintuMalam id="p24p" x={12} y={1290} w={600} h={1000} t={t} buka={0.88} tumpah={0.4} />
      <g opacity={0.92}><Figure kind="berselubung" x={520} y={1420} s={10} dir={1} pose={gait(0.4)} /></g>
      <Bintik id="p24t" x={430} y={440} w={200} h={850} n={40} />
      <MejaPendek x={980} y={1290} w={160} h={120} tebal={14} />
      <Figure kind="lastri" x={860} y={1290} s={7.2} dir={-1} pose={{ ...POSE.timpuh, lean: 4, head: -6 }} />
      <KabutLantai id="p24k" y={1290} t={t} o={0.3} warna="#7f91ad" />
    </Bingkai>
  );
};

/** PL26: Parman di ambang pintu mengulurkan tangan; Lastri kabur di depan (selendang putih). */
export const ReplikaPL26: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="p26" lx={640} ly={500} r={1300} floor={1290} tone="biru" />
      <Dinding id="p26d" pola="anyamanHalus" terang h={1290} o={0.14} ukuran={80} />
      <PintuMalam id="p26p" x={-60} y={1290} w={420} h={1030} t={t} buka={0.6} tumpah={0} />
      <Figure kind="berselubung" x={430} y={1420} s={10.5} dir={1} pose={{ lean: 6, head: 4, aF: [80, 6], aB: [10, 20], lF: [78, 92], lB: [8, 128] }} />
      <Bintik id="p26t" x={220} y={420} w={260} h={860} n={70} />
      <Kabur id="p26b" kuat={14}><Figure kind="lastri" x={1060} y={1600} s={16} dir={-1} pose={{ ...POSE.timpuh, head: -4 }} /></Kabur>
    </Bingkai>
  );
};

/** PL32: Lastri berbaring pura-pura tidur, tertutup kain putih. */
export const ReplikaPL32: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="p32" lx={540} ly={500} r={1300} floor={1300} tone="biru" bright={0.9} />
      <Dinding id="p32d" pola="anyamanHalus" terang h={1300} o={0.18} ukuran={80} />
      <rect x={0} y={1080} width={1080} height={220} fill={INK} />
      <Figure kind={{ ...PRESET.lastri, selendang: false }} x={30} y={1060} s={10} dir={-1} rot={-90} pose={POSE.berdiri} />
      <KainSelimut x={0} y={1070} w={580} h={140} t={t} />
    </Bingkai>
  );
};
