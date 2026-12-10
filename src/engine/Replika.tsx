import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Backdrop, Bayangan, Bedong, FPS, Figure, Glow, Grain, INK, POSE, PRESET, gait } from './kit';
import { Fonts } from './Cerita';
import { Angin } from './angin';
import { GulunganKain, Kelereng, LabelWaktu, LampuTiang, RumahPapan, Cermin, GelasSusu, HantuTembus, Permen, SinarCahaya, TumpukanUang, UangTerbang, LemariKaca, BangunanSetengahJadi, Baskom, Ember, LemariRak, MejaWarung, MesinJahit, RakToples, RumahBertingkat, RumahPotong, Yuyu, BatangLilin, Koin, MejaLaci, RumahKampung, LemariPakaian, Bintik, JendelaMalam, KabutLantai, KainSelimut, TumpukanKain, Kabur, Bangku, JamDinding, JendelaPapan, MejaPendek, PintuKamar, Dinding, KalengBiskuit, KalengBulat, LampuGantung, Lilin, PintuMalam, RakRadio, TanganHantu, Celeng } from './rumah';
import { Kelapa, PagarBambu, Semak, PohonPisang } from './luar';
import { Jemuran, BungaKamboja, JejakBau } from './rumah';
import { Pisang, Crib, LampShelf } from './props';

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

// ------------------------------------------------------------- kelompok 3: siang & luar Penjaga Lilin
/** PL04: Parman dan Lastri berjalan di pematang senja, dua pohon kelapa. */
export const ReplikaPL04: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="p04" lx={540} ly={1000} r={900} floor={1140} tone="dusk" />
      <Glow id="p04g" x={540} y={1010} r={520} o={0.45} c="#ffd08a" />
      <path d="M -20 1030 L 80 1005 L 180 1020 L 300 998 L 420 1018 L 560 1000 L 700 1016 L 840 996 L 960 1014 L 1100 1000 L 1100 1060 L -20 1060 Z" fill="#7a4a26" opacity={0.75} />
      <rect x={0} y={1050} width={1080} height={90} fill="#c98a4a" opacity={0.35} />
      <Kabur id="p04k" kuat={4}><Kelapa x={400} y={1060} s={0.5} t={t} col="#3a2010" lengkung={10} /><Kelapa x={840} y={1050} s={0.55} t={t + 1} col="#3a2010" lengkung={0} /></Kabur>
      <rect x={0} y={1140} width={1080} height={200} fill={INK} />
      <Figure kind={{ ...PRESET.lastri, selendang: false }} x={360} y={1140} s={2.5} pose={gait(1.2)} />
      <Figure kind="bayu" x={580} y={1140} s={2.7} pose={gait(2.1)} />
      <Semak x={30} y={1150} s={0.5} t={t} col={INK} />
    </Bingkai>
  );
};

/** PL05: Parman close-up memegang lilin putih dan kain hitam terlipat di lengan. */
export const ReplikaPL05: React.FC = () => (
  <Bingkai judul="PENJAGA LILIN">
    <Backdrop id="p05" lx={720} ly={760} r={1000} floor={1920} />
    <Dinding id="p05d" pola="anyaman" h={1920} o={0.22} ukuran={190} />
    {/* Parman tampak samping, besar di kiri; tangan memegang lilin putih tegak, kain hitam terlipat di lengan */}
    <g fill={INK}>
      <circle cx={150} cy={110} r={150} />
      <path d="M -40 240 L 230 250 C 300 300 330 420 340 560 C 360 760 380 900 360 1100 L 340 1920 L -40 1920 Z" />
      <path d="M 300 600 C 380 760 420 880 470 930 L 560 930 L 570 980 L 470 1000 C 380 960 300 860 260 760 Z" />
      <ellipse cx={555} cy={955} rx={34} ry={44} />
    </g>
    <BatangLilin x={532} y={1020} s={2} />
    <g fill={INK}><path d="M 520 930 q 20 -10 48 2 l -4 30 q -20 -8 -44 -4 Z" /></g>
    <path d="M -10 1190 C 150 1170 330 1190 430 1240 C 450 1300 400 1350 300 1365 L -10 1365 Z" fill="#0b0604" />
    <path d="M 20 1260 C 160 1250 300 1262 410 1280" stroke="#2a1a10" strokeWidth={4} fill="none" />
  </Bingkai>
);

/** PL12: tumpukan kain hitam berisi uang di meja, koin berjajar. */
export const ReplikaPL12: React.FC = () => (
  <Bingkai judul="PENJAGA LILIN">
    <Backdrop id="p12" lx={500} ly={800} r={1200} floor={1048} tone="kelabu" bright={0.55} />
    <Dinding id="p12d" pola="anyamanHalus" h={1048} o={0.2} ukuran={70} />
    <rect x={764} y={0} width={60} height={1048} fill={INK} />
    <rect x={0} y={718} width={1080} height={22} fill={INK} />
    <rect x={0} y={1040} width={1080} height={60} fill={INK} />
    <TumpukanKain x={520} y={1042} s={2.1} uang={5} />
    <Koin x={210} y={1052} n={7} jarak={78} />
  </Bingkai>
);

