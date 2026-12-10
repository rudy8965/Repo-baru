import React from 'react';
import { Backdrop, Cam, Figure, Glow, INK, POSE, Pose, gait, kepalaDi, key, lin, mixPose, poseAt } from '../../engine/kit';
import { Angin } from '../../engine/angin';
import { LabelWaktu } from '../../engine/rumah';
import { BarisPohon } from '../../engine/luar';
import { Hujan, JalanHutan, KabinPotong, KacaDepan, KilasBalik, PedalRem, SetirDekat, Spion, TeksKetuk, Truk, TrukBelakang, kilat, Kilat, Percikan } from '../../engine/truk';
import type { Shot, ShotFn } from '../../engine/Cerita';
import subs from './subs.json';

// Penumpang Hujan. Storyboard: storyboard.md. Luar = hujan + angin mencekam, dalam kabin = diam.
// Daftar periksa tiap shot: satu cahaya hangat terlihat (lampu truk / bohlam kabin / lampu dasbor), satu objek utama,
// dunia berlapis (langit-pohon jauh, tengah, pohon depan), framing berbeda dari shot sebelumnya.

const PUCAT = '#e4e6e2';
const BAGAS = 'anakLaki' as const;

/** kamera memusatkan titik (x,y) ke layar (540, cy) dengan zoom z */
const Fokus: React.FC<{ z: number; x?: number; y?: number; at?: [number, number]; ox?: number; oy?: number; cy?: number; children: React.ReactNode }> = ({ z, x: x0, y: y0, at, ox = 0, oy = 0, cy = 860, children }) => {
  const x = (at ? at[0] : x0 ?? 540) + ox, y = (at ? at[1] : y0 ?? 860) + oy;
  return <Cam z={z} cx={x} cy={y} dx={540 - x} dy={cy - y}>{children}</Cam>;
};
const Luar: React.FC<{ s?: 'mencekam' | 'kencang' | 'sedang'; children: React.ReactNode }> = ({ s = 'mencekam', children }) => <Angin suasana={s}>{children}</Angin>;

// ---------------------------------------------------------------- pose duduk di kabin
const DUDUK_SETIR: Pose = { lean: 8, head: 2, aF: [72, 40], aB: [66, 44], lF: [86, 84], lB: [80, 80] };
const DUDUK_DIAM: Pose = { lean: 4, head: 4, aF: [14, 70], aB: [10, 74], lF: [88, 86], lB: [84, 82] };
const DUDUK_TUNDUK: Pose = { ...DUDUK_DIAM, lean: 10, head: 36 };
const JX = 640, JY = 1330, BX = 400, BY = 1252, KS = 7.4;
/** posisi kepala (perkiraan) untuk close-up */
const fJ = (p: Pose, d: 1 | -1 = 1) => kepalaDi(JX, JY, KS, p, 'jatmiko', d);
const fB = (p: Pose, d: 1 | -1 = 1, bx = BX) => kepalaDi(bx, BY, KS, p, BAGAS, d);

type KabinProps = { t: number; id: string; jp?: Pose; jdir?: 1 | -1; bp?: Pose; bdir?: 1 | -1; pucat?: number; senyum?: number; lampu?: number; bx?: number; maju?: number; belakang?: React.ReactNode; jada?: boolean; jWajah?: boolean; dasbor?: number; luar?: React.ReactNode };
const Kabin: React.FC<KabinProps> = ({ t, id, jp = DUDUK_SETIR, jdir = 1, bp = DUDUK_TUNDUK, bdir = 1, pucat = 0, senyum = 0, lampu = 1, bx = BX, maju = 1, belakang, jada = true, jWajah = false, dasbor = 1, luar }) => (
  <Angin suasana="diam">
    <KabinPotong id={id} t={t} lampu={lampu} maju={maju} belakang={belakang} dasbor={dasbor} luar={luar}>
      <Figure kind={BAGAS} x={bx} y={BY} s={KS} dir={bdir} pose={bp} wajah={pucat > 0 ? PUCAT : undefined} senyum={senyum} opacity={1} />
      {pucat > 0 && pucat < 1 && <Figure kind={BAGAS} x={bx} y={BY} s={KS} dir={bdir} pose={bp} opacity={1 - pucat} />}
      {jada && <Figure kind="jatmiko" x={JX} y={JY} s={KS} dir={jdir} pose={jp} wajah={jWajah ? PUCAT : undefined} />}
    </KabinPotong>
  </Angin>
);

