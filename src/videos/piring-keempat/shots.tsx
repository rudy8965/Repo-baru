import React from 'react';
import { Backdrop, Cam, Figure, Glow, INK, POSE, Pose, gait, kepalaDi, key, lin } from '../../engine/kit';
import { Angin } from '../../engine/angin';
import { JamDinding, JendelaMalam, PintuKamar } from '../../engine/rumah';
import { Kamboja, Nisan, Tanah } from '../../engine/luar';
import { KilasBalik, TeksKetuk } from '../../engine/truk';
import { Arwah } from '../../engine/arwah';
import { BakulNasi, Tongkat, DindingPapan, FotoLama, GagangTelepon, Gelas, KursiMakan, LampuAyun, LemariTua, MejaMakan, Piring, Sendok, SinarPagi, TeleponPutar, Teko } from '../../engine/makan';
import { Teplok, Bed } from '../../engine/props';
import type { Shot, ShotFn } from '../../engine/Cerita';
import subs from './subs.json';

// Piring Keempat. Storyboard: storyboard.md. Semua adegan dalam ruangan (Angin diam).
// Sumber cahaya hangat terlihat: lampu gantung di atas meja / teplok / sinar pagi dari jendela.

const PUCAT = '#e4e6e2';
const LANTAI = 1320, MX = 240, MW = 640, MH = 250, ATAS = LANTAI - MH, KS = 6.2;
const WX = 196, IX = 395, SX = 700, KX = 925; // Wiryo (ujung kiri), Ibu, Sari, kursi ujung kanan
const SY = 1268; // Sari (anak) duduk: kaki menggantung
const SARI = 'anakPerempuan' as const;
const IBU = 'ibu' as const;

const DUDUK: Pose = { lean: 6, head: 6, aF: [36, 50], aB: [30, 56], lF: [88, 88], lB: [84, 84] };
const MAKAN: Pose = { lean: 10, head: 14, aF: [44, 48], aB: [34, 54], lF: [88, 88], lB: [84, 84] };
const KAKEK_DUDUK: Pose = { lean: 2, head: 2, aF: [30, 46], aB: [24, 52], lF: [88, 88], lB: [84, 84] };
const DIAM: Pose = { lean: 4, head: 6, aF: [34, 44], aB: [28, 50], lF: [88, 88], lB: [84, 84] };

const Fokus: React.FC<{ z: number; at: [number, number]; ox?: number; oy?: number; cy?: number; children: React.ReactNode }> = ({ z, at, ox = 0, oy = 0, cy = 820, children }) => {
  const x = at[0] + ox, y = at[1] + oy;
  return <Cam z={z} cx={x} cy={y} dx={540 - x} dy={cy - y}>{children}</Cam>;
};
const kW = (p: Pose, d: 1 | -1 = 1) => kepalaDi(WX, LANTAI, KS, p, 'wiryo', d);
const kI = (p: Pose, d: 1 | -1 = 1) => kepalaDi(IX, LANTAI, KS, p, IBU, d);
const kS = (p: Pose, d: 1 | -1 = 1) => kepalaDi(SX, SY, KS, p, SARI, d);