/** PL30: Lastri berdiri di ambang pintu terang, Parman duduk di bangku. */
export const ReplikaPL30: React.FC = () => (
  <Bingkai judul="PENJAGA LILIN">
    <Backdrop id="p30" lx={420} ly={760} r={1100} floor={1220} />
    <Dinding id="p30d" pola="anyaman" h={1220} o={0.34} ukuran={110} />
    <rect x={0} y={170} width={1080} height={22} fill={INK} />
    <rect x={16} y={600} width={260} height={620} fill="#ffcf80" />
    <Glow id="p30g" x={146} y={900} r={300} o={0.4} c="#ffe0a0" />
    <rect x={0} y={580} width={300} height={22} fill={INK} /><rect x={0} y={600} width={16} height={620} fill={INK} /><rect x={276} y={600} width={22} height={620} fill={INK} />
    <Figure kind="lastri" x={150} y={1220} s={5.2} pose={{ ...POSE.berdiri, aF: [20, 70] }} />
    <PintuKamar x={810} y={1220} w={290} h={505} kisi={3} />
    <Bangku x={456} y={1220} w={340} h={80} />
    <Figure kind="bayu" x={640} y={1150} s={5.4} pose={{ ...POSE.duduk, head: 4, aF: [40, 30], aB: [30, 30] }} />
  </Bingkai>
);

/** PL36: lemari pakaian, rak dengan radio, tiang gelap. */
export const ReplikaPL36: React.FC = () => (
  <Bingkai judul="PENJAGA LILIN">
    <Backdrop id="p36" lx={760} ly={700} r={1100} floor={1320} />
    <Dinding id="p36d" pola="anyaman" h={1320} o={0.26} ukuran={110} />
    <rect x={0} y={380} width={90} height={940} fill={INK} />
    <LemariPakaian x={160} y={1320} s={1.35} garis="#6a4a2a" />
    <rect x={480} y={0} width={80} height={1320} fill="#000" opacity={0.35} />
    <RakRadio x={880} y={548} s={1.3} />
  </Bingkai>
);

/** PL39: jam dinding, jarum di jam dua. */
export const ReplikaPL39: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="p39" lx={420} ly={700} r={1300} floor={1920} />
      <Dinding id="p39d" pola="anyaman" h={1920} o={0.3} ukuran={150} />
      <JamDinding x={540} y={790} s={1.75} t={t} jam={2} />
      <Kabur id="p39k" kuat={10}><circle cx={20} cy={1760} r={120} fill={INK} /></Kabur>
    </Bingkai>
  );
};

/** PL44: jalan kampung di antara dua rumah, pagar bambu, cahaya di ujung jalan. */
export const ReplikaPL44: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const rumah = '#3d2c20';
  return (
    <Bingkai judul="PENJAGA LILIN">
      <Backdrop id="p44" lx={540} ly={520} r={1200} floor={1130} tone="dusk" bright={0.7} />
      <Glow id="p44g" x={540} y={520} r={420} o={0.55} c="#ffe8b8" />
      <RumahKampung x={-60} y={1130} w={500} h={590} atap={0.27} col={rumah} jx={0.38} />
      <RumahKampung x={640} y={1130} w={500} h={580} atap={0.27} col={rumah} jx={0.6} />
      <rect x={440} y={540} width={200} height={590} fill="#dcc29a" opacity={0.7} />
      <KabutLantai id="p44f" y={1120} t={t} o={0.4} warna="#c9b08a" />
      <PagarBambu x={0} y={1130} w={225} s={1.8} col="#2a1d14" />
      <PagarBambu x={760} y={1130} w={180} s={1.8} col="#2a1d14" />
      <Dinding id="p44w" pola="anyamanHalus" x={-60} y={540} w={500} h={590} o={0.12} ukuran={50} terang />
      <Dinding id="p44w2" pola="anyamanHalus" x={640} y={550} w={500} h={580} o={0.12} ukuran={50} terang />
      <rect x={0} y={1130} width={1080} height={800} fill="#1a1008" />
      <path d="M 500 1130 L 580 1130 L 900 1920 L 180 1920 Z" fill="#9a8466" opacity={0.55} />
      <Kabur id="p44k" kuat={10}><g opacity={0.65}><path d="M 300 1900 C 420 1500 600 1200 820 860 C 700 1200 560 1500 420 1920 Z" fill={INK} /><path d="M 620 1300 C 760 1150 900 1100 1000 1050 C 900 1160 780 1260 700 1400 Z" fill={INK} /></g></Kabur>
    </Bingkai>
  );
};