// ---------------------------------------------------------------- 1–3. hujan, jalan sepi, truk di tanjakan
const S00: ShotFn = ({ t, id }) => (
  <Luar>
    <Cam z={key(t, [[0, 1.12], [2.4, 1]])} cx={540} cy={key(t, [[0, 600], [2.4, 900]])}>
      <JalanHutan id={id} t={t} kilatV={kilat(t, [0.5])} beringin={{ x: 820, s: 1.1 }}>
        <Truk id={`${id}-tr`} x={200} y={1262} s={0.48} t={t} lampu={1} maju={t * 300} asap={0.3} />
      </JalanHutan>
    </Cam>
    <Kilat v={kilat(t, [0.5]) * 0.4} />
  </Luar>
);
const S01: ShotFn = ({ t, id }) => (
  <Luar>
    <JalanHutan id={id} t={t} pan={t * 40} tanah={1180} terang={0.6}>
      <Glow id={`${id}-lj`} x={980} y={1120} r={260} o={0.3} c="#f0b060" />
      <g fill={INK}><rect x={970} y={900} width={10} height={280} /><path d="M 950 900 L 1000 900 L 990 870 L 960 870 Z" /></g>
      <circle cx={975} cy={912} r={9} fill="#ffe0a0" />
    </JalanHutan>
    <LabelWaktu teks="PUKUL 23.00" o={lin(t, 0.3, 1, 0, 0.9)} />
  </Luar>
);
const S02: ShotFn = ({ t, id }) => (
  <Luar>
    <JalanHutan id={id} t={t} pan={t * 30} tanah={1300}>
      <g transform="rotate(-7 540 1300)">
        <path d="M -200 1300 L 1400 1300 L 1400 1500 L -200 1500 Z" fill="#1a0d07" />
        <Truk id={`${id}-tr`} x={lin(t, 0, 3.2, 220, 470)} y={1300} s={0.78} t={t} maju={t * 160} goyang={0.8} asap={0.9} kabin={0.4} />
      </g>
    </JalanHutan>
  </Luar>
);
const S03: ShotFn = ({ t, id }) => {
  const batuk = (t % 1.1) < 0.25 ? 1 : 0;
  return (
    <Luar>
      <Fokus z={1.35} x={470} y={1050}>
        <JalanHutan id={id} t={t} pan={t * 60} tanah={1330} depan={false}>
          <Truk id={`${id}-tr`} x={330} y={1330} s={1.25} t={t} maju={t * 120} goyang={0.6 + batuk * 3} asap={0.6 + batuk * 1.4} kabin={0.5}
            penumpang={<Figure kind="jatmiko" x={205} y={-146} s={1.7} pose={{ ...DUDUK_SETIR, lean: 4 }} />} />
        </JalanHutan>
      </Fokus>
    </Luar>
  );
};

// ---------------------------------------------------------------- 4–6. sopir dua puluh tahun, tikungan, ada yang berbeda
const S04: ShotFn = ({ t, id }) => <KacaDepan id={id} t={t} maju={1} />;
const S05: ShotFn = ({ t, id }) => (
  <Luar>
    <JalanHutan id={id} t={t} pan={t * 120} tanah={1240}>
      <Truk id={`${id}-tr`} x={lin(t, 0, 5, 140, 620)} y={1240} s={0.5} t={t} maju={t * 260} asap={0.4} kabin={0.4} />
    </JalanHutan>
  </Luar>
);
const S06: ShotFn = ({ t, id }) => {
  const kedip = t > 1.4 && t < 1.75 ? 0.1 : 1;
  return (
    <Fokus z={2.6} at={fJ(DUDUK_SETIR)} ox={40} oy={60}>
      <Kabin t={t} id={id} lampu={0.35 * kedip} dasbor={kedip} jp={{ ...DUDUK_SETIR, head: key(t, [[0, 2], [2, -6]]) }} />
    </Fokus>
  );
};

// ---------------------------------------------------------------- 7–9. anak di pinggir jalan
const S07: ShotFn = ({ t, id }) => {
  const k = key(t, [[0, 0.5], [3, 0.8]]);
  return <KacaDepan id={id} t={t} maju={0.6} jauh={<Figure kind={BAGAS} x={660} y={1040 + 90 * k} s={2.6 * k} dir={-1} pose={{ ...POSE.berdiri, aF: [150 + Math.sin(t * 6) * 15, 10] }} />} />;
};
const AnakHujan: React.FC<{ t: number; id: string; pose: Pose; z?: number; fx?: number; fy?: number; pucat?: number }> = ({ t, id, pose, z = 1, fx = 600, fy = 1000 }) => (
  <Luar>
    <Fokus z={z} x={fx} y={fy}>
      <JalanHutan id={id} t={t} tanah={1350} depan={false} terang={0.8}>
        {/* sorot lampu truk dari kiri */}
        <defs><linearGradient id={`${id}-bm`} x1="0" y1="0" x2="1080" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#ffe2a8" stopOpacity={0.7} /><stop offset="1" stopColor="#f3b965" stopOpacity={0.05} /></linearGradient></defs>
        <path d="M -60 1120 L 1200 900 L 1200 1500 L -60 1260 Z" fill={`url(#${id}-bm)`} />
        <Glow id={`${id}-hl`} x={-20} y={1190} r={260} o={0.7} c="#fff0c8" />
        <Figure kind={BAGAS} x={640} y={1350} s={9.5} dir={-1} pose={pose} />
        {/* air menetes dari baju */}
        {Array.from({ length: 5 }, (_, i) => { const f = (t * 1.6 + i / 5) % 1; return <circle key={i} cx={610 + i * 14} cy={1130 + f * 210} r={3} fill="#f0dcb4" opacity={(1 - f) * 0.7} />; })}
        <Percikan t={t} y={1352} x0={540} x1={760} n={14} o={0.6} />
      </JalanHutan>
    </Fokus>
  </Luar>
);
const S08: ShotFn = ({ t, id }) => <AnakHujan t={t} id={id} z={key(t, [[0, 1.05], [1.5, 1.2]])} pose={{ ...POSE.berdiri, head: 14, aF: [4, 6], aB: [-2, 6] }} />;
const S09: ShotFn = ({ t, id }) => <AnakHujan t={t} id={id} z={1.5} fx={620} fy={1080} pose={{ ...POSE.berdiri, head: 0, aF: [150 + Math.sin(t * 7) * 18, 14 + Math.sin(t * 7) * 10], aB: [-2, 6] }} />;