type Ruang = {
  t: number; id: string; malam?: boolean; pagi?: number; bulan?: boolean; ayun?: number; nyala?: number;
  piring?: number[]; nasi?: number[]; orang?: boolean; wp?: Pose; ip?: Pose; sp?: Pose; wd?: 1 | -1; idir?: 1 | -1; sdir?: 1 | -1;
  kakek?: number; gelasGetar?: number; kursiX?: number; children?: React.ReactNode; depan?: React.ReactNode; foto?: boolean; sendokW?: boolean;
};
/** Ruang makan: dinding papan, jendela, jam dinding, lampu gantung, meja panjang, 4 kursi, keluarga. */
const RuangMakan: React.FC<Ruang> = ({
  t, id, malam = true, pagi = 0, bulan = false, ayun = 0.6, nyala = 1, piring = [1, 1, 1, 0], nasi = [0.8, 0.8, 0.6, 0],
  orang = true, wp = MAKAN, ip = MAKAN, sp = MAKAN, wd = 1, idir = 1, sdir = 1, kakek = 0, gelasGetar = 0, kursiX = KX, children, depan, foto = false, sendokW = true,
}) => (
  <Angin suasana="diam">
    <Backdrop id={id} lx={560} ly={bulan ? 600 : 760} r={1050} floor={LANTAI} tone={bulan ? 'bulan' : pagi ? 'kelabu' : 'amber'} bright={bulan ? 0.55 : 1} lantaiTerang={malam && !bulan ? 0.8 : 0} />
    <DindingPapan h={LANTAI} o={0.4} />
    <JendelaMalam id={`${id}-j`} x={700} y={380} w={210} h={250} t={t} sinar={bulan ? 0.9 : 0.2} teralis={2} bulan={malam} tengah={false} />
    {pagi > 0 && <SinarPagi id={`${id}-sp`} x={720} y={390} w={180} h={240} panjang={800} o={0.45 * pagi} t={t} />}
    <JamDinding x={170} y={560} s={0.9} t={t} jam={malam ? 7.2 : 6.1} />
    {/* rak dengan bakul & teko di dinding kiri */}
    <g fill={INK}><rect x={330} y={760} width={220} height={12} /><path d="M 350 772 L 350 800 L 380 772 Z M 530 772 L 530 800 L 500 772 Z" /></g>
    <BakulNasi x={390} y={760} s={0.8} /><Teko x={490} y={760} s={0.8} />
    {malam && <LampuAyun id={`${id}-l`} x={560} y={610} t={t} ayun={ayun} nyala={nyala * (bulan ? 0 : 1)} />}
    {/* kursi belakang (punggung terlihat di atas meja) */}
    <KursiMakan x={IX - 30} y={LANTAI} s={KS} dir={1} />
    <KursiMakan x={SX - 30} y={LANTAI} s={KS} dir={1} />
    {orang && <Figure kind={IBU} x={IX} y={LANTAI} s={KS} dir={idir} pose={ip} />}
    {orang && <Figure kind={SARI} x={SX} y={SY} s={KS} dir={sdir} pose={sp} />}
    <MejaMakan x={MX} y={LANTAI} w={MW} h={MH}>
      {piring.map((p, i) => p > 0 && <Piring key={i} x={[318, 452, 660, 812][i]} y={ATAS} s={1} nasi={nasi[i]} lauk={nasi[i] > 0} kilap={nasi[i] === 0 ? 0.7 : 0} />)}
      <Gelas x={372} y={ATAS} s={0.9} t={t} getar={gelasGetar} /><Gelas x={740} y={ATAS} s={0.75} t={t} getar={gelasGetar} /><Gelas x={872} y={ATAS} s={0.85} t={t} getar={gelasGetar * 1.6} />
      <BakulNasi x={560} y={ATAS} s={0.6} />
      {sendokW && orang && <Sendok x={262} y={ATAS - 4} rot={-4} s={0.8} />}
      {children}
    </MejaMakan>
    {/* kursi ujung kiri (Pak Wiryo) & kanan (kosong / kakek) */}
    <KursiMakan x={WX - 40} y={LANTAI} s={KS} dir={1} />
    {orang && <Figure kind="wiryo" x={WX} y={LANTAI} s={KS} dir={wd} pose={wp} />}
    <KursiMakan x={kursiX + 40} y={LANTAI} s={KS} dir={-1} />
    {kakek > 0 && <Arwah id={`${id}-ar`} o={kakek} t={t}><Tongkat x={kursiX + 120} y={LANTAI} s={KS / 6.2} miring={-14} /><Figure kind="kakekWiryo" x={kursiX} y={LANTAI} s={KS} dir={-1} pose={KAKEK_DUDUK} /></Arwah>}
    {foto && <FotoLama id={`${id}-fk`} x={kursiX + 8} y={LANTAI - 26 * KS - 38} w={64} h={48} rot={-10} isi={isiFoto(64, 48)} />}
    {depan}
  </Angin>
);