/** PL46: Lastri menyimpan lilin putih dan kain terlipat di laci. */
export const ReplikaPL46: React.FC = () => (
  <Bingkai judul="PENJAGA LILIN">
    <Backdrop id="p46" lx={500} ly={600} r={1200} floor={1700} />
    <Dinding id="p46d" pola="anyaman" h={1700} o={0.3} ukuran={190} />
    <MejaLaci x={4} y={1700} w={760} h={830} />
    <rect x={244} y={862} width={200} height={34} rx={4} fill="#ece6da" />
    {/* Lastri dari kanan atas: badan, lengan meraih laci, ujung selendang putih menjuntai */}
    <g fill={INK}>
      <path d="M 640 0 L 1080 0 L 1080 1500 C 980 1300 900 1000 860 760 C 830 600 760 400 700 240 Z" />
      <path d="M 760 420 C 700 520 620 620 560 700 L 600 740 C 680 660 760 560 820 470 Z" />
      <path d="M 540 690 l 30 -14 l 40 40 l -12 26 Z" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${548 + i * 12} ${700 + i * 4} l ${-14 + i * 2} 46`} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}
    </g>
    <path d="M 500 0 L 560 0 L 556 610 L 540 640 L 520 610 L 504 640 L 498 600 Z" fill="#ece6da" />
  </Bingkai>
);

// ------------------------------------------------------------- kelompok 4: Kurang Selembar (rumah, warung, bangunan)
/** KS01: rumah tampak potong, lemari kaca di kiri, Ningsih menjahit di kanan. */
export const ReplikaKS01: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k01" lx={520} ly={900} r={1100} floor={1320} />
      <Kabur id="k01b" kuat={14}><rect x={40} y={0} width={60} height={1320} fill={INK} opacity={0.5} /></Kabur>
      <RumahPotong x={0} y={1320} puncak={500} tinggi={700} atap={360} />
      <LemariKaca x={0} y={1320} w={280} h={500} />
      <MesinJahit x={810} y={1320} s={0.62} t={t} jalan={0.6} />
      <Figure kind="ningsih" x={980} y={1320} s={5} dir={-1} pose={{ ...POSE.duduk, aF: [50, 70], aB: [40, 70] }} />
    </Bingkai>
  );
};

/** KS03: Ningsih mengambil kaleng di lemari rak. */
export const ReplikaKS03: React.FC = () => (
  <Bingkai judul="KURANG SELEMBAR">
    <Backdrop id="k03" lx={560} ly={700} r={1100} floor={1580} />
    <rect x={0} y={120} width={1080} height={40} fill={INK} />
    <rect x={60} y={120} width={28} height={1460} fill={INK} />
    <LemariRak x={132} y={1580} w={612} h={1060} rak={[0.3, 0.57]}>
      <g fill="#2a1a10" stroke="#6a4a2a" strokeWidth={3}>
        <rect x={120} y={-830} width={200} height={90} />{[0, 1, 2].map((i) => <line key={i} x1={130} y1={-812 + i * 26} x2={310} y2={-812 + i * 26} />)}
      </g>
      <KalengBiskuit x={400} y={-475} s={0.36} uang={0} />
    </LemariRak>
    <Figure kind="ningsih" x={760} y={1580} s={9.4} dir={-1} pose={{ ...POSE.berdiri, aF: [95, -10], head: 6 }} />
  </Bingkai>
);

/** KS09: rak toples warung, laci warung ditarik Ningsih. */
export const ReplikaKS09: React.FC = () => (
  <Bingkai judul="KURANG SELEMBAR">
    <Backdrop id="k09" lx={540} ly={600} r={1200} floor={1580} />
    <RakToples y={330} baris={2} jarak={260} col="#3a2414" />
    <MejaWarung x={0} y={1580} w={544} h={520} buka={250} />
    <Figure kind="ningsih" x={960} y={1580} s={10.5} dir={-1} pose={{ ...POSE.berdiri, lean: 14, head: 16, aF: [32, 8] }} />
  </Bingkai>
);

/** KS12: close-up baskom berisi air beriak, yuyu memanjat bibir baskom. */
export const ReplikaKS12: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k12" lx={540} ly={500} r={1100} floor={1500} />
      <Baskom x={540} y={1230} s={2.9} air={1} riak={1} t={t} />
      <Yuyu x={860} y={640} s={3.6} t={t} dir={-1} jalan={0.6} />
      <Yuyu x={960} y={900} s={3.2} t={t + 1} dir={-1} jalan={0.6} />
      <Yuyu x={110} y={700} s={3.2} t={t + 2} jalan={0.6} />
    </Bingkai>
  );
};

/** KS18: rumah dua lantai Pak Wiryo yang sedang dibangun, jendela atas menyala. */
export const ReplikaKS18: React.FC = () => (
  <Bingkai judul="KURANG SELEMBAR">
    <Backdrop id="k18" lx={540} ly={500} r={1100} floor={1580} />
    <RumahBertingkat y={1580} />
  </Bingkai>
);

/** KS23: bangunan Pak Wiryo berhenti dibangun: tiang beton, perancah, ember. */
export const ReplikaKS23: React.FC = () => (
  <Bingkai judul="KURANG SELEMBAR">
    <Backdrop id="k23" lx={600} ly={700} r={1000} floor={1100} />
    <BangunanSetengahJadi y={1000} />
  </Bingkai>
);

/** KS24: tukang pulang membawa cangkul dan ember, rumah di kanan, perancah samar. */
export const ReplikaKS24: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const tukang = (x: number, ph: number, k: number, bawa: 'cangkul' | 'ember') => (
    <g key={k}>
      <Figure kind="tukang" x={x} y={1160} s={3.6} pose={{ ...gait(ph), aF: bawa === 'cangkul' ? [120, 70] : [10, 10] }} />
      {bawa === 'cangkul'
        ? <g stroke={INK} strokeWidth={5}><line x1={x - 50} y1={1160 - 410} x2={x + 70} y2={1160 - 300} /><path d={`M ${x - 56} ${1160 - 420} l -10 36 l 14 4 Z`} fill={INK} /></g>
        : <Ember x={x + 22} y={1160 - 70} s={0.8} />}
    </g>
  );
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k24" lx={590} ly={700} r={1100} floor={1160} />
      <g opacity={0.35}><RumahBertingkat y={1160} nyala={0} /></g>
      <RumahKampung x={640} y={1160} w={520} h={420} atap={0.55} jendela={false} col="#2a1a10" />
      <KabutLantai id="k24k" y={1150} t={t} o={0.35} warna="#d9b88a" />
      <rect x={0} y={1160} width={1080} height={800} fill={INK} />
      {tukang(340, 1, 0, 'cangkul')}{tukang(500, 2.2, 1, 'ember')}{tukang(640, 3.1, 2, 'cangkul')}
    </Bingkai>
  );
};

/** KS07: kampung senja, dua rumah, kelapa, tetangga bercakap. */
export const ReplikaKS07: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k07" lx={540} ly={700} r={1100} floor={1140} />
      <g opacity={0.5}><Kabur id="k07k" kuat={5}><Kelapa x={444} y={1140} s={1.9} t={t} col="#2a1a10" lengkung={10} /></Kabur></g>
      <RumahKampung x={-80} y={1140} w={450} h={620} atap={0.3} jendela={false} col="#5a3c22" />
      <RumahKampung x={424} y={1140} w={520} h={620} atap={0.3} jendela={false} col="#5a3c22" />
      <rect x={0} y={1140} width={1080} height={800} fill={INK} />
      <Figure kind="ningsih" x={64} y={1140} s={3.4} pose={POSE.berdiri} />
      <Figure kind="bayu" x={544} y={1140} s={3.4} pose={{ ...POSE.berdiri, aF: [30, 30] }} />
      <Figure kind="wiryo" x={644} y={1140} s={3.4} dir={-1} pose={{ ...POSE.berdiri, aF: [40, 40] }} />
    </Bingkai>
  );
};

// ------------------------------------------------------------- kelompok 5: Kurang Selembar (malam, hantu, cermin)
/** KS00: tangan mengambil selembar uang dari tumpukan di samping kaleng. */
export const ReplikaKS00: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k00" lx={520} ly={700} r={900} floor={1112} bright={0.75} />
      <rect x={0} y={1112} width={880} height={180} fill={INK} />
      <KalengBiskuit x={60} y={1100} s={0.95} uang={0} />
      <g transform="translate(380 1090) rotate(-14)"><rect x={0} y={-500} width={44} height={500} fill={INK} /></g>
      <TumpukanUang x={460} y={1104} w={310} n={5} />
      <TanganHantu x={610} y={840} s={1.2} t={t} sudut={62} col={INK} tebal={1.5} />
      <rect x={480} y={930} width={170} height={10} fill={INK} transform="rotate(-14 560 935)" />
    </Bingkai>
  );
};

/** KS20: gelas susu dan permen di meja, tangan kecil menjulur dari kanan. */
export const ReplikaKS20: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k20" lx={540} ly={620} r={1000} floor={1120} />
      <rect x={60} y={1120} width={1020} height={20} fill={INK} />
      <rect x={0} y={1140} width={1080} height={200} fill={INK} />
      <GelasSusu id="k20g" x={244} y={1120} s={1.7} />
      <Permen x={384} y={1100} s={1.6} /><Permen x={504} y={1104} s={1.6} /><Permen x={684} y={1100} s={1.6} />
      <TanganHantu x={830} y={930} s={0.62} t={t} sudut={78} col={INK} tebal={1.8} />
    </Bingkai>
  );
};

/** KS31: Sugeng berbaring sakit di dipan. */
export const ReplikaKS31: React.FC = () => (
  <Bingkai judul="KURANG SELEMBAR">
    <Backdrop id="k31" lx={540} ly={500} r={1100} floor={1140} />
    <rect x={0} y={1140} width={1080} height={800} fill={INK} />
    <ellipse cx={700} cy={1100} rx={130} ry={46} fill={INK} />
    <rect x={0} y={1060} width={800} height={90} fill={INK} />
    <Figure kind={{ badan: 'laki', rambut: 'pendek', bawah: 'sarung', atasan: 'kaos', gemuk: 1.45, kepalaBesar: 1.3 }} x={-60} y={1030} s={8.4} dir={-1} rot={-90} pose={{ ...POSE.berdiri, head: -14 }} />
  </Bingkai>
);

/** KS35: Pak Wiryo muncul tembus pandang di ambang pintu biru berkabut. */
export const ReplikaKS35: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k35" lx={540} ly={700} r={1300} floor={1400} tone="biru" bright={0.9} />
      <rect x={80} y={380} width={1008} height={940} fill="#8e9bb0" opacity={0.45} />
      <path d="M 80 1000 L 360 820 L 520 980 L 760 860 L 1088 1060 L 1088 1320 L 80 1320 Z" fill="#6a7690" opacity={0.4} />
      <HantuTembus id="k35h" y0={520} y1={1250} o={0.75}>
        <Figure kind={{ ...PRESET.wiryo, gemuk: 1.2 }} x={500} y={1780} s={12} dir={1} pose={{ ...POSE.berdiri, head: 6 }} col="#262c3a" />
      </HantuTembus>
      <KabutLantai id="k35k" y={1260} t={t} o={0.55} warna="#c9d3e2" />
    </Bingkai>
  );
};

/** KS36: Pak Wiryo berdiri di pintu, lembaran uang melayang, Ningsih kabur di depan. */
export const ReplikaKS36: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k36" lx={540} ly={700} r={1300} floor={1500} tone="biru" bright={0.85} />
      <rect x={120} y={400} width={760} height={1100} fill="#9aa6ba" opacity={0.45} />
      <HantuTembus id="k36h" y0={540} y1={1500} o={0.85} kabur={1}>
        <Figure kind={{ ...PRESET.wiryo, gemuk: 1.15 }} x={470} y={1640} s={12} dir={1} pose={{ ...POSE.berdiri, aF: [30, 20] }} col="#1c2130" />
      </HantuTembus>
      <UangTerbang x={600} y={940} w={200} h={280} t={t} n={10} />
      <Kabur id="k36b" kuat={16}><Figure kind="ningsih" x={60} y={2350} s={15} dir={1} pose={POSE.berdiri} col="#0c0f16" /></Kabur>
      <KabutLantai id="k36k" y={1450} t={t} o={0.4} warna="#c9d3e2" />
    </Bingkai>
  );
};

/** KS40: Ningsih melepas cermin dari pintu lemari (biru gelap). */
export const ReplikaKS40: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k40" lx={300} ly={800} r={1200} floor={1320} tone="biru" bright={0.8} />
      <rect x={912} y={0} width={40} height={1320} fill={INK} />
      <LemariPakaian x={32} y={1320} s={1.6} col="#0e1018" garis="#3a4658" />
      <Cermin id="k40c" x={260} y={1220} w={200} h={430} t={t} pantul={0.6} />
      <Figure kind="ningsih" x={560} y={1320} s={8.6} dir={-1} pose={{ ...POSE.berdiri, aF: [60, 40], head: 6 }} col="#0e1018" />
    </Bingkai>
  );
};

/** KS21: Ningsih di depan lemari rak, sinar pagi dari kanan, gelas susu di lantai. */
export const ReplikaKS21: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k21" lx={820} ly={600} r={1100} floor={1240} />
      <rect x={0} y={120} width={1080} height={26} fill={INK} />
      <SinarCahaya id="k21s" x={1080} y={300} w={420} panjang={1100} sudut={52} t={t} o={0.3} />
      <LemariRak x={200} y={1240} w={560} h={860} rak={[0.32, 0.58]}>
        <g fill="#2a1a10" stroke="#6a4a2a" strokeWidth={3}><rect x={80} y={-600} width={140} height={90} />{[0, 1, 2].map((i) => <line key={i} x1={88} y1={-584 + i * 26} x2={212} y2={-584 + i * 26} />)}</g>
        <KalengBiskuit x={380} y={-380} s={0.3} uang={0} />
      </LemariRak>
      <Figure kind="ningsih" x={790} y={1240} s={8.4} dir={-1} pose={{ ...POSE.berdiri, aF: [70, 10] }} />
      <GelasSusu id="k21g" x={564} y={1240} s={0.6} />
    </Bingkai>
  );
};

// ------------------------------------------------------------- kelompok 6: Kurang Selembar (sisa)
/** KS32: jam dua, kelereng menggelinding di lantai dekat dipan. */
export const ReplikaKS32: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k32" lx={540} ly={600} r={1000} floor={980} bright={0.55} />
      <rect x={0} y={980} width={1080} height={940} fill="#1a0f08" />
      <Kelereng id="k32k" butir={[[312, 1088]]} t={t} r={14} />
      <g fill={INK}><rect x={760} y={940} width={330} height={160} /><path d="M 880 940 Q 940 900 1000 920 L 1080 920 L 1080 940 Z" /></g>
      <LabelWaktu teks="JAM 02.00" o={0.85} />
    </Bingkai>
  );
};

/** KS48: rumah tetangga malam, jendela berjeruji menyala, kabut di tanah. */
export const ReplikaKS48: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k48" lx={600} ly={800} r={1100} floor={1320} bright={0.6} />
      <rect x={912} y={680} width={170} height={640} fill="#3a2416" opacity={0.8} />
      <RumahPapan id="k48r" x={52} y={1320} w={860} h={640} atap={380} jendela={[0.53, 0.22, 0.26, 0.28]} />
      <KabutLantai id="k48k" y={1300} t={t} o={0.45} warna="#d6c2a2" />
    </Bingkai>
  );
};

/** KS13: Ningsih berlutut menaruh baskom berisi yuyu di bawah lemari; cahaya di belakangnya. */
export const ReplikaKS13: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k13" lx={704} ly={880} r={1050} floor={1180} />
      <Glow id="k13g" x={704} y={880} r={300} o={0.45} c="#ffd896" />
      <LemariPakaian x={24} y={1180} s={2} garis="#4a3020" />
      <rect x={344} y={560} width={128} height={440} fill="#f2c27a" opacity={0.75} />
      <Figure kind={{ ...PRESET.ningsih, bawah: "celana" }} x={660} y={1180} s={10.4} dir={-1} pose={{ lean: 50, head: 28, aF: [36, 6], aB: [24, 12], lF: [72, 76], lB: [4, 94] }} />
      <Baskom x={454} y={1172} s={0.48} yuyu={3} t={t} />
    </Bingkai>
  );
};

/** KS14: jam dua di rumah tampak potong: lemari kaca, mesin jahit, Sugeng tidur di lantai, baskom. */
export const ReplikaKS14: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k14" lx={540} ly={700} r={1100} floor={1200} bright={0.75} />
      <RumahPotong x={0} y={1200} puncak={320} tinggi={900} atap={340} />
      <LampuTiang id="k14l" x={690} y={520} s={0.8} t={t} />
      <LemariKaca x={8} y={1200} w={360} h={660} />
      <MesinJahit x={980} y={1200} s={0.55} t={t} />
      <Figure kind={{ badan: 'laki', rambut: 'pendek', bawah: 'sarung', atasan: 'kaos', gemuk: 1.3 }} x={420} y={1185} s={4.6} dir={-1} rot={-90} pose={POSE.berdiri} />
      <Baskom x={196} y={1200} s={0.3} />
      <LabelWaktu teks="JAM 02.00" o={0.85} />
    </Bingkai>
  );
};

/** KS28: Ningsih menjahit dengan mesin baru; gulungan kain di meja kiri. */
export const ReplikaKS28: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k28" lx={620} ly={640} r={1000} floor={1280} />
      <g stroke={INK} strokeWidth={10}><line x1={0} y1={200} x2={1080} y2={60} /><line x1={0} y1={60} x2={1080} y2={200} opacity={0.6} /><line x1={0} y1={30} x2={1080} y2={30} /></g>
      <LampuTiang id="k28l" x={1068} y={540} s={0.8} t={t} />
      <MejaPendek x={40} y={1280} w={430} h={240} tebal={22} />
      <GulunganKain x={70} y={1060} s={0.95} n={3} />
      <MesinJahit x={660} y={1280} s={1.05} t={t} jalan={0.8} />
      <Figure kind="ningsih" x={930} y={1280} s={6.6} dir={-1} pose={{ ...POSE.duduk, aF: [60, 40], aB: [50, 50] }} />
    </Bingkai>
  );
};

/** KS39: cermin di pintu memantulkan cahaya lampu (tuyul takut melihat wajahnya). */
export const ReplikaKS39: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k39" lx={560} ly={800} r={1000} floor={1500} tone="biru" bright={0.75} />
      <rect x={240} y={0} width={640} height={1500} fill="#151a24" />
      <Cermin id="k39c" x={352} y={1360} w={368} h={940} t={t} />
      <circle cx={280} cy={560} r={9} fill="#3a4250" />
      <rect x={860} y={0} width={100} height={1500} fill="#05070b" />
    </Bingkai>
  );
};

/** KS42: Ningsih menaruh uang kaleng di depan pintu tetangga; dua rumah, kelapa, kabut. */
export const ReplikaKS42: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k42" lx={540} ly={760} r={1000} floor={1280} />
      <g opacity={0.5}><Kabur id="k42p" kuat={4}><Kelapa x={552} y={1280} s={2.3} t={t} col="#2a1a10" lengkung={0} /></Kabur></g>
      <RumahPapan id="k42a" x={72} y={1280} w={380} h={560} atap={360} nyala={0} col="#4a3020" garis="#6a4a30" />
      <RumahPapan id="k42b" x={452} y={1280} w={620} h={560} atap={350} nyala={0} col="#4a3020" garis="#6a4a30" />
      <rect x={400} y={720} width={120} height={560} fill="#e6c48a" opacity={0.5} />
      <KabutLantai id="k42k" y={1250} t={t} o={0.5} warna="#d9c09a" />
      <g opacity={0.45}><Pisang x={140} y={1300} s={1.1} t={t} /><Pisang x={960} y={1300} s={1} t={t + 1} /></g>
      <Figure kind="ningsih" x={672} y={1280} s={5.2} dir={1} pose={{ ...POSE.membawa }} hold={<g transform="translate(0 6)"><rect x={-6} y={0} width={12} height={10} fill={INK} /></g>} />
      <rect x={0} y={1280} width={1080} height={700} fill={INK} />
    </Bingkai>
  );
};

/** KS16: barisan yuyu dijajarkan rapi di lantai. */
export const ReplikaKS16: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="KURANG SELEMBAR">
      <Backdrop id="k16" lx={540} ly={500} r={1000} floor={960} />
      <rect x={0} y={960} width={1080} height={960} fill="#1e1008" />
      {[0, 150, 300, 450, 600, 750, 900, 1050].map((x, i) => <Yuyu key={x} x={x} y={950} s={1.7} t={t + i} jalan={0.25} />)}
      {[160, 400, 640, 880].map((x) => <ellipse key={x} cx={x} cy={1060} rx={60} ry={10} fill="#5a3a20" opacity={0.6} />)}
    </Bingkai>
  );
};

// ================================================================ Tawa Dari Jauh (video lengkap)
const MBAH = { ...PRESET.nenek, rambut: 'terurai' as const, bungkuk: 9 };
const PisangKabur: React.FC<{ id: string; t: number; o?: number; col?: string; pohon: { x: number; y: number; s: number; tinggi?: number; seed?: number }[] }> = ({ id, t, o = 0.95, col = '#26130a', pohon }) => (
  <g opacity={o}><Kabur id={id} kuat={2}>{pohon.map((p, i) => <PohonPisang key={i} x={p.x} y={p.y} s={p.s} t={t} col={col} seed={p.seed ?? i + 1} tinggi={p.tinggi ?? 260} kering={1} lebarDaun={1.7} />)}</Kabur></g>
);
const Gendong: React.FC<{ id: string }> = ({ id }) => <Bedong id={id} x={2} y={-1} s={0.3} rot={-20} />;

/** TDJ00: rumah kiri, rumpun pisang besar, jemuran baju putih. */
export const ReplikaTDJ00: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="TAWA DARI JAUH">
      <Backdrop id="t00" lx={540} ly={460} r={1050} floor={1300} tone="dusk" />
      <PisangKabur id="t00p" t={t} pohon={[{ x: 560, y: 1300, s: 1.9, tinggi: 200, seed: 3 }, { x: 1020, y: 1300, s: 2.5, tinggi: 330, seed: 5 }, { x: 330, y: 1300, s: 1.2, tinggi: 260, seed: 7 }, { x: 830, y: 1330, s: 1.1, tinggi: 120, seed: 2 }]} />
      <path d="M 0 312 L 295 620 L 125 620 L 125 1320 L 0 1320 Z" fill={INK} />
      <Jemuran x1={200} x2={725} y={1320} atas={845} kendur={6} s={1.6} t={t} isi={[{ x: 262, jenis: 'kaos' }, { x: 372, jenis: 'popok' }, { x: 470, jenis: 'celana' }, { x: 585, jenis: 'kain', s: 1.1 }, { x: 660, jenis: 'kaos' }]} />
      <rect x={0} y={1320} width={1080} height={600} fill={INK} />
    </Bingkai>
  );
};

/** TDJ01: rumah beratap dengan ambang menyala; Sari menggendong Laras, Bayu membawa kotak. */
export const ReplikaTDJ01: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="TAWA DARI JAUH">
      <Backdrop id="t01" lx={800} ly={560} r={950} floor={1237} tone="dusk" />
      <PisangKabur id="t01p" t={t} o={0.7} pohon={[{ x: 60, y: 1240, s: 1.6, tinggi: 220, seed: 4 }, { x: 260, y: 1240, s: 1.1, tinggi: 260, seed: 6 }]} />
      <g fill={INK}>
        <path d="M 150 562 L 662 562 L 805 775 L 55 775 Z" />
        <rect x={150} y={775} width={95} height={462} />
        <rect x={245} y={775} width={192} height={60} />
        <rect x={245} y={1012} width={192} height={225} />
        <rect x={662} y={775} width={50} height={462} />
        <rect x={437} y={775} width={225} height={50} />
        <rect x={135} y={1200} width={600} height={37} />
      </g>
      <g fill={INK}>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={262 + i * 30} y={835} width={10} height={177} />)}</g>
      <g fill="#e8b46a" opacity={0.9}>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={475 + i * 34} cy={800} rx={8} ry={6} />)}</g>
      <Glow id="t01g" x={550} y={1000} r={220} o={0.35} />
      <Figure kind="sari" x={545} y={1225} s={4.3} dir={-1} pose={{ ...POSE.membawa }} hold={<Gendong id="t01b" />} />
      <Figure kind="bayu" x={812} y={1237} s={4.4} dir={1} pose={gait(1.2)} hold={<rect x={-26} y={-4} width={52} height={36} fill={INK} />} />
      <rect x={0} y={1237} width={1080} height={700} fill={INK} />
    </Bingkai>
  );
};

/** TDJ02: Mbah di balik pagar bambu menyapa Sari yang menggendong Laras; jemuran di atas. */
export const ReplikaTDJ02: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="TAWA DARI JAUH">
      <Backdrop id="t02" lx={575} ly={500} r={1000} floor={1225} tone="dusk" />
      <PisangKabur id="t02p" t={t} pohon={[{ x: 820, y: 1225, s: 1.7, tinggi: 260, seed: 5 }, { x: 1040, y: 1225, s: 1.3, tinggi: 280, seed: 8 }, { x: 620, y: 1225, s: 1.1, tinggi: 240, seed: 2 }]} />
      <Jemuran x1={222} x2={1025} y={1225} atas={735} kendur={-6} s={1.5} t={t} isi={[{ x: 470, jenis: 'popok' }, { x: 562, jenis: 'kaos' }, { x: 712, jenis: 'kaos', s: 0.9 }, { x: 937, jenis: 'kain' }]} />
      <PagarBambu x={0} y={1225} w={520} s={2.1} />
      <Figure kind={MBAH} x={262} y={1225} s={5.8} dir={1} pose={{ ...POSE.berdiri, lean: 3, head: 12, aF: [62, 20], aB: [10, 10] }} />
      <Figure kind="sari" x={760} y={1225} s={5.6} dir={-1} pose={{ ...POSE.membawa }} hold={<Gendong id="t02b" />} />
      <rect x={0} y={1225} width={1080} height={700} fill={INK} />
    </Bingkai>
  );
};

/** TDJ03: rumah dengan ambang menyala; Sari di pintu, Bayu berangkat sif malam. */
export const ReplikaTDJ03: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="TAWA DARI JAUH">
      <Backdrop id="t03" lx={830} ly={700} r={1000} floor={1212} tone="dusk" />
      <g fill={INK}>
        <path d="M 0 312 L 535 312 L 712 562 L 0 562 Z" />
        <rect x={0} y={562} width={575} height={650} />
      </g>
      <rect x={220} y={662} width={267} height={525} fill="#d9a560" />
      <Glow id="t03g" x={350} y={950} r={260} o={0.35} />
      <g fill="#e8b46a" opacity={0.9}>{[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={262 + i * 44} cy={627} rx={9} ry={7} />)}</g>
      <Figure kind="sari" x={362} y={1187} s={5} dir={1} pose={{ ...POSE.berdiri, aF: [70, 20] }} />
      <Figure kind="bayu" x={775} y={1212} s={5} dir={1} pose={gait(0.6)} hold={<rect x={-12} y={0} width={24} height={34} rx={3} fill={INK} />} />
      <rect x={0} y={1212} width={1080} height={700} fill={INK} />
    </Bingkai>
  );
};

/** TDJ04: kamar: ranjang bayi, dipan, Sari tertidur; jendela berdaun dan lampu rak. */
export const ReplikaTDJ04: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="TAWA DARI JAUH">
      <Backdrop id="t04" lx={640} ly={620} r={1000} floor={1287} />
      <g fill={INK}><rect x={0} y={270} width={1080} height={24} /><rect x={1045} y={240} width={35} height={1050} /></g>
      <LampShelf id="t04l" x={450} y={660} s={1.1} t={t} />
      <g fill={INK}>
        <rect x={562} y={430} width={60} height={370} />
        <rect x={960} y={430} width={65} height={370} />
        <rect x={622} y={420} width={338} height={16} /><rect x={622} y={784} width={338} height={16} />
        <rect x={622} y={420} width={14} height={380} /><rect x={946} y={420} width={14} height={380} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={690 + i * 70} y={436} width={12} height={348} />)}
        <rect x={600} y={800} width={380} height={14} />
      </g>
      <rect x={636} y={436} width={310} height={348} fill="#120804" opacity={0.55} />
      <Crib x={95} y={1287} w={280} h={330} bars={9}><Bedong id="t04b" x={145} y={-245} s={1.9} /></Crib>
      <g fill={INK}><rect x={400} y={1137} width={650} height={40} /><rect x={400} y={1060} width={26} height={230} /><rect x={1015} y={1100} width={22} height={190} /></g>
      <Figure kind="sari" x={760} y={1132} s={4} dir={1} rot={-90} pose={POSE.berdiri} />
      <rect x={0} y={1287} width={1080} height={640} fill={INK} />
    </Bingkai>
  );
};

/** TDJ08: jendela berjeruji besar di atas ranjang bayi; Laras menangis. */
export const ReplikaTDJ08: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="TAWA DARI JAUH">
      <Backdrop id="t08" lx={200} ly={700} r={900} floor={1500} />
      <g fill={INK}>
        <rect x={295} y={250} width={525} height={575} />
        <rect x={270} y={810} width={575} height={26} />
      </g>
      <g stroke="#2a160a" strokeWidth={4}><line x1={557} y1={262} x2={557} y2={810} /><line x1={330} y1={540} x2={530} y2={540} /><line x1={585} y1={540} x2={785} y2={540} /></g>
      <Crib x={262} y={1500} w={485} h={600} bars={8}><Bedong id="t08b" x={245} y={-405} s={3.6} /></Crib>
      <g fill={INK}><rect x={0} y={1172} width={190} height={34} /><rect x={160} y={1200} width={24} height={300} /></g>
      <rect x={0} y={1500} width={1080} height={420} fill={INK} />
    </Bingkai>
  );
};

/** TDJ09: Sari di dipan mencium bau kamboja yang masuk dari jendela; bunga kamboja di ambang dan dipan. */
export const ReplikaTDJ09: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="TAWA DARI JAUH">
      <Backdrop id="t09" lx={560} ly={600} r={1000} floor={1300} />
      <LampShelf id="t09l" x={325} y={700} s={1.1} t={t} />
      <g fill={INK}>
        <rect x={675} y={500} width={337} height={350} />
        <rect x={660} y={840} width={365} height={22} />
      </g>
      <rect x={705} y={525} width={280} height={300} fill="#140a04" opacity={0.6} />
      <JejakBau id="t09j" dari={[690, 800]} ke={[505, 750]} t={t} />
      <BungaKamboja x={650} y={805} s={1.2} />
      <g fill={INK}><rect x={32} y={1087} width={580} height={40} /><rect x={32} y={880} width={22} height={420} /><rect x={580} y={1120} width={22} height={180} /><ellipse cx={135} cy={1068} rx={70} ry={18} /></g>
      <Figure kind="sari" x={500} y={1087} s={5.8} dir={1} pose={{ ...POSE.timpuh, lean: 0, aF: [150, 150], head: -6 }} />
      <BungaKamboja x={575} y={1012} s={1.3} rot={20} />
      <Crib x={655} y={1300} w={307} h={370} bars={6}><Bedong id="t09b" x={155} y={-280} s={2.1} /></Crib>
      <rect x={0} y={1300} width={1080} height={620} fill={INK} />
    </Bingkai>
  );
};

/** TDJ10: Mbah di balik gerbang pagar, Sari di beranda rumah yang menyala. */
export const ReplikaTDJ10: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="TAWA DARI JAUH">
      <Backdrop id="t10" lx={420} ly={620} r={1000} floor={1225} tone="dusk" />
      <rect x={645} y={387} width={435} height={838} fill="#b88a55" opacity={0.75} />
      <rect x={695} y={570} width={37} height={255} fill="#f3c27a" />
      <g fill={INK}>
        <path d="M 512 287 L 1080 287 L 1080 50 L 735 50 Z" />
        <rect x={562} y={287} width={26} height={938} />
        <rect x={645} y={387} width={14} height={838} />
      </g>
      <PagarBambu x={390} y={1225} w={110} s={2.2} />
      <Figure kind={MBAH} x={250} y={1225} s={6.6} dir={1} pose={{ ...POSE.berdiri, lean: 3, head: 14, aF: [24, 14], aB: [10, 12] }} />
      <Figure kind="sari" x={862} y={1225} s={6.6} dir={-1} pose={{ ...POSE.berdiri, aF: [60, 30] }} />
      <rect x={0} y={1225} width={1080} height={700} fill={INK} />
    </Bingkai>
  );
};

/** TDJ12: Bayu dan Sari di ambang pintu yang menyala (dekat); pagar kiri, jendela menyala kanan. */
export const ReplikaTDJ12: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="TAWA DARI JAUH">
      <Backdrop id="t12" lx={560} ly={800} r={800} floor={1225} bright={0.6} />
      <rect x={0} y={0} width={1080} height={1225} fill="#0a0402" opacity={0.85} />
      <rect x={380} y={400} width={332} height={825} fill="#c98a48" /><rect x={470} y={430} width={200} height={795} fill="#e2a862" opacity={0.6} />
      <Glow id="t12g" x={560} y={850} r={300} o={0.3} />
      <rect x={887} y={475} width={193} height={262} fill="#e0a860" />
      <g fill="#1a0d06">{[0, 1, 2].map((i) => <rect key={i} x={935 + i * 52} y={475} width={10} height={262} />)}</g>
      <PagarBambu x={0} y={1225} w={130} s={2.6} />
      <rect x={350} y={1210} width={420} height={18} fill={INK} />
      <Figure kind="bayu" x={312} y={1225} s={8.2} dir={1} pose={{ ...POSE.berdiri, lean: 6, aF: [50, 30], aB: [10, 10] }} />
      <Figure kind="sari" x={612} y={1225} s={8.2} dir={-1} pose={{ ...POSE.berdiri }} />
      <rect x={0} y={1225} width={1080} height={700} fill={INK} />
    </Bingkai>
  );
};

/** TDJ13: Sari berlutut di dipan meraih ranjang bayi, menggigil. */
export const ReplikaTDJ13: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <Bingkai judul="TAWA DARI JAUH">
      <Backdrop id="t13" lx={330} ly={700} r={1000} floor={1425} />
      <LampShelf id="t13l" x={50} y={630} s={1.2} t={t} />
      <g fill={INK}>
        <rect x={520} y={350} width={455} height={490} />
        <rect x={500} y={825} width={495} height={22} />
      </g>
      <g stroke="#2a160a" strokeWidth={4}><line x1={747} y1={362} x2={747} y2={825} /><line x1={545} y1={600} x2={720} y2={600} /><line x1={775} y1={600} x2={950} y2={600} /></g>
      <g fill={INK}><rect x={0} y={1137} width={450} height={50} /><rect x={420} y={1180} width={24} height={250} /></g>
      <Figure kind="sari" x={290} y={1145} s={8} dir={1} pose={{ ...POSE.timpuh, lean: 4, head: 0, aF: [78, 22], aB: [66, 30] }} />
      <Crib x={450} y={1425} w={400} h={505} bars={7}><Bedong id="t13b" x={200} y={-375} s={3} /></Crib>
      <rect x={0} y={1425} width={1080} height={500} fill={INK} />
    </Bingkai>
  );
};