// ---------------------------------------------------------------- 10. menginjak rem
const S10: ShotFn = ({ t }) => {
  const tk = key(t, [[0, 0], [0.4, 1]]);
  const g = t > 0.4 && t < 0.8 ? Math.sin(t * 70) * 8 : 0;
  return (
    <g transform={`translate(0 ${g})`}>
      <Backdrop id="s10b" lx={760} ly={820} r={1000} floor={1460} tone="amber" bright={0.85} />
      <Glow id="s10g" x={900} y={700} r={300} o={0.25} c="#f0b060" />
      <PedalRem tekan={tk} />
    </g>
  );
};

// ---------------------------------------------------------------- 11–16. bicara lewat jendela, anak naik
const TRX = 180, TRY = 1400, TRS = 2.1;
const DiJendela: React.FC<{ t: number; id: string; z?: number; fx?: number; fy?: number; jp?: Pose; ap?: Pose; adir?: 1 | -1; ax?: number; pintu?: number; aOp?: number; jadaAnak?: boolean }> = ({ t, id, z = 1, fx = 540, fy = 1000, jp, ap = POSE.berdiri, adir = -1, ax = 1000, pintu = 0, aOp = 1, jadaAnak = true }) => (
  <Luar>
    <Fokus z={z} x={fx} y={fy}>
      <JalanHutan id={id} t={t} tanah={TRY} depan={false}>
        <Truk id={`${id}-tr`} x={TRX} y={TRY} s={TRS} t={t} goyang={0.25} asap={0.4} kabin={0.8} pintu={pintu}
          penumpang={<Figure kind="jatmiko" x={222} y={-146} s={1.7} pose={jp ?? { ...DUDUK_DIAM, lean: 20, head: 22 }} />} />
        {jadaAnak && <Figure kind={BAGAS} x={ax} y={TRY} s={7.2} dir={adir} pose={ap} opacity={aOp} />}
      </JalanHutan>
    </Fokus>
  </Luar>
);
const S11: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={key(t, [[0, 1], [2.8, 1.1]])} fx={700} fy={1000} />;
const S12: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={2.1} fx={980} fy={1120} ap={{ ...POSE.berdiri, head: 18 }} />;
const S13: ShotFn = ({ t, id }) => {
  const a = key(t, [[0, 6], [0.6, 96]]);
  return <DiJendela t={t} id={id} z={1.4} fx={key(t, [[0.6, 960], [1.8, 260]])} fy={1050} ap={{ ...POSE.menunjuk, head: 6, aF: [a, 0] }} />;
};
const S14: ShotFn = ({ t, id }) => (
  <Fokus z={3.2} at={fJ(DUDUK_SETIR)} oy={40}>
    <Kabin t={t} id={id} lampu={0.7} jp={{ ...DUDUK_SETIR, lean: 12, head: key(t, [[0, 0], [0.8, 14]]) }} />
  </Fokus>
);
const S15: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={2.4} fx={TRX + 232 * TRS} fy={TRY - 260 * TRS} jp={{ ...DUDUK_DIAM, lean: 20, head: 14 + Math.sin(t * 4) * 6 }} />;
const S16: ShotFn = ({ t, id }) => {
  const ax = key(t, [[0.4, 1000], [2.2, 640]]);
  return <DiJendela t={t} id={id} z={1.15} fx={640} fy={1060} pintu={key(t, [[0, 0], [0.6, 1]])} adir={-1} ax={ax} ap={t > 0.4 && t < 2.2 ? gait(t * 5) : POSE.berdiri} aOp={lin(t, 2.2, 2.8, 1, 0)} />;
};