// ---------------------------------------------------------------- 1–2. pagi: piring keempat kosong
const S00: ShotFn = ({ t, id }) => (
  <Cam z={key(t, [[0, 1.05], [4.6, 1.35]])} cx={700} cy={key(t, [[0, 800], [4.6, 1020]])}>
    <RuangMakan t={t} id={id} malam={false} pagi={1} orang={false} nasi={[0, 0, 0, 0]} piring={[1, 1, 1, 1]}>
      <Figure kind={IBU} x={1010} y={LANTAI} s={KS} dir={-1} pose={{ ...POSE.berdiri, head: 22, aF: [20, 20] }} />
    </RuangMakan>
  </Cam>
);
const S01: ShotFn = ({ t, id }) => (
  <Fokus z={key(t, [[0, 3.6], [3.4, 4.2]])} at={[812, ATAS - 20]}>
    <RuangMakan t={t} id={id} malam={false} pagi={1} orang={false} nasi={[0, 0, 0, 0]} piring={[1, 1, 1, 1]}>
      <Sendok x={770} y={ATAS - 12} rot={-8} s={0.8} />
    </RuangMakan>
  </Fokus>
);

// ---------------------------------------------------------------- 3. malam: ibu tidak menyiapkan piring keempat
const S02: ShotFn = ({ t, id }) => {
  const ix = key(t, [[0, 760], [1.4, 760], [2.6, 560]]);
  const pegang = t > 0.4 && t < 2.6;
  const pose: Pose = t < 1.4 ? { ...POSE.membawa, head: 24 + Math.sin(t * 3) * 4, aF: [60, 30] } : t < 2.6 ? gait(t * 4) : { ...POSE.berdiri, head: 10 };
  return (
    <Cam z={1.25} cx={600} cy={1000}>
      <RuangMakan t={t} id={id} orang={false} piring={[1, 1, 1, 0]} nasi={[0, 0, 0, 0]} ayun={0.3}>
        <Figure kind={IBU} x={ix} y={LANTAI} s={KS} dir={t < 1.4 ? 1 : -1} pose={pose} hold={pegang ? <g transform="translate(-1 3) rotate(90) scale(0.12)"><Piring x={0} y={0} nasi={0} lauk={false} /></g> : null} />
      </RuangMakan>
    </Cam>
  );
};

// ---------------------------------------------------------------- 4–8. makan malam, Sari bertanya, menatap kursi
const SENDOK_TARUH = (t: number) => ({ ...MAKAN, aF: [key(t, [[2.2, 44], [2.9, 30]]), key(t, [[2.2, 48], [2.9, 50]])] as [number, number] });
const S03: ShotFn = ({ t, id }) => (
  <Cam z={key(t, [[0, 1], [3.6, 1.1]])} cx={560} cy={1000}>
    <RuangMakan t={t} id={id} wp={{ ...MAKAN, aF: [44 + Math.sin(t * 3) * 8, 48] }} ip={{ ...MAKAN, aF: [44 + Math.sin(t * 3 + 2) * 8, 48] }} sp={SENDOK_TARUH(t)} />
  </Cam>
);
const SARI_TANYA: Pose = { ...DIAM, head: -4 };
const S04: ShotFn = ({ t, id }) => <Fokus z={3.2} at={kS(SARI_TANYA, -1)} ox={-60} oy={40}><RuangMakan t={t} id={id} sp={SARI_TANYA} sdir={-1} ip={{ ...DIAM, head: 2 }} /></Fokus>;
const IBU_JAWAB: Pose = { ...DIAM, head: 14, lean: 8 };
const S05: ShotFn = ({ t, id }) => <Fokus z={2.9} at={kI(IBU_JAWAB)} ox={40} oy={40}><RuangMakan t={t} id={id} ip={{ ...IBU_JAWAB, head: 14 + Math.sin(t * 2) * 3 }} sp={SARI_TANYA} sdir={-1} /></Fokus>;
const S06: ShotFn = ({ t, id }) => <Fokus z={3.8} at={kS(DIAM)} ox={10} oy={10}><RuangMakan t={t} id={id} sp={{ ...DIAM, head: 14 }} /></Fokus>;
const SARI_MENATAP: Pose = { ...DIAM, head: -2 };
const S07: ShotFn = ({ t, id }) => {
  const x = key(t, [[0.4, kS(SARI_MENATAP)[0]], [2.8, KX]]);
  return <Fokus z={key(t, [[0, 3.4], [2.8, 2.4]])} at={[x, key(t, [[0.4, kS(SARI_MENATAP)[1]], [2.8, 1000]])]}><RuangMakan t={t} id={id} sp={SARI_MENATAP} /></Fokus>;
};
const S08: ShotFn = ({ t, id }) => (
  <Fokus z={key(t, [[0, 1.9], [2.7, 2.2]])} at={[KX - 60, 960]}>
    <RuangMakan t={t} id={id} sp={SARI_MENATAP} kakek={lin(t, 0.3, 1.6, 0, 0.5)} ayun={0.4} />
  </Fokus>
);

