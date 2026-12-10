import React from 'react';
import { Backdrop, Bedong, Cam, Figure, Glow, Gunting, INK, Pose, W, H, ease, gait, key, lin, mixPose, poseAt, runKain } from '../../engine/kit';
import { Bakul, Baju, BarWindow, Bed, CurtainWindow, Crib, House, LampShelf, Lemari, LeafShadow, Pisang, StrandShadow } from '../../engine/props';

import type { Shot, ShotFn } from '../../engine/Cerita';

// ---------------------------------------------------------------- 1. jendela, bayangan daun
const A: ShotFn = ({ t, id }) => (
  <>
    <Backdrop id={id} lx={540} ly={720} r={950} floor={H} />
    <Cam z={key(t, [[0, 1], [4.6, 1.08]])} cx={540} cy={700}>
      <CurtainWindow id={`${id}-w`} x={285} y={460} w={510} h={585} t={t}>
        <LeafShadow id={`${id}-l`} x={330} y={640} s={1.25} t={t} o={0.5} blur={7} rot={-8} />
      </CurtainWindow>
    </Cam>
  </>
);

// ---------------------------------------------------------------- 2. Sari meraba bawah bantal
const B: ShotFn = ({ t, id }) => {
  const reach = Math.sin(t * 3.4) * 5;
  const pose = poseAt(t, [
    [0, { lean: 70, head: 24, aF: [-12 + reach, 10], aB: [8, 20], lF: [6, 4], lB: [-6, 4] }],
    [3.0, { lean: 70, head: 24, aF: [-12 + reach, 10], aB: [8, 20], lF: [6, 4], lB: [-6, 4] }],
    [3.7, { lean: 64, head: 12, aF: [-4, 34], aB: [8, 20], lF: [6, 4], lB: [-6, 4] }],
    [5.1, { lean: 62, head: 8, aF: [-2, 38], aB: [8, 20], lF: [6, 4], lB: [-6, 4] }],
  ]);
  return (
    <>
      <Backdrop id={id} lx={770} ly={560} r={760} floor={1190} />
      <Cam z={key(t, [[0, 1], [5.1, 1.06]])} cx={640} cy={1000}>
        <g fill={INK}>
          <rect x={44} y={780} width={40} height={420} /><circle cx={64} cy={794} r={22} />
          <rect x={1010} y={800} width={36} height={400} /><circle cx={1028} cy={804} r={20} />
          <rect x={0} y={1150} width={W} height={60} />
        </g>
        <Figure kind="sari" x={58} y={1592} s={15} pose={pose} />
        <ellipse cx={470} cy={1120} rx={160} ry={44} fill={INK} />
        <Bedong id={`${id}-b`} x={752} y={1108} s={4.7} />
      </Cam>
    </>
  );
};

// ---------------------------------------------------------------- 3. kamar (bau kamboja, lampu berkedip)
const C: ShotFn = ({ t, id }) => {
  const fl = t > 2.85 ? 1 : 0;
  const n = fl ? Math.max(0, Math.sin(t * 31) * Math.sin(t * 7.3 + 1)) : 0;
  const bright = 1 - n * 0.55 - (fl && t > 3.4 && t < 3.52 ? 0.45 : 0);
  const pose: Pose = { lean: 3, head: key(t, [[0, 6], [1.5, -6], [3.2, -2], [4.5, 10]]), aF: [62, -20], aB: [-4, 10], lF: [4, 3], lB: [-6, 4] };
  return (
    <>
      <Backdrop id={id} lx={345} ly={470} r={1050} floor={1180} bright={bright} />
      <Cam z={key(t, [[0, 1], [5, 1.12]])} cx={260} cy={950}>
        <rect x={0} y={238} width={W} height={34} fill={INK} />
        <StrandShadow id={`${id}-s`} x={720} y={570} s={1} t={t} o={0.45 * bright} />
        <BarWindow x={757} y={385} w={320} h={345} />
        <LampShelf id={`${id}-lp`} x={348} y={560} t={t} flick={fl} on={bright} />
        <Bed x={522} y={1180} w={620} />
        <Crib x={238} y={1180} w={250} h={345} bars={7}>
          <Bedong id={`${id}-b`} x={124} y={-232} s={1.8} />
        </Crib>
        <Figure kind="sari" x={176} y={1180} s={5.45} pose={pose} />
      </Cam>
    </>
  );
};