// ---------------------------------------------------------------- 17–23. perjalanan, nama
const Penumpang2: React.FC<{ bp?: Pose }> = ({ bp = DUDUK_TUNDUK }) => (
  <>
    <Figure kind={BAGAS} x={176} y={-150} s={1.7} pose={bp} />
    <Figure kind="jatmiko" x={246} y={-146} s={1.7} pose={DUDUK_SETIR} />
  </>
);
const S17: ShotFn = ({ t, id }) => (
  <Luar>
    <JalanHutan id={id} t={t} pan={t * 160} tanah={1300}>
      <Truk id={`${id}-tr`} x={300} y={1300} s={1.15} t={t} maju={t * 240} kabin={0.9} asap={0.5} penumpang={<Penumpang2 />} />
    </JalanHutan>
  </Luar>
);
const S18: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 1], [2, 1.12]])} x={540} y={960}><Kabin t={t} id={id} /></Fokus>;
const S19: ShotFn = ({ t, id }) => (
  <Fokus z={1.6} x={560} y={860}>
    <Kabin t={t} id={id} jp={{ ...DUDUK_SETIR, head: key(t, [[0.6, 2], [1.6, -14]]) }} jdir={t > 1.6 ? -1 : 1} />
  </Fokus>
);
const JTOLEH: Pose = { ...DUDUK_DIAM, lean: 2, head: 6, aF: [24, 64], aB: [18, 70] };
const S20: ShotFn = ({ t, id }) => <Fokus z={3} at={fJ(JTOLEH, -1)} ox={-30} oy={50}><Kabin t={t} id={id} jp={JTOLEH} jdir={-1} /></Fokus>;
const S21: ShotFn = ({ t, id }) => <Fokus z={2.8} at={fB(DUDUK_TUNDUK)} ox={30} oy={50}><Kabin t={t} id={id} jp={JTOLEH} jdir={-1} /></Fokus>;
const S22: ShotFn = ({ t, id }) => <Fokus z={3.8} at={fB({ ...DUDUK_TUNDUK, head: 40 })} ox={20} oy={30}><Kabin t={t} id={id} jp={JTOLEH} jdir={-1} bp={{ ...DUDUK_TUNDUK, head: 40 }} /></Fokus>;
const S23: ShotFn = ({ t, id }) => <Fokus z={1.9} x={560} y={850}><Kabin t={t} id={id} jp={JTOLEH} jdir={-1} /></Fokus>;

// ---------------------------------------------------------------- 24–29. pohon besar, rem, hutan kosong
const BeringinJauh: React.FC<{ t: number; k: number }> = ({ t, k }) => (
  <g transform={`translate(560 ${1010 + 40 * k}) scale(${0.35 + k * 0.5})`}>
    <g fill="#0c0705">
      <path d="M -60 0 C -50 -120 -40 -260 -30 -360 L 30 -360 C 40 -260 60 -120 80 0 Z" />
      {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={-300 + i * 66} cy={-480 - (i % 3) * 50} rx={130} ry={90} />)}
      {Array.from({ length: 16 }, (_, i) => <path key={`a${i}`} d={`M ${-280 + i * 36} -420 q ${Math.sin(t + i) * 8} 120 ${Math.sin(t * 1.2 + i) * 14} 260`} stroke="#0c0705" strokeWidth={4} fill="none" />)}
    </g>
  </g>
);
const S24: ShotFn = ({ t, id }) => <KacaDepan id={id} t={t} maju={key(t, [[0, 0.8], [3, 0.3]])} kilatV={kilat(t, [1.2])} jauh={<BeringinJauh t={t} k={key(t, [[0, 0.2], [3.5, 0.6]])} />} />;
const S25: ShotFn = ({ t, id }) => {
  const g = t > 0.2 && t < 0.7 ? Math.sin(t * 80) * 10 : 0;
  return (
    <Luar>
      <g transform={`translate(${g} 0)`}>
        <JalanHutan id={id} t={t} tanah={1280} beringin={{ x: 860, s: 1.5 }}>
          <Truk id={`${id}-tr`} x={key(t, [[0, 120], [0.5, 280]])} y={1280} s={0.95} t={t} maju={key(t, [[0, 0], [0.5, 160]])} rem={1} goyang={t < 0.7 ? 2 : 0.3} kabin={0.8} penumpang={<Penumpang2 />} />
          {t > 0.3 && t < 1.2 && Array.from({ length: 8 }, (_, i) => { const f = (t - 0.3) / 0.9; return <circle key={i} cx={600 + i * 18 + f * 80} cy={1270 - Math.sin(f * 3) * (40 + i * 6)} r={4} fill="#c8a070" opacity={1 - f} />; })}
        </JalanHutan>
      </g>
    </Luar>
  );
};
const S26: ShotFn = ({ t, id }) => <Fokus z={3.4} at={fJ({ ...DUDUK_SETIR, lean: -6, head: -14 })} oy={40}><Kabin t={t} id={id} jp={{ ...DUDUK_SETIR, lean: key(t, [[0, 8], [0.3, -6]]), head: -14 }} /></Fokus>;
const S27: ShotFn = ({ t, id }) => <Fokus z={1.35} x={560} y={900}><Kabin t={t} id={id} jp={{ ...JTOLEH, head: key(t, [[0, -10], [0.8, 8]]) }} jdir={t > 0.4 ? -1 : 1} /></Fokus>;
const S28: ShotFn = ({ t, id }) => (
  <Luar>
    <Cam z={key(t, [[0, 1.08], [2.5, 1]])} cx={540} cy={900}>
      <JalanHutan id={id} t={t} tanah={1260} beringin={{ x: 600, s: 1.9 }} kilatV={kilat(t, [0.4])}>
        <Truk id={`${id}-tr`} x={170} y={1260} s={0.42} t={t} rem={1} kabin={0.8} goyang={0.2} />
      </JalanHutan>
    </Cam>
  </Luar>
);
const S29: ShotFn = ({ t, id }) => (
  <Luar>
    <JalanHutan id={id} t={t} pan={-300 + t * 170} tanah={1240} beringin={{ x: 300, s: 1.6 }} terang={0.7} />
  </Luar>
);