// ---------------------------------------------------------------- 9–14. Pak Wiryo menoleh, kursi kosong, ketukan
const S09: ShotFn = ({ t, id }) => {
  const p: Pose = { ...DIAM, head: key(t, [[0, 12], [0.6, -6]]) };
  return <Fokus z={3} at={kW(p)} ox={60} oy={40}><RuangMakan t={t} id={id} wp={p} /></Fokus>;
};
const S10: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 2.6], [1.4, 2.4]])} at={[KX - 20, 1000]}><RuangMakan t={t} id={id} wp={DIAM} ayun={2.4} /></Fokus>;
const S11: ShotFn = ({ t, id }) => (
  <Fokus z={key(t, [[0, 3.2], [4.4, 3.8]])} at={[770, ATAS - 40]}>
    <RuangMakan t={t} id={id} wp={DIAM} ip={DIAM} sp={DIAM} ayun={1.2} nyala={t > 2.6 && t < 2.9 ? 0.3 : 1} />
  </Fokus>
);
const TOK = [0.38, 0.84, 1.3];
const ketuk = (t: number) => TOK.some((m) => t > m && t < m + 0.18);
const S12: ShotFn = ({ t, id }) => (
  <g>
    <Fokus z={2.6} at={[800, ATAS - 60]} oy={ketuk(t) ? 3 : 0}>
      <RuangMakan t={t} id={id} wp={DIAM} ip={DIAM} sp={DIAM} gelasGetar={ketuk(t) ? 1 : 0.15} ayun={1.4} nyala={ketuk(t) ? 0.7 : 1} />
    </Fokus>
    <TeksKetuk t={t} muncul={TOK} y={560} />
  </g>
);
const S13: ShotFn = ({ t, id }) => {
  // sendok lepas dari tangan, jatuh ke lantai, memantul
  const f = lin(t, 0.35, 0.95, 0, 1);
  const sy = t < 0.95 ? ATAS - 10 + f * f * (LANTAI - ATAS + 10) : LANTAI - 6 - Math.abs(Math.sin((t - 0.95) * 14)) * 30 * Math.exp(-(t - 0.95) * 5);
  const rot = t < 0.35 ? -4 : t < 0.95 ? -4 + f * 220 : 190 + Math.sin((t - 0.95) * 14) * 10 * Math.exp(-(t - 0.95) * 4);
  return (
    <Fokus z={2.2} at={[330, 1150]}>
      <RuangMakan t={t} id={id} wp={{ ...DIAM, aF: [34, key(t, [[0, 44], [0.4, 20]])], head: -4 }} sendokW={false}
        depan={<Sendok x={262 + (t > 0.35 ? f * 40 : 0)} y={sy} rot={rot} s={1.1} col="#7a6650" />} />
    </Fokus>
  );
};
const WIRYO_PUCAT: Pose = { ...DIAM, head: 2, lean: -2 };
const S14: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 3], [1.8, 3.4]])} at={kW(WIRYO_PUCAT)} ox={40} oy={60}><RuangMakan t={t} id={id} wp={WIRYO_PUCAT} ayun={0.8} nyala={0.85} /></Fokus>;

// ---------------------------------------------------------------- 16. kilas balik: ayah mengetuk meja tiga kali
const S15: ShotFn = ({ t, id }) => {
  const tk = [0.8, 1.3, 1.8].some((m) => t > m && t < m + 0.2);
  return (
    <KilasBalik id={id}>
      <Fokus z={1.7} at={[760, 980]}>
        <RuangMakan t={t} id={id} orang={false} piring={[1, 1, 1, 1]} nasi={[0.8, 0.8, 0.8, 0.8]} ayun={0.2}>
          <Tongkat x={KX + 120} y={LANTAI} s={1} miring={-14} />
          <Figure kind="kakekWiryo" x={KX} y={LANTAI} s={KS} dir={-1} pose={{ ...KAKEK_DUDUK, aF: [36, tk ? 54 : 70], head: 10 }} />
        </RuangMakan>
      </Fokus>
    </KilasBalik>
  );
};