// ---------------------------------------------------------------- kamar sisi lemari (dipakai kilas balik + Sari lari)
const Kamar: React.FC<{ id: string; t: number; open: number[]; children?: React.ReactNode; gunting?: boolean }> = ({ id, t, open, children }) => (
  <>
    <rect x={-200} y={220} width={W + 400} height={34} fill={INK} />
    <StrandShadow id={`${id}-s`} x={1180} y={520} s={1} t={t} o={0.4} />
    <LampShelf id={`${id}-lp`} x={760} y={545} t={t} />
    <Lemari x={40} y={1215} w={230} h={420} open={open} />
    <g fill={INK}><rect x={960} y={880} width={34} height={335} /><circle cx={977} cy={876} r={16} /><rect x={960} y={1030} width={300} height={42} /></g>
    <Crib x={640} y={1215} w={270} h={390} bars={7}>
      <Bedong id={`${id}-b`} x={135} y={-260} s={1.85} />
    </Crib>
    {children}
  </>
);

// ---------------------------------------------------------------- 4. kilas balik: Bayu merapikan, memindahkan gunting ke laci
const D: ShotFn = ({ t, id }) => {
  // 0–4.7 merapikan, 4.7–6.7 mengangkat gunting, 6.7– jalan ke lemari & menaruh di laci
  const tidy = Math.sin(t * 2.6);
  const walkK = lin(t, 6.9, 8.2, 0, 1);
  const bx = key(t, [[0, 560], [6.9, 560], [8.2, 330]]);
  const dir: 1 | -1 = t < 6.8 ? 1 : -1;
  let pose: Pose;
  if (t < 6.8) {
    pose = poseAt(t, [
      [0, { lean: 38, head: 22, aF: [70 + tidy * 10, 10 + tidy * 8], aB: [55 - tidy * 8, 20], lF: [10, 6], lB: [-14, 8] }],
      [4.4, { lean: 40, head: 22, aF: [66 + tidy * 10, 14 + tidy * 8], aB: [52 - tidy * 8, 20], lF: [10, 6], lB: [-14, 8] }],
      [5.3, { lean: 10, head: 18, aF: [60, 80], aB: [-4, 10], lF: [6, 4], lB: [-8, 4] }],
      [6.8, { lean: 6, head: 16, aF: [58, 84], aB: [-4, 10], lF: [6, 4], lB: [-8, 4] }],
    ]);
  } else if (t < 8.2) {
    const g = gait((t - 6.9) * 7.5);
    pose = { ...g, aF: [50, 70] };
  } else {
    pose = poseAt(t, [
      [8.2, { lean: 8, head: 10, aF: [50, 70], aB: [-4, 10], lF: [6, 4], lB: [-8, 4] }],
      [8.8, { lean: 44, head: 20, aF: [46, 24], aB: [30, 20], lF: [10, 8], lB: [-14, 8] }],
      [9.3, { lean: 46, head: 22, aF: [40, 18], aB: [30, 20], lF: [10, 8], lB: [-14, 8] }],
    ]);
  }
  void walkK;
  const holding = t > 5.0 && t < 9.0;
  const drawer = key(t, [[0, 0], [8.5, 0], [8.9, 1]]);
  const pan = key(t, [[0, -110], [6.8, -110], [8.6, 20]]);
  return (
    <>
      <Backdrop id={id} lx={620} ly={820} r={720} floor={1215} tone="flash" />
      <Cam z={1} dx={pan} cy={900}>
        <Kamar id={`${id}-k`} t={t} open={[0, 0, drawer, 0]}>
          <Figure kind="bayu" x={bx} y={1215} s={5.6} dir={dir} pose={pose} hold={holding ? <g transform="translate(0 2) rotate(180)"><Gunting s={1.2} /></g> : null} />
        </Kamar>
      </Cam>
      {/* sorot bundar kilas balik */}
      <defs>
        <radialGradient id={`${id}-spot`} cx={540} cy={930} r={600} gradientUnits="userSpaceOnUse">
          <stop offset="0.55" stopColor="#070302" stopOpacity="0" />
          <stop offset="0.8" stopColor="#070302" stopOpacity="0.85" />
          <stop offset="1" stopColor="#070302" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-spot)`} />
      <text x={72} y={372} fontFamily="Crimson" fontSize={30} letterSpacing={5} fill="#cdb48e" opacity={lin(t, 0.3, 1.0, 0, 0.9)}>SORE TADI</text>
    </>
  );
};

// ---------------------------------------------------------------- 5. Sari berlari ke lemari, laci pertama, laci kedua
const E: ShotFn = ({ t, id }) => {
  // berbalik dari ranjang bayi, lari kecil ke lemari, membungkuk membuka laci
  const sx = key(t, [[0, 640], [0.42, 640], [1.8, 340]]);
  const ph = ((640 - sx) / 140) * Math.PI * 2;
  const run = runKain(ph);
  const diam: Pose = { lean: 3, head: key(t, [[0, 14], [0.35, -10]]), aF: [key(t, [[0, 48], [0.35, 18]]), key(t, [[0, 10], [0.35, 30]])], aB: [-4, 10], lF: [3, 2], lB: [-4, 2] };
  const bend = poseAt(t, [
    [1.8, { lean: 22, head: 4, aF: [34, 40], aB: [14, 40], lF: [10, 8], lB: [-12, 10] }],
    [2.15, { lean: 40, head: 18, aF: [44, 18], aB: [24, 24], lF: [10, 10], lB: [-14, 10] }],
    [3.2, { lean: 40, head: 20, aF: [40, 20], aB: [26, 24], lF: [10, 10], lB: [-14, 10] }],
    [3.7, { lean: 46, head: 24, aF: [30, 18], aB: [20, 22], lF: [12, 12], lB: [-14, 12] }],
    [4.7, { lean: 47, head: 26, aF: [28, 22], aB: [20, 22], lF: [12, 12], lB: [-14, 12] }],
  ]);
  const wIn = ease((t - 0.3) / 0.35), wOut = ease((t - 1.55) / 0.4);
  const pose = t < 1.55 ? mixPose(diam, run, wIn) : mixPose(run, bend, wOut);
  const d1 = key(t, [[0, 0], [2.0, 0], [2.5, 0.9], [3.4, 0.9], [3.6, 0.2]]);
  const d2 = key(t, [[0, 0], [3.6, 0], [4.1, 0.9]]);
  return (
    <>
      <Backdrop id={id} lx={760} ly={500} r={1050} floor={1215} />
      <Cam z={key(t, [[0, 1], [4.7, 1.06]])} cx={300} cy={1050}>
        <Kamar id={`${id}-k`} t={t} open={[d1, d2, 0, 0]}>
          <Figure kind="sari" x={sx} y={1215} s={5.7} dir={-1} pose={pose} />
        </Kamar>
      </Cam>
    </>
  );
};

// ---------------------------------------------------------------- bayangan perempuan di tirai
const Hantu: React.FC<{ id: string; o: number; tilt: number; cx: number }> = ({ id, o, tilt, cx }) => (
  <g opacity={o}>
    <defs><filter id={`${id}-hb`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7" /></filter></defs>
    <g fill="#1a0c05" filter={`url(#${id}-hb)`}>
      {/* bahu dan badan */}
      <path d={`M ${cx - 30} 175 C ${cx - 95} 190 ${cx - 120} 250 ${cx - 120} 330 L ${cx - 118} 470 L ${cx + 118} 470 L ${cx + 120} 330 C ${cx + 120} 250 ${cx + 95} 190 ${cx + 30} 175 Z`} />
      <g transform={`rotate(${tilt} ${cx} 170)`}>
        {/* rambut panjang terurai sampai dada */}
        <path d={`M ${cx - 46} 70 C ${cx - 70} 160 ${cx - 78} 260 ${cx - 70} 380 C ${cx - 40} 360 ${cx - 30} 260 ${cx - 26} 170 L ${cx + 26} 170 C ${cx + 30} 260 ${cx + 44} 350 ${cx + 72} 372 C ${cx + 76} 260 ${cx + 68} 160 ${cx + 46} 70 Z`} />
        <ellipse cx={cx} cy={98} rx={48} ry={60} />
        <rect x={cx - 18} y={140} width={36} height={50} />
      </g>
    </g>
  </g>
);

const Jendela2: React.FC<{ id: string; t: number; ghost: number; tilt: number; gunting?: number; glow?: number }> = ({ id, t, ghost, tilt, gunting = 0, glow = 1 }) => (
  <>
    <CurtainWindow id={`${id}-w`} x={400} y={390} w={410} h={450} t={t} glow={glow}>
      <Hantu id={`${id}-h`} o={ghost} tilt={tilt} cx={215} />
    </CurtainWindow>
    <Crib x={92} y={1330} w={360} h={330} bars={8}>
      <Bedong id={`${id}-b`} x={182} y={-168} s={2.6} gunting={gunting} />
    </Crib>
  </>
);

// ---------------------------------------------------------------- 6. bayangan di tirai, kepala miring
const F: ShotFn = ({ t, id }) => (
  <>
    <Backdrop id={id} lx={600} ly={640} r={900} floor={1330} />
    <Cam z={key(t, [[0, 1], [8.3, 1.07]])} cx={600} cy={640}>
      <Jendela2 id={id} t={t} ghost={key(t, [[0, 0], [0.6, 0], [2.6, 0.85]])} tilt={key(t, [[0, 0], [4.6, 0], [6.2, 18]])} />
    </Cam>
  </>
);

// ---------------------------------------------------------------- 7. mencari di laci (close-up)
const G: ShotFn = ({ t, id }) => {
  const dig = Math.sin(t * 4.1), dig2 = Math.sin(t * 3.3 + 1.2);
  const found = lin(t, 8.2, 8.9, 0, 1);
  const base: Pose = { lean: 58, head: 22, aF: [-6 + dig * 6, 6 + dig2 * 8], aB: [2 - dig2 * 6, 8 + dig * 6], lF: [6, 4], lB: [-6, 4] };
  const up: Pose = { lean: 52, head: 12, aF: [-22, 46], aB: [4, 10], lF: [6, 4], lB: [-6, 4] };
  const pose = found > 0 ? { ...base, ...up, aF: [base.aF[0] + (up.aF[0] - base.aF[0]) * found, base.aF[1] + (up.aF[1] - base.aF[1]) * found] as [number, number], lean: 58 - 6 * found, head: 22 - 10 * found } : base;
  return (
    <>
      <Backdrop id={id} lx={700} ly={420} r={980} floor={1560} />
      <Cam z={key(t, [[0, 1], [10.8, 1.05]])} cx={520} cy={1000} dx={Math.sin(t * 0.7) * 4}>
        <Lemari x={-40} y={1520} w={330} h={1010} open={[0, 0, 1.75, 0]} />
        {/* isi laci: lipatan kain */}
        <g fill="#2a160a">
          {[350, 430, 510, 580].map((x, i) => <ellipse key={i} cx={x} cy={1016 - (i % 2) * 6} rx={44} ry={12} />)}
        </g>
        <Figure kind="sari" x={965} y={1659} s={15} dir={-1} pose={pose}
          hold={found > 0.3 ? <g transform="translate(0 3)"><Gunting s={1.6} glint={found} /></g> : null} />
      </Cam>
    </>
  );
};

// ---------------------------------------------------------------- 8. menyelipkan gunting di bedong
const Hh: ShotFn = ({ t, id }) => {
  const k = lin(t, 0.2, 1.4, 0, 1);
  const pose: Pose = { lean: 66, head: 22, aF: [16 + 8 * k, 18 - 8 * k], aB: [10, 20], lF: [6, 4], lB: [-6, 4] };
  const inHand = t < 1.5;
  return (
    <>
      <Backdrop id={id} lx={830} ly={500} r={820} floor={1175} />
      <Cam z={key(t, [[0, 1], [2.4, 1.04]])} cx={700} cy={1050}>
        <g fill={INK}><rect x={1008} y={770} width={36} height={420} /><circle cx={1026} cy={772} r={20} /><rect x={0} y={1140} width={W} height={60} /></g>
        <Figure kind="sari" x={1} y={1606} s={16} pose={pose} hold={inHand ? <g transform="translate(0 3) rotate(150)"><Gunting s={1.5} glint={0.6} /></g> : null} />
        <Bedong id={`${id}-b`} x={760} y={1070} s={4.9} gunting={t > 1.45 ? 1 : 0} />
      </Cam>
    </>
  );
};

// ---------------------------------------------------------------- 9. tawa berhenti: tirai kosong
const I: ShotFn = ({ t, id }) => (
  <>
    <Backdrop id={id} lx={600} ly={640} r={900} floor={1330} bright={0.85} />
    <Cam z={key(t, [[0, 1.02], [3.2, 1.0]])} cx={600} cy={640}>
      <Jendela2 id={id} t={t} ghost={0} tilt={0} gunting={1} glow={0.8} />
    </Cam>
  </>
);

// ---------------------------------------------------------------- 10–11. subuh, Bayu pulang
const Subuh: React.FC<{ id: string; t: number; bx: number; pose: Pose }> = ({ id, bx, pose }) => (
  <>
    <House id={`${id}-h`} x={500} y={1300} />
    <Figure kind="bayu" x={bx} y={1300} s={4.9} pose={pose} />
  </>
);
const J: ShotFn = ({ t, id }) => {
  const bx = key(t, [[0, -60], [4.6, 300], [5.6, 322]]);
  const pose = t < 4.8 ? gait(t * 5.2) : poseAt(t, [[4.8, gait(4.8 * 5.2)], [5.6, { lean: 6, head: 18, aF: [4, 8], aB: [-4, 6], lF: [6, 3], lB: [-4, 3] }]]);
  return (
    <>
      <Backdrop id={id} lx={-60} ly={1000} r={1200} floor={1300} tone="dusk" />
      <Cam z={key(t, [[0, 1], [6.2, 1.03]])} cx={540} cy={1200}><Subuh id={id} t={t} bx={bx} pose={pose} /></Cam>
    </>
  );
};
const K: ShotFn = ({ t, id }) => {
  const bx = key(t, [[0, 322], [1.6, 372]]);
  const pose = t < 1.6 ? gait(t * 4 + 1) : poseAt(t, [[1.6, gait(1.6 * 4 + 1)], [2.4, { lean: 14, head: 30, aF: [16, 10], aB: [-2, 6], lF: [8, 4], lB: [-10, 5] }]]);
  return (
    <>
      <Backdrop id={id} lx={-80} ly={950} r={1250} floor={1300} tone="dusk" />
      <Cam z={1.3} cx={983} cy={1653}><Subuh id={id} t={t} bx={bx} pose={pose} /></Cam>
    </>
  );
};

// ---------------------------------------------------------------- 12. menjemur, mengangkat baju sebelum maghrib
const L: ShotFn = ({ t, id }) => {
  const pose = poseAt(t, [
    [0, { lean: 0, head: -16, aF: [168, 6], aB: [-6, 12], lF: [4, 2], lB: [-4, 2] }],
    [1.6, { lean: 0, head: -14, aF: [160, 10], aB: [-6, 12], lF: [4, 2], lB: [-4, 2] }],
    [2.6, { lean: 20, head: 14, aF: [70, 30], aB: [10, 20], lF: [6, 4], lB: [-6, 4] }],
    [3.6, { lean: 34, head: 22, aF: [30, 26], aB: [18, 22], lF: [8, 8], lB: [-10, 8] }],
    [5.0, { lean: 34, head: 24, aF: [28, 28], aB: [18, 22], lF: [8, 8], lB: [-10, 8] }],
  ]);
  const onLine = t < 1.2;
  return (
    <>
      <Backdrop id={id} lx={600} ly={1180} r={900} floor={1262} tone="dusk" />
      <defs><filter id={`${id}-pb`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5" /></filter></defs>
      <Cam z={key(t, [[0, 1], [5, 1.04]])} cx={540} cy={1100}>
        <g opacity={0.55}>
          <Pisang x={680} y={1262} s={1.6} t={t} blur={`url(#${id}-pb)`} />
          <Pisang x={870} y={1262} s={2.0} t={t + 1} blur={`url(#${id}-pb)`} />
          <Pisang x={1020} y={1262} s={1.4} t={t + 2} blur={`url(#${id}-pb)`} />
          <Pisang x={560} y={1262} s={0.9} t={t + 3} blur={`url(#${id}-pb)`} />
        </g>
        <g fill={INK}><rect x={138} y={640} width={12} height={622} /><rect x={954} y={640} width={12} height={622} /></g>
        <path d="M 144 650 Q 552 690 960 650" stroke={INK} strokeWidth={4} fill="none" />
        {onLine && <g transform="translate(566 668)"><Baju s={1.6} /></g>}
        <Bakul x={700} y={1262} s={1.45} />
        <Figure kind="sari" x={495} y={1262} s={6} pose={pose} hold={!onLine ? <g transform="translate(0 4)"><Baju s={0.3} /></g> : null} />
      </Cam>
    </>
  );
};

// ---------------------------------------------------------------- 13. tengah malam, rumpun pisang di kejauhan
const M: ShotFn = ({ t, id }) => {
  const bright = key(t, [[0, 0.95], [6, 0.8], [8.8, 0.45]]);
  return (
    <>
      <Backdrop id={id} lx={560} ly={1040} r={760} floor={1162} tone="night" bright={bright} />
      <defs><filter id={`${id}-pb`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.5" /></filter></defs>
      <Cam z={key(t, [[0, 1], [8.8, 1.08]])} cx={600} cy={1100}>
        <g fill={INK}>
          <rect x={0} y={300} width={60} height={862} />
          <rect x={196} y={380} width={12} height={782} />
          <rect x={874} y={950} width={8} height={212} />
        </g>
        <line x1={202} y1={392} x2={878} y2={956} stroke={INK} strokeWidth={4} />
        <g opacity={0.9}>
          <Pisang x={600} y={1162} s={0.55} t={t} col="#1a0d06" blur={`url(#${id}-pb)`} />
          <Pisang x={650} y={1162} s={0.68} t={t + 2} col="#1a0d06" blur={`url(#${id}-pb)`} />
          <Pisang x={700} y={1162} s={0.5} t={t + 4} col="#1a0d06" blur={`url(#${id}-pb)`} />
        </g>
      </Cam>
      <rect width={W} height={H} fill="#000" opacity={lin(t, 8.3, 8.8, 0, 0.9)} />
    </>
  );
};

// ---------------------------------------------------------------- 14. Tamat
const N: ShotFn = ({ t }) => (
  <>
    <rect width={W} height={H} fill="#030101" />
    <Glow id="tamat-g" x={540} y={1000} r={420} o={0.08} c="#c27b34" />
    <text x={540} y={880} textAnchor="middle" fontFamily="Crimson" fontSize={96} fill="#efe2c6" opacity={lin(t, 0.3, 1.6, 0, 1)}>Tamat</text>
  </>
);

/** daftar shot: [mulai, selesai, komponen] dalam detik */
export const SHOTS: Shot[] = [
  [0, 4.6, A], [4.6, 9.63, B], [9.63, 14.6, C], [14.6, 23.8, D], [23.8, 28.43, E], [28.43, 36.73, F],
  [36.73, 47.5, G], [47.5, 49.9, Hh], [49.9, 53.1, I], [53.1, 59.3, J], [59.3, 61.97, K], [61.97, 67.0, L],
  [67.0, 75.8, M], [75.8, 78.73, N],
];