// ---------------------------------------------------------------- 30–35. "Bapak lupa?"
const S30: ShotFn = ({ t, id }) => <Fokus z={1.7} x={560} y={870}><Kabin t={t} id={id} jp={JTOLEH} jdir={-1} /></Fokus>;
const S31: ShotFn = ({ t, id }) => {
  const k = key(t, [[0.2, 0], [1.8, 1]]);
  return <Fokus z={3.3} at={fB(DUDUK_TUNDUK)} ox={20} oy={10}><Kabin t={t} id={id} jp={JTOLEH} jdir={-1} lampu={0.7} bp={mixPose(DUDUK_TUNDUK, { ...DUDUK_DIAM, head: -4 }, k)} pucat={k} /></Fokus>;
};
const BDONGAK: Pose = { ...DUDUK_DIAM, head: -4 };
const S32: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 4.4], [1, 4.9]])} at={fB(BDONGAK)} ox={10} oy={14}><Kabin t={t} id={id} jp={JTOLEH} jdir={-1} lampu={0.6} bp={BDONGAK} pucat={1} /></Fokus>;
const S33: ShotFn = ({ t, id }) => <Fokus z={3.6} at={fJ(JTOLEH, -1)} ox={-20} oy={40}><Kabin t={t} id={id} jp={{ ...JTOLEH, head: 6 + Math.max(0, Math.sin(t * 5)) * 6 }} jdir={-1} bp={BDONGAK} pucat={1} lampu={0.6} /></Fokus>;
const S34: ShotFn = ({ t, id }) => <Fokus z={1.25} x={540} y={900}><Kabin t={t} id={id} jp={JTOLEH} jdir={-1} bp={BDONGAK} pucat={1} lampu={0.6} /></Fokus>;
const S35: ShotFn = ({ t, id }) => <Fokus z={4.2} at={fB(BDONGAK)} ox={10} oy={14}><Kabin t={t} id={id} jp={JTOLEH} jdir={-1} bp={BDONGAK} pucat={1} senyum={key(t, [[0.1, 0], [0.7, 1]])} lampu={0.6} /></Fokus>;

// ---------------------------------------------------------------- 36–41. kilas balik, gemetar
const S36: ShotFn = ({ t, id }) => (
  <KilasBalik id={id}>
    <Luar>
      <JalanHutan id={id} t={t} tanah={1280} beringin={{ x: 760, s: 1.4 }}>
        <Truk id={`${id}-tr`} x={key(t, [[0, -120], [1.8, 230]])} y={1280} s={0.85} t={t} maju={key(t, [[0, 0], [1.8, 330]])} rem={t > 1.4 ? 1 : 0} kabin={0.5} />
        <Figure kind={BAGAS} x={860} y={1280} s={5.4} dir={-1} pose={{ ...POSE.berdiri, aF: [150 + Math.sin(t * 7) * 15, 10] }} />
      </JalanHutan>
    </Luar>
  </KilasBalik>
);
const S37: ShotFn = ({ t, id }) => {
  const beat = (x: number) => Math.exp(-((x % 0.75) * 14)) + Math.exp(-(((x - 0.18) % 0.75 + 0.75) % 0.75 * 14)) * 0.6;
  return <Fokus z={2.6 + t * 0.18 + beat(t) * 0.08} at={fJ(JTOLEH, -1)} oy={50}><Kabin t={t} id={id} jp={{ ...JTOLEH, head: 10 }} jdir={-1} bp={BDONGAK} pucat={1} lampu={0.5 + beat(t) * 0.25} /></Fokus>;
};
const S38: ShotFn = ({ t, id }) => <Fokus z={2.1} at={fB(BDONGAK)} ox={60} oy={120}><Kabin t={t} id={id} jp={JTOLEH} jdir={-1} bp={BDONGAK} pucat={1} senyum={0.6} lampu={0.5} /></Fokus>;
const S39: ShotFn = ({ t, id }) => (
  <KilasBalik id={id}>
    <Luar>
      <JalanHutan id={id} t={t} tanah={TRY} depan={false}>
        <Truk id={`${id}-tr`} x={TRX} y={TRY} s={TRS} t={t} kabin={0.6} penumpang={<Figure kind="jatmiko" x={222} y={-146} s={1.7} pose={{ ...DUDUK_SETIR, head: -6 }} />} />
        <Figure kind={BAGAS} x={900} y={TRY} s={7.2} dir={-1} pose={{ ...POSE.meraih, aF: [130 + Math.sin(t * 5) * 10, 20], aB: [120, 20] }} />
      </JalanHutan>
    </Luar>
  </KilasBalik>
);
const S40: ShotFn = ({ t, id }) => (
  <KilasBalik id={id}>
    <Luar>
      <Cam z={key(t, [[0, 1], [2.3, 0.9]])} cx={700} cy={1200}>
        <JalanHutan id={id} t={t} tanah={1280}>
          <Truk id={`${id}-tr`} x={key(t, [[0, 420], [2.2, 1700]])} y={1280} s={0.85} t={t} maju={t * 300} kabin={0.5} asap={1} />
          <Figure kind={BAGAS} x={360} y={1280} s={5.4} dir={1} pose={{ ...POSE.meraih, aF: [lin(t, 0, 2, 100, 30), 10], head: lin(t, 0.8, 2.2, 0, 20) }} />
        </JalanHutan>
      </Cam>
    </Luar>
  </KilasBalik>
);
const S41: ShotFn = ({ t, id }) => (
  <g>
    <Backdrop id={id} lx={540} ly={700} r={1000} floor={1700} tone="amber" bright={0.85} />
    <Hujan t={t} lebat={50} o={0.18} />
    <SetirDekat t={t} getar={key(t, [[0, 0.2], [0.8, 1]])} />
  </g>
);