// ---------------------------------------------------------------- 17–22. lemari tua, foto lama
const Kamar: React.FC<{ t: number; id: string; buka: number; wx: number; wp: Pose; hold?: React.ReactNode; wdir?: 1 | -1; children?: React.ReactNode }> = ({ t, id, buka, wx, wp, hold, wdir = 1, children }) => (
  <Angin suasana="diam">
    <Backdrop id={id} lx={wx + 120} ly={820} r={900} floor={LANTAI} tone="night" lantaiTerang={0.6} />
    <DindingPapan h={LANTAI} o={0.45} />
    <LemariTua x={560} y={LANTAI} s={1.35} buka={buka} dalam={<g><rect x={190} y={-330 - 40} width={70} height={40} fill="#2a1a10" /><rect x={196} y={-372} width={56} height={4} fill="#b8925e" /></g>} />
    <Figure kind="wiryo" x={wx} y={LANTAI} s={KS} dir={wdir} pose={wp} hold={hold} />
    <Teplok id={`${id}-tp`} x={wx + 70} y={LANTAI - 470} s={1} t={t} />
    {children}
  </Angin>
);
const S16: ShotFn = ({ t, id }) => {
  const wx = key(t, [[0, 120], [1.8, 420]]);
  const p = t < 1.8 ? gait(t * 4.5) : { ...POSE.meraih, aF: [key(t, [[1.8, 20], [2.6, 80]]), 10] as [number, number] };
  return (
    <Cam z={1.1} cx={560} cy={1000}>
      <Kamar t={t} id={id} buka={key(t, [[2.4, 0], [3.2, 1]])} wx={wx} wp={p} />
    </Cam>
  );
};
const isiFoto = (w: number, h: number, kecil = 0) => {
  const s = h / 105, lt = h * 0.94, top = lt - 27 * s;
  return (
    <g>
      <rect width={w} height={h} fill="#b8935e" />
      <rect x={0} y={lt} width={w} height={h - lt} fill="#4a3220" />
      <g fill="#2a1a10">
        <Figure kind={{ badan: 'perempuan', rambut: 'sanggul', bawah: 'kain', atasan: 'kebaya' }} x={w * 0.2} y={lt} s={s} dir={1} pose={DIAM} col="#2a1a10" />
        <Figure kind={{ badan: 'laki', rambut: 'pendek', bawah: 'celana', atasan: 'kemeja', tinggi: 0.85 }} x={w * 0.42} y={lt} s={s} dir={1} pose={DIAM} col="#2a1a10" />
        <Figure kind={SARI} x={w * 0.62} y={lt - 12 * s} s={s} dir={1} pose={DIAM} col="#2a1a10" wajah={PUCAT} senyum={kecil} />
        <Figure kind="kakekWiryo" x={w * 0.84} y={lt} s={s} dir={-1} pose={KAKEK_DUDUK} col="#2a1a10" />
        <rect x={w * 0.1} y={top} width={w * 0.8} height={5 * s} fill="#2a1a10" />
        <rect x={w * 0.14} y={top} width={3 * s} height={lt - top} fill="#2a1a10" /><rect x={w * 0.84} y={top} width={3 * s} height={lt - top} fill="#2a1a10" />
        {[0.2, 0.4, 0.6, 0.78].map((f) => <ellipse key={f} cx={w * f} cy={top - 1.5 * s} rx={5 * s} ry={1.6 * s} fill="#e8dcc0" />)}
      </g>
    </g>
  );
};
const S17: ShotFn = ({ t, id }) => {
  const k = key(t, [[0.6, 0], [2.4, 1]]);
  return (
    <Fokus z={key(t, [[0, 1.6], [6, 2.1]])} at={[600, 860]}>
      <Kamar t={t} id={id} buka={1} wx={420} wp={{ ...POSE.membawa, head: 26, aF: [key(t, [[0.6, 80], [2.4, 50]]), key(t, [[0.6, 10], [2.4, 60]])] as [number, number] }}>
        <FotoLama id={`${id}-fh`} x={830 - 300 * k} y={808 + 60 * k} w={70} h={52} rot={-6 + 10 * k} isi={isiFoto(70, 52)} />
      </Kamar>
    </Fokus>
  );
};
const FotoBesar: React.FC<{ t: number; id: string; z: number; at: [number, number]; getar?: number; kecil?: number }> = ({ t, id, z, at, getar = 0.2, kecil = 0 }) => (
  <g>
    <Backdrop id={id} lx={300} ly={600} r={1000} floor={1900} tone="night" />
    <Glow id={`${id}-tg`} x={160} y={560} r={500} o={0.3} />
    <Fokus z={z} at={at} cy={760}>
      <FotoLama id={`${id}-f`} x={540} y={760} w={880} h={640} t={t} getar={getar} isi={isiFoto(880, 640, kecil)} />
    </Fokus>
    {/* jempol yang memegang bingkai */}
    <ellipse cx={92} cy={1000} rx={44} ry={70} fill={INK} /><ellipse cx={990} cy={1000} rx={44} ry={70} fill={INK} />
  </g>
);
const S18: ShotFn = ({ t, id }) => <FotoBesar t={t} id={id} z={key(t, [[0, 0.95], [1.2, 1.05]])} at={[540, 760]} />;
const S19: ShotFn = ({ t, id }) => <FotoBesar t={t} id={id} z={key(t, [[0, 1.1], [4.6, 1.9]])} at={[key(t, [[0, 260], [3, 640]]), key(t, [[0, 720], [3, 720]])]} />;
const S20: ShotFn = ({ t, id }) => <FotoBesar t={t} id={id} z={key(t, [[0, 2.6], [2.6, 3.6]])} at={[100 + 880 * 0.62 + 6, 760 - 320 + 640 * 0.35]} getar={0.4} kecil={0.4} />;
const S21: ShotFn = ({ t, id }) => {
  const p: Pose = { ...POSE.membawa, head: 26, aF: [50, 60] };
  return (
    <Fokus z={3} at={kepalaDi(420, LANTAI, KS, p, 'wiryo')} ox={50} oy={80}>
      <Kamar t={t} id={id} buka={1} wx={420} wp={p}>
        <FotoLama id={`${id}-fh`} x={530} y={870} w={70} h={52} rot={4} t={t} getar={0.6} isi={isiFoto(70, 52)} />
      </Kamar>
    </Fokus>
  );
};

// ---------------------------------------------------------------- 23–27. telepon
const RuangTelepon: React.FC<{ t: number; id: string; p: Pose; putar?: number; angkat?: number }> = ({ t, id, p, putar = 0, angkat = 1 }) => {
  const telinga = kepalaDi(560, LANTAI, KS, p, 'wiryo');
  return (
    <Angin suasana="diam">
      <Backdrop id={id} lx={820} ly={700} r={950} floor={LANTAI} tone="night" lantaiTerang={0.5} />
      <DindingPapan h={LANTAI} o={0.45} />
      <JamDinding x={250} y={560} s={0.9} t={t} jam={10.6} />
      <Teplok id={`${id}-tp`} x={860} y={820} s={1.1} t={t} />
      <g fill={INK}><rect x={760} y={820} width={200} height={12} /></g>
      <TeleponPutar x={760} y={1010} s={1.2} putar={putar} angkat={angkat} tangan={[telinga[0] + 26, telinga[1] + 10]} />
      <Figure kind="wiryo" x={560} y={LANTAI} s={KS} dir={1} pose={p} hold={angkat > 0.5 ? <g transform="translate(0 4) rotate(20)"><GagangTelepon s={1.4} /></g> : null} />
    </Angin>
  );
};
const TELP: Pose = { lean: 4, head: 8, aF: [118, 116], aB: [20, 50], lF: [3, 2], lB: [-3, 2] };
const S22: ShotFn = ({ t, id }) => <Cam z={key(t, [[0, 1.15], [2.6, 1.3]])} cx={640} cy={900}><RuangTelepon t={t} id={id} p={t < 1.2 ? { ...POSE.meraih, aF: [60, 30], head: 20 } : TELP} angkat={t < 1.2 ? 0 : 1} putar={t < 1.2 ? Math.abs(Math.sin(t * 4)) : 0} /></Cam>;
const S23: ShotFn = ({ t, id }) => {
  const p: Pose = { lean: 4, head: 16 + Math.sin(t * 30) * 0.6, aF: [100, 128], aB: [30, 60], lF: [88, 88], lB: [84, 84] };
  return (
    <Angin suasana="diam">
      <Backdrop id={id} lx={300} ly={760} r={850} floor={LANTAI} tone="night" bright={0.75} lantaiTerang={0.4} />
      <DindingPapan h={LANTAI} o={0.45} lebar={90} />
      <Teplok id={`${id}-tp`} x={260} y={900} s={1.1} t={t} />
      <g fill={INK}><rect x={170} y={900} width={180} height={12} /></g>
      <Fokus z={key(t, [[0, 1.9], [2.6, 2.2]])} at={kepalaDi(560, LANTAI, KS, p, 'nenek')} ox={-60} oy={120}>
        <KursiMakan x={520} y={LANTAI} s={KS} dir={1} />
        <Figure kind="nenek" x={560} y={LANTAI} s={KS} dir={1} pose={p} hold={<g transform="translate(0 4) rotate(20)"><GagangTelepon s={1.4} /></g>} />
      </Fokus>
    </Angin>
  );
};
const Halaman: React.FC<{ t: number; id: string; children: React.ReactNode }> = ({ t, id, children }) => (
  <KilasBalik id={id}>
    <Angin suasana="tenang">
      <Backdrop id={id} lx={600} ly={700} r={1100} floor={1300} tone="dusk" />
      <g fill={INK}><path d="M 600 760 L 900 580 L 1200 760 Z" /><rect x={640} y={760} width={500} height={540} /><rect x={760} y={940} width={120} height={360} fill="#d9a560" /></g>
      <Kamboja x={200} y={1300} s={1.3} t={t} />
      <Tanah y={1300} />
      {children}
    </Angin>
  </KilasBalik>
);
const S24: ShotFn = ({ t, id }) => (
  <Halaman t={t} id={id}>
    <Figure kind={SARI} x={key(t, [[0, 300], [1.6, 520]])} y={1300 - Math.abs(Math.sin(t * 7)) * 18} s={5.6} dir={1} pose={gait(t * 6)} />
  </Halaman>
);
const S25: ShotFn = ({ t, id }) => (
  <KilasBalik id={id}>
    <Angin suasana="tenang">
      <Backdrop id={id} lx={540} ly={700} r={1000} floor={1300} tone="dusk" bright={0.8} />
      <Cam z={key(t, [[0, 1], [2.5, 1.2]])} cx={520} cy={1200}>
        <Kamboja x={760} y={1300} s={1.7} t={t} />
        <Tanah y={1300} />
        <Nisan x={520} y={1302} s={0.75} jenis={0} />
        {Array.from({ length: 5 }, (_, i) => { const f = ((t * 0.3 + i / 5) % 1); return <ellipse key={i} cx={620 + i * 40 - f * 120} cy={800 + f * 500} rx={8} ry={4} fill="#efe3c8" opacity={0.8 * (1 - f)} transform={`rotate(${f * 200} ${620 + i * 40 - f * 120} ${800 + f * 500})`} />; })}
      </Cam>
    </Angin>
  </KilasBalik>
);
const S26: ShotFn = ({ t, id }) => <Cam z={key(t, [[0, 1.6], [1.4, 1.75]])} cx={560} cy={820}><RuangTelepon t={t} id={id} p={{ ...TELP, aF: [key(t, [[0, 118], [0.9, 30]]), key(t, [[0, 116], [0.9, 40]])] as [number, number], head: 18 }} /></Cam>;
const S27: ShotFn = ({ t, id }) => (
  <Angin suasana="diam">
    <Backdrop id={id} lx={560} ly={900} r={900} floor={LANTAI} tone="night" bright={0.7} />
    <DindingPapan h={LANTAI} o={0.45} />
    <Cam z={key(t, [[0, 1], [3.4, 1.3]])} cx={600} cy={1050}>
      <rect x={300} y={480} width={520} height={840} fill="#0c0604" />
      <JendelaMalam id={`${id}-j`} x={600} y={560} w={160} h={200} t={t} sinar={0.6} teralis={2} tengah={false} />
      <Glow id={`${id}-bg`} x={600} y={1100} r={360} o={0.35} c="#b9cbe2" />
      <Bed x={340} y={LANTAI} w={440} />
      <Figure kind={SARI} x={560} y={LANTAI - 196} s={KS} dir={-1} rot={-90} pose={POSE.berdiri} />
      <PintuKamar x={150} y={LANTAI} w={170} h={840} />
      <rect x={0} y={480} width={300} height={840} fill={INK} /><rect x={820} y={480} width={260} height={840} fill={INK} />
    </Cam>
  </Angin>
);