// ---------------------------------------------------------------- 42–49. ketukan, spion, anak-anak
const BelakangMalam: React.FC<{ t: number; id: string; z: number; ketuk?: number; children?: React.ReactNode }> = ({ t, id, z, ketuk = 0, children }) => (
  <Luar>
    <Fokus z={z} x={540} y={1000}>
      <JalanHutan id={id} t={t} tanah={1380} depan={false} terang={0.5}>
        <TrukBelakang id={`${id}-tb`} x={540} y={1400} s={1.25} t={t} rem={0.6} ketuk={ketuk} />
      </JalanHutan>
    </Fokus>
    {children}
  </Luar>
);
const S42: ShotFn = ({ t, id }) => <BelakangMalam t={t} id={id} z={key(t, [[0, 1], [2.6, 1.18]])} ketuk={(t % 0.8) < 0.15 ? 1 : 0} />;
const TOK = [0.05, 0.5, 0.95];
const S43: ShotFn = ({ t, id }) => <BelakangMalam t={t} id={id} z={1.5} ketuk={TOK.some((m) => t > m && t < m + 0.2) ? 1 : 0}><TeksKetuk t={t} muncul={TOK} y={640} /></BelakangMalam>;
const BTOLEH: Pose = { ...DUDUK_DIAM, lean: 2, head: -6 };
const anakDiJendela = (t: number) => <g>{Array.from({ length: 5 }, (_, i) => <Figure key={i} kind={BAGAS} x={150 + i * 30} y={830} s={1.4} dir={1} pose={POSE.berdiri} wajah={PUCAT} opacity={lin(t, 0.4, 1.5, 0, 0.7)} />)}</g>;
const S44: ShotFn = ({ t, id }) => <Fokus z={1.5} x={420} y={850}><Kabin t={t} id={id} jp={JTOLEH} jdir={-1} bp={BTOLEH} bdir={t > 0.6 ? -1 : 1} pucat={1} lampu={0.55} belakang={anakDiJendela(t)} /></Fokus>;
const S45: ShotFn = ({ t, id }) => <Fokus z={3.6} at={fB(BTOLEH, -1)} ox={-10} oy={14}><Kabin t={t} id={id} jp={JTOLEH} jdir={-1} bp={BTOLEH} bdir={-1} pucat={1} senyum={1} lampu={0.55} /></Fokus>;
const BarisAnak: React.FC<{ t: number; n?: number; senyum?: number; s?: number; y?: number; x0?: number; dx?: number; o?: number }> = ({ t, n = 14, senyum = 0.4, s = 4.6, y = 1300, x0 = -80, dx = 92, o = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const k = 0.9 + ((i * 37) % 5) * 0.05;
    const sw = Math.sin(t * 0.8 + i) * 2;
    return <Figure key={i} kind={i % 4 === 1 ? 'anakPerempuan' : BAGAS} x={x0 + i * dx} y={y + (i % 2) * 18} s={s * k} dir={1} pose={{ ...POSE.berdiri, head: -2 + sw, aF: [4, 4], aB: [-2, 4] }} wajah={PUCAT} senyum={senyum} opacity={o} />;
  })}</g>
);
const S46: ShotFn = ({ t, id }) => (
  <Luar>
    <JalanHutan id={id} t={t} tanah={1500} depan={false} terang={0.4}>
      <rect x={760} y={0} width={400} height={1920} fill={INK} />
      <Spion id={`${id}-sp`} x={500} y={860} s={1.6} t={t} pantul={<g><rect x={-150} y={20} width={300} height={200} fill="#1a0d07" /><g transform="translate(0 40) scale(0.3)"><BarisAnak t={t} n={10} x0={-520} dx={110} y={0} o={lin(t, 0.6, 1.2, 0, 0.5)} /></g></g>} />
    </JalanHutan>
  </Luar>
);
const S47: ShotFn = ({ t, id }) => (
  <Luar>
    <Cam z={key(t, [[0, 1.15], [3.4, 1]])} cx={540} cy={1100}>
      <JalanHutan id={id} t={t} tanah={1300} depan={false} terang={0.5}>
        <Glow id={`${id}-rem`} x={1040} y={1180} r={420} o={0.45} c="#ff6a40" />
        <BarisAnak t={t} y={1300} senyum={0.3} />
        <BarisAnak t={t + 2} y={1360} x0={-40} s={5.4} senyum={0.3} n={12} dx={100} />
        <Truk id={`${id}-tr`} x={1380} y={1420} s={1.4} t={t} rem={1} lampu={0} kabin={0.6} />
      </JalanHutan>
    </Cam>
  </Luar>
);
const S48: ShotFn = ({ t, id }) => (
  <Luar>
    <Cam z={2.4} cx={540} cy={1000} dx={key(t, [[0, 600], [1.7, -500]])}>
      <JalanHutan id={id} t={t} tanah={1300} depan={false} terang={0.5}>
        <Glow id={`${id}-rem`} x={1040} y={1180} r={420} o={0.45} c="#ff6a40" />
        <BarisAnak t={t + 2} y={1360} x0={-40} s={5.4} senyum={0.3} n={12} dx={100} />
      </JalanHutan>
    </Cam>
  </Luar>
);
const S49: ShotFn = ({ t, id }) => (
  <Luar>
    <Fokus z={3.2} x={520} y={1080}>
      <JalanHutan id={id} t={t} tanah={1300} depan={false} terang={0.5}>
        <Glow id={`${id}-rem`} x={1040} y={1180} r={420} o={0.45} c="#ff6a40" />
        <BarisAnak t={t + 2} y={1360} x0={-40} s={5.4} senyum={key(t, [[0, 0.3], [1, 1]])} n={12} dx={100} />
      </JalanHutan>
    </Fokus>
  </Luar>
);

// ---------------------------------------------------------------- 50–51. bisikan, lampu padam
const S50: ShotFn = ({ t, id }) => <Fokus z={2} x={520} y={860}><Kabin t={t} id={id} jp={{ ...DUDUK_SETIR, head: -4 }} bp={{ ...DUDUK_DIAM, lean: key(t, [[0, 4], [1.4, 26]]), head: -10 }} bx={key(t, [[0, BX], [1.4, 470]])} pucat={1} senyum={0.6} lampu={0.5} /></Fokus>;
const S51: ShotFn = ({ t, id }) => {
  const lp = t < 0.9 ? 0.5 : t < 1.1 ? 0.1 : t < 1.2 ? 0.45 : t < 1.6 ? 0 : 0;
  return <Fokus z={3} at={fB({ ...DUDUK_DIAM, lean: 26, head: -10 }, 1, 470)} ox={90} oy={-10}><Kabin t={t} id={id} jp={{ ...DUDUK_SETIR, head: -4 }} bp={{ ...DUDUK_DIAM, lean: 26, head: -10 }} bx={470} pucat={1} senyum={0.8} lampu={lp} dasbor={lp > 0 ? 1 : 0.4} /></Fokus>;
};

// ---------------------------------------------------------------- 52–55. pagi
const Pagi: React.FC<{ t: number; id: string; children: React.ReactNode }> = ({ t, id, children }) => (
  <Angin suasana="tenang">
    <Backdrop id={id} lx={900} ly={600} r={1300} floor={1300} tone="kelabu" />
    <g opacity={0.6}><JalanHutanSiluet /></g>
    {children}
    <Hujan t={t} lebat={40} o={0.12} />
  </Angin>
);
const JalanHutanSiluet: React.FC = () => (
  <g>
    <BarisPohon y={1150} tinggi={420} col="#6a655c" seed={4} rapat={70} t={0} />
    <BarisPohon y={1300} tinggi={760} col="#3a3630" seed={17} rapat={170} t={0} />
    <rect x={0} y={1300} width={1080} height={620} fill="#1a1612" />
  </g>
);
const S52: ShotFn = ({ t, id }) => (
  <Pagi t={t} id={id}>
    <Truk id={`${id}-tr`} x={360} y={1300} s={0.85} t={t} lampu={0.35} kabin={0} pintu={1} goyang={0.25} asap={0.5} col="#14110e" />
    <Figure kind="petani" x={760} y={1300} s={4.2} dir={-1} pose={POSE.menunjuk} col="#14110e" />
    <Figure kind="ibu" x={880} y={1300} s={4.1} dir={-1} pose={POSE.takut} col="#14110e" />
    <Figure kind="pemuda" x={130} y={1300} s={4.3} dir={1} pose={{ ...POSE.mengintip }} col="#14110e" />
    <Figure kind="kakek" x={980} y={1300} s={4} dir={-1} pose={POSE.berdiri} col="#14110e" />
  </Pagi>
);
const S53: ShotFn = ({ t, id }) => <Pagi t={t} id={id}><Fokus z={1.9} x={200} y={1150}><Truk id={`${id}-tr`} x={360} y={1300} s={0.85} t={t} lampu={0.4} kabin={0} pintu={1} goyang={0.4} asap={1} col="#14110e" /></Fokus></Pagi>;
const S54: ShotFn = ({ t, id }) => <Pagi t={t} id={id}><Fokus z={key(t, [[0, 2.3], [1.6, 2.6]])} x={570} y={1060}><Truk id={`${id}-tr`} x={360} y={1300} s={0.85} t={t} lampu={0.4} kabin={0} pintu={1} goyang={0.25} asap={0.4} col="#14110e" /></Fokus></Pagi>;
const S55: ShotFn = ({ t, id }) => (
  <Fokus z={key(t, [[0, 1.5], [2, 1.7]])} x={640} y={1000}>
    <Kabin t={t} id={id} lampu={0.55} jada={false} bp={DUDUK_DIAM} bx={-500} dasbor={0.3} />
    {/* peci tertinggal di jok sopir */}
    <path d="M 560 1110 L 650 1110 L 644 1072 L 566 1072 Z" fill={INK} />
    <rect width={1080} height={1920} fill="#bdb6a6" opacity={0.2} />
  </Fokus>
);