// ---------------------------------------------------------------- 29. tengah malam: kursi bergeser sendiri
const S28: ShotFn = ({ t, id }) => {
  const kx = key(t, [[2.4, KX], [3.6, KX - 34], [4.2, KX - 34], [4.8, KX - 46]]);
  return (
    <Cam z={key(t, [[0, 1.2], [5.6, 1.45]])} cx={760} cy={1050}>
      <RuangMakan t={t} id={id} bulan orang={false} piring={[0, 0, 0, 0]} kursiX={kx} />
      <Arwah id={`${id}-ar`} o={lin(t, 3.6, 5, 0, 0.35)} t={t}><Figure kind="kakekWiryo" x={kx} y={LANTAI} s={KS} dir={-1} pose={KAKEK_DUDUK} /></Arwah>
    </Cam>
  );
};

// ---------------------------------------------------------------- 30–33. pagi: empat piring, foto, tulisan
const S29: ShotFn = ({ t, id }) => (
  <Cam z={key(t, [[0, 1], [4, 1.12]])} cx={560} cy={1000}>
    <RuangMakan t={t} id={id} malam={false} pagi={1} orang={false} piring={[1, 1, 1, 1]} nasi={[0, 0, 0, 0]}>
      <Figure kind={IBU} x={990} y={LANTAI} s={KS} dir={-1} pose={{ ...POSE.kaget, aF: [120, 110], aB: [30, 40] }} />
    </RuangMakan>
  </Cam>
);
const S30: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 2.4], [4, 3.2]])} at={[KX + 20, LANTAI - 25 * KS - 40]}><RuangMakan t={t} id={id} malam={false} pagi={1} orang={false} piring={[1, 1, 1, 1]} nasi={[0, 0, 0, 0]} foto /></Fokus>;
const S31: ShotFn = ({ t, id }) => (
  <g>
    <Backdrop id={id} lx={700} ly={500} r={1100} floor={1900} tone="kelabu" />
    <SinarPagi id={`${id}-sp`} x={700} y={0} w={300} h={100} panjang={1400} o={0.4} t={t} />
    <FotoLama id={`${id}-f`} x={540} y={820} w={760} h={560} balik={key(t, [[0.4, 0], [1.6, 1]])} isi={isiFoto(760, 560)} tulisan={['Akhirnya kita bisa', 'makan bersama lagi.']} />
  </g>
);
const S32: ShotFn = ({ t, id }) => (
  <g>
    <Backdrop id={id} lx={700} ly={500} r={1100} floor={1900} tone="kelabu" />
    <Fokus z={key(t, [[0, 1.5], [2.4, 1.7]])} at={[540, 820]}>
      <FotoLama id={`${id}-f`} x={540} y={820} w={760} h={560} balik={1} tulisan={['Akhirnya kita bisa', 'makan bersama lagi.']} />
    </Fokus>
    <rect width={1080} height={1920} fill="#000" opacity={lin(t, 1.4, 2.4, 0, 1)} />
  </g>
);

// ---------------------------------------------------------------- jadwal: satu adegan per subtitle
const DAFTAR: ShotFn[] = [S00, S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S24, S26, S27, S28, S29, S30, S31, S32];
// adegan 26 (nenek: "...meninggal ketika masih kecil") memakai nisan kecil
DAFTAR[25] = S25;
const SB = subs as [number, number, string][];
export const DURASI = 120.68;
export const BATAS = [0, ...SB.slice(1).map((s, i) => Math.round(((SB[i][1] + s[0]) / 2) * 100) / 100), DURASI];
export const SHOTS: Shot[] = DAFTAR.map((S, i) => [BATAS[i], BATAS[i + 1], S]);