// ---------------------------------------------------------------- 56–61. klakson dari hutan, sopir menangis
const Klakson: React.FC<{ t: number; id: string; z: number; fx: number; fy: number; k: number }> = ({ t, id, z, fx, fy, k }) => (
  <Luar s="sedang">
    <Fokus z={z} x={fx} y={fy}>
      <JalanHutan id={id} t={t} tanah={1250} beringin={{ x: 560, s: 1.6 }} terang={0.5}>
        <g opacity={k}>
          <Glow id={`${id}-l1`} x={640} y={1150} r={120 + Math.sin(t * 3) * 10} o={0.55} c="#ffe0a0" />
          <Truk id={`${id}-tr`} x={500} y={1215} s={0.3} t={t} lampu={0.6} kabin={0.5} col="#0a0604" />
        </g>
      </JalanHutan>
    </Fokus>
  </Luar>
);
const S56: ShotFn = ({ t, id }) => <Klakson t={t} id={id} z={1} fx={540} fy={1000} k={0.85} />;
const S57: ShotFn = ({ t, id }) => <Klakson t={t} id={id} z={key(t, [[0, 1.4], [3.4, 2]])} fx={560} fy={1100} k={1} />;
const Menangis: React.FC<{ t: number; id: string; z: number; fx: number; fy: number }> = ({ t, id, z, fx, fy }) => (
  <Luar s="sedang">
    <Fokus z={z} x={fx} y={fy}>
      <JalanHutan id={id} t={t} tanah={1400} depan={false} terang={0.4}>
        <Truk id={`${id}-tr`} x={180} y={1400} s={2.1} t={t} kabin={0.55} lampu={0.5} goyang={0}
          penumpang={<g>
            <Figure kind="jatmiko" x={206} y={-168} s={1.9} dir={1} pose={{ ...DUDUK_DIAM, lean: 14, head: 28 + Math.sin(t * 6) * 3, aF: [70, 128], aB: [20, 70] }} wajah={PUCAT} opacity={0.95} />
          </g>} />
      </JalanHutan>
    </Fokus>
  </Luar>
);
const S58: ShotFn = ({ t, id }) => <Menangis t={t} id={id} z={key(t, [[0, 1.1], [1.5, 1.6]])} fx={600} fy={950} />;
const S59: ShotFn = ({ t, id }) => <Menangis t={t} id={id} z={2.6} fx={TRX + 220 * TRS} fy={TRY - 262 * TRS} />;
const S60: ShotFn = ({ t, id }) => (
  <g>
    <Menangis t={t} id={id} z={key(t, [[0, 3.2], [3, 3.6]])} fx={TRX + 224 * TRS} fy={TRY - 262 * TRS} />
    <rect width={1080} height={1920} fill="#000" opacity={lin(t, 1.6, 3, 0, 1)} />
  </g>
);

// ---------------------------------------------------------------- jadwal: satu adegan per subtitle, batas di tengah jeda
const DAFTAR: ShotFn[] = [S00, S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59, S60];
const SB = subs as [number, number, string][];
const DURASI = 166.75;
const batas = [0, ...SB.slice(1).map((s, i) => Math.round(((SB[i][1] + s[0]) / 2) * 100) / 100), DURASI];
export const SHOTS: Shot[] = DAFTAR.map((S, i) => [batas[i], batas[i + 1], S]);
void Hujan; void gait; void poseAt;
