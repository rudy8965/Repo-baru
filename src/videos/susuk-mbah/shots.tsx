import React from 'react';
import { WajahTua } from '../../engine/wajahtua';
import { Backdrop, Bayangan, Cam, Figure, Glow, INK, POSE, Pose, gait, kepalaDi, key, lin } from '../../engine/kit';
import { Angin } from '../../engine/angin';
import { Dinding, JendelaMalam, Lilin, LampuTiang, LabelWaktu, PintuKamar, RumahLimasan, Kabur } from '../../engine/rumah';
import { Kelapa, LatarDesa, PagarBambu, Semak, Tanah } from '../../engine/luar';
import { Teplok, Bed } from '../../engine/props';
import { AngloKemenyan, CerminUkir, Coretan, Gebyok, Kendi, KerisPloncon, Rantang, Sesajen, Susuk, Tungku } from '../../engine/jawa';
import { KursiMakan } from '../../engine/makan';
import type { Shot, ShotFn } from '../../engine/Cerita';
import subs from './subs.json';

// Susuk Mbah. Storyboard: storyboard.md. Luar: angin tenang/mencekam sesuai narasi; dalam ruangan: diam.
// Cahaya hangat terlihat: lampu tiang / teplok / tungku / lilin / anglo.

const L = 1300, KS = 6.2;
const MUDA = 'sarmiMuda' as const, TUA = 'sarmiTua' as const;

const Fokus: React.FC<{ z: number; at: [number, number]; ox?: number; oy?: number; cy?: number; children: React.ReactNode }> = ({ z, at, ox = 0, oy = 0, cy = 820, children }) => {
  const x = at[0] + ox, y = at[1] + oy;
  return <Cam z={z} cx={x} cy={y} dx={540 - x} dy={cy - y}>{children}</Cam>;
};
const kp = (x: number, y: number, s: number, p: Pose, k: Parameters<typeof kepalaDi>[4], d: 1 | -1 = 1) => kepalaDi(x, y, s, p, k, d);

// ---------------------------------------------------------------- latar: desa malam & rumah Mbah Sarmi
const RumahSarmi: React.FC<{ id: string; x?: number; y?: number; s?: number; pintu?: number; jendela?: number; children?: React.ReactNode; pagi?: boolean }> = ({ id, x = 300, y = L, s = 1.25, pintu = 0, jendela = 0, children, pagi }) => (
  <g>
    <RumahLimasan id={id} x={x} y={y} s={s} nyala={0} col={pagi ? '#2a2622' : INK} />
    {/* pintu (kanan) & jendela (kiri) */}
    <rect x={x + 250 * s} y={y - 230 * s} width={90 * s} height={210 * s} fill="#0c0603" />
    {pintu > 0 && <rect x={x + 250 * s} y={y - 230 * s} width={14 * s * pintu} height={210 * s} fill="#d99a54" opacity={0.8} />}
    <rect x={x + 60 * s} y={y - 220 * s} width={120 * s} height={110 * s} fill={jendela > 0 ? '#e2a75e' : '#0c0603'} opacity={jendela > 0 ? 0.35 + 0.6 * jendela : 1} />
    {jendela > 0 && <Glow id={`${id}-jg`} x={x + 120 * s} y={y - 165 * s} r={220 * s} o={0.35 * jendela} />}
    {children}
    <g fill={pagi ? '#2a2622' : INK}>{[0, 1, 2].map((i) => <rect key={i} x={x + 60 * s + i * 40 * s + 18 * s} y={y - 220 * s} width={6 * s} height={110 * s} />)}<rect x={x + 56 * s} y={y - 112 * s} width={128 * s} height={8 * s} /></g>
  </g>
);
const Desa: React.FC<{ t: number; id: string; pan?: number; s?: 'tenang' | 'mencekam' | 'sedang'; suasana?: 'malam' | 'senja' | 'subuh'; children?: React.ReactNode; depan?: boolean; lampu?: boolean }> = ({ t, id, pan = 0, s = 'tenang', suasana = 'malam', children, depan = true, lampu = true }) => (
  <Angin suasana={s}>
    <LatarDesa id={id} t={t} pan={pan} suasana={suasana} />
    {lampu && <LampuTiang id={`${id}-lt`} x={880 - pan * 0.9} y={L} s={1.1} t={t} />}
    {children}
    {depan && <><Semak x={-60} y={L + 40} s={1.4} t={t} seed={3} /><Kelapa x={1060} y={L + 60} s={1.1} t={t} /></>}
    <Tanah y={L + 40} />
  </Angin>
);

// ---------------------------------------------------------------- 1–7: Mbah Sarmi, wajah yang tak menua
const S00: ShotFn = ({ t, id }) => (
  <Cam z={key(t, [[0, 1.12], [5, 1]])} cx={540} cy={900}>
    <Desa t={t} id={id} pan={t * 12}>
      <RumahSarmi id={`${id}-r`} x={260} jendela={0.8} />
    </Desa>
  </Cam>
);
const BERDIRI_ANGGUN: Pose = { ...POSE.berdiri, head: -4, aF: [8, 20], aB: [-4, 12] };
const DiPintu: React.FC<{ t: number; id: string; z: number; at: [number, number]; ox?: number; oy?: number; pose?: Pose; bayangTua?: number }> = ({ t, id, z, at, ox = 0, oy = 0, pose = BERDIRI_ANGGUN, bayangTua = 0 }) => (
  <Angin suasana="diam">
    <Fokus z={z} at={at} ox={ox} oy={oy}>
      <Backdrop id={id} lx={760} ly={640} r={900} floor={L} lantaiTerang={0.6} />
      <Dinding id={`${id}-d`} h={L} pola="anyaman" o={0.4} />
      <Teplok id={`${id}-tp`} x={820} y={620} s={1.1} t={t} />
      {/* bayangan di dinding memperlihatkan wujud tua */}
      {bayangTua > 0 && <g opacity={bayangTua * 0.55}><Kabur id={`${id}-kb`} kuat={6}><Figure kind={TUA} x={300} y={L - 40} s={KS * 1.35} dir={1} pose={{ ...POSE.berdiri, aF: [10, 30] }} col="#0a0402" /></Kabur></g>}
      <Figure kind={MUDA} x={560} y={L} s={KS} dir={1} pose={pose} />
      <rect x={0} y={L} width={1080} height={700} fill={INK} />
    </Fokus>
  </Angin>
);
const S01: ShotFn = ({ t, id }) => <DiPintu t={t} id={id} z={key(t, [[0, 1.2], [1.6, 1.3]])} at={[600, 950]} />;
const S02: ShotFn = ({ t, id }) => <DiPintu t={t} id={id} z={1.4} at={[480, 900]} bayangTua={lin(t, 0.2, 1.4, 0, 1)} />;
const S03: ShotFn = ({ t, id }) => {
  const p: Pose = { ...BERDIRI_ANGGUN, aF: [150 + Math.sin(t * 2) * 6, 140], head: -8 };
  return <DiPintu t={t} id={id} z={2.2} at={kp(560, L, KS, p, MUDA)} ox={20} oy={160} pose={p} />;
};
const S04: ShotFn = ({ t, id }) => <DiPintu t={t} id={id} z={key(t, [[0, 3.2], [3.5, 3.6]])} at={kp(560, L, KS, BERDIRI_ANGGUN, MUDA)} ox={14} oy={10} />;
const Gunjing: React.FC<{ t: number; id: string; z?: number; at?: [number, number] }> = ({ t, id, z = 1.25, at = [560, 1000] }) => (
  <Fokus z={z} at={at}>
    <Desa t={t} id={id} pan={0}>
      {/* pos ronda dengan warga berbisik */}
      <g fill={INK}><path d="M 40 900 L 220 840 L 400 900 Z" /><rect x={60} y={900} width={14} height={400} /><rect x={366} y={900} width={14} height={400} /><rect x={60} y={1150} width={320} height={20} /></g>
      <Glow id={`${id}-pr`} x={220} y={940} r={160} o={0.35} />
      <circle cx={220} cy={930} r={7} fill="#ffe0a0" />
      <Figure kind="petani" x={150} y={1150} s={KS * 0.9} dir={1} pose={{ ...POSE.duduk, lean: 18, head: 10 }} />
      <Figure kind="ibu" x={300} y={L} s={KS * 0.95} dir={-1} pose={{ ...POSE.berdiri, lean: 12, head: 14, aF: [70, 90] }} />
      <Figure kind="kakek" x={420} y={L} s={KS * 0.9} dir={-1} pose={{ ...POSE.berdiri, head: 8 }} />
      <Figure kind={MUDA} x={key(t, [[0, 640], [4, 900]])} y={L} s={KS * 0.95} dir={1} pose={gait(t * 2.6)} />
    </Desa>
  </Fokus>
);
const S05: ShotFn = ({ t, id }) => <Gunjing t={t} id={id} />;
const S06: ShotFn = ({ t, id }) => (
  <Cam z={1.15} cx={540} cy={1000}>
    <Desa t={t} id={id} pan={t * 30} s="sedang">
      <Figure kind={MUDA} x={key(t, [[0, 520], [5, 760]])} y={L} s={KS * 0.8} dir={1} pose={gait(t * 2.4)} opacity={lin(t, 3, 5, 1, 0.3)} />
    </Desa>
  </Cam>
);

// ---------------------------------------------------------------- 8–14: dapur Raka dan Ibu
const RX = 360, IX = 640;
const Dapur: React.FC<{ t: number; id: string; rp?: Pose; ip?: Pose; rdir?: 1 | -1; idir?: 1 | -1; ix?: number; rx?: number; rantang?: boolean }> = ({ t, id, rp = POSE.berdiri, ip = POSE.berdiri, rdir = 1, idir = -1, ix = IX, rx = RX, rantang = false }) => (
  <Angin suasana="diam">
    <Backdrop id={id} lx={860} ly={1150} r={950} floor={L} lantaiTerang={0.7} />
    <Dinding id={`${id}-d`} h={L} pola="anyamanHalus" o={0.45} terang />
    <g fill={INK}><rect x={60} y={700} width={280} height={14} /><rect x={60} y={900} width={280} height={14} /></g>
    <Kendi x={110} y={700} s={0.8} /><Kendi x={220} y={700} s={0.6} />
    <Teplok id={`${id}-tp`} x={520} y={600} s={1} t={t} />
    <Tungku id={`${id}-tk`} x={900} y={L} s={1.2} t={t} />
    <Bayangan id={`${id}-b1`} lampu={{ x: 900, y: 1190 }} lantai={L} di={rx} dinding={1.2}>
      <Figure kind="raka" x={rx} y={L} s={KS} dir={rdir} pose={rp} hold={rantang ? <g transform="translate(0 6) scale(0.11)"><Rantang x={0} y={100} /></g> : null} />
    </Bayangan>
    <Bayangan id={`${id}-b2`} lampu={{ x: 900, y: 1190 }} lantai={L} di={ix} dinding={1.2}>
      <Figure kind="ibu" x={ix} y={L} s={KS} dir={idir} pose={ip} />
    </Bayangan>
    <rect x={0} y={L} width={1080} height={700} fill={INK} />
  </Angin>
);
const kR = (p: Pose, d: 1 | -1 = 1, x = RX) => kp(x, L, KS, p, 'raka', d);
const kI = (p: Pose, d: 1 | -1 = -1, x = IX) => kp(x, L, KS, p, 'ibu', d);
const RAKA_TANYA: Pose = { ...POSE.berdiri, head: -6, aF: [14, 30], aB: [-6, 10] };
const IBU_MASAK: Pose = { ...POSE.berdiri, lean: 10, head: 16, aF: [40, 50], aB: [20, 40] };
const S07: ShotFn = ({ t, id }) => <Cam z={key(t, [[0, 1.05], [3, 1.15]])} cx={540} cy={1000}><Dapur t={t} id={id} rp={RAKA_TANYA} ip={IBU_MASAK} idir={1} /></Cam>;
const IBU_TEGAS: Pose = { ...POSE.berdiri, head: 4, aF: [24, 40], aB: [-4, 10] };
const S08: ShotFn = ({ t, id }) => <Fokus z={2.8} at={kI(IBU_TEGAS)} ox={-30} oy={60}><Dapur t={t} id={id} rp={RAKA_TANYA} ip={IBU_TEGAS} /></Fokus>;
const S09: ShotFn = ({ t, id }) => <Fokus z={3} at={kR(RAKA_TANYA)} ox={30} oy={50}><Dapur t={t} id={id} rp={{ ...RAKA_TANYA, aF: [18, 40] }} ip={IBU_TEGAS} /></Fokus>;
const IBU_BISIK: Pose = { ...POSE.berdiri, lean: 16, head: 14, aF: [40, 110], aB: [10, 20] };
const S10: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 2.1], [3, 2.4]])} at={[(RX + IX) / 2, 900]}><Dapur t={t} id={id} rp={{ ...RAKA_TANYA, head: -10 }} ip={IBU_BISIK} ix={key(t, [[0, IX], [0.8, 560]])} /></Fokus>;
const S11: ShotFn = ({ t, id }) => <Fokus z={3.4} at={kI(IBU_BISIK, -1, 560)} ox={-50} oy={50}><Dapur t={t} id={id} rp={{ ...RAKA_TANYA, head: -10 }} ip={IBU_BISIK} ix={560} /></Fokus>;
const S12: ShotFn = ({ t, id }) => <Fokus z={2.2} at={kR(POSE.berdiri)} ox={40} oy={160}><Dapur t={t} id={id} rp={{ ...POSE.berdiri, head: key(t, [[0, 0], [0.6, 12], [1.2, 0]]), aF: [20, 50], aB: [16, 54] }} ip={IBU_TEGAS} rdir={t > 0.6 ? -1 : 1} /></Fokus>;
const S13: ShotFn = ({ t, id }) => (
  <Cam z={1.2} cx={520} cy={1000}>
    <Dapur t={t} id={id} rp={t > 1.8 ? { ...POSE.membawa, aF: [18, 64] } : RAKA_TANYA} ip={t < 1.8 ? { ...POSE.membawa, aF: [44, 40] } : IBU_TEGAS} rantang={t > 1.8} ix={480} />
    {t < 1.8 && <Rantang x={430} y={1010} s={0.9} />}
  </Cam>
);

// ---------------------------------------------------------------- 15–19: rumah gelap, pintu terbuka sedikit
const JalanMalam: React.FC<{ t: number; id: string; rx: number; lx?: number; z?: number; at?: [number, number]; ox?: number; oy?: number; pintu?: number; rp?: Pose; jendela?: number; s?: 'tenang' | 'mencekam' | 'sedang'; children?: React.ReactNode; depan?: React.ReactNode }> = ({ t, id, rx, lx = 150, z = 1, at = [540, 960], ox = 0, oy = 0, pintu = 0.4, rp, jendela = 0, s = 'mencekam', children, depan }) => (
  <Fokus z={z} at={at} ox={ox} oy={oy}>
    <Desa t={t} id={id} s={s} lampu={false}>
      <RumahSarmi id={`${id}-r`} x={360} pintu={pintu} jendela={jendela} />
      <LampuTiang id={`${id}-lt`} x={lx} y={L} s={1.1} t={t} />
      {children}
      <Bayangan id={`${id}-b`} lampu={{ x: lx + 10, y: 760 }} lantai={L} di={rx}>
        <Figure kind="raka" x={rx} y={L} s={KS * 0.9} dir={1} pose={rp ?? gait(t * 4)} hold={<g transform="translate(0 6) scale(0.11)"><Rantang x={0} y={100} /></g>} />
      </Bayangan>
    </Desa>
    {depan}
  </Fokus>
);
const S14: ShotFn = ({ t, id }) => <JalanMalam t={t} id={id} rx={key(t, [[0, 60], [2.6, 260]])} z={1.1} at={[560, 1000]} />;
const S15: ShotFn = ({ t, id }) => <JalanMalam t={t} id={id} rx={260} z={key(t, [[0, 1.7], [2.6, 2]])} at={[420, L - 300]} rp={POSE.berdiri} pintu={key(t, [[0, 0.4], [2.6, 0.7]])} />;
const RAKA_PANGGIL: Pose = { ...POSE.berdiri, lean: 8, head: -6, aF: [18, 64], aB: [40, 40] };
const S16: ShotFn = ({ t, id }) => <JalanMalam t={t} id={id} rx={640} z={1.9} at={[620, 1080]} rp={RAKA_PANGGIL} pintu={0.5} />;
const S17: ShotFn = ({ t, id }) => <JalanMalam t={t} id={id} rx={640} z={key(t, [[0, 2.4], [3, 2.8]])} at={[360 + 290 * 1.25, 1050]} rp={RAKA_PANGGIL} pintu={key(t, [[0, 0.5], [2.2, 3]])} s="sedang" />;
const S18: ShotFn = ({ t, id }) => <JalanMalam t={t} id={id} rx={key(t, [[0, 640], [1.6, 720]])} z={2} at={[680, 1050]} rp={t < 1.6 ? gait(t * 3) : POSE.berdiri} pintu={3} />;

// ---------------------------------------------------------------- 20–27: ruang tengah, cermin tua
const SX = 620, CX = 830;
const SARMI_RIAS: Pose = { lean: 4, head: -2, aF: [60, 70], aB: [40, 80], lF: [88, 88], lB: [84, 84] };
const RuangTengah: React.FC<{ t: number; id: string; sp?: Pose; sdir?: 1 | -1; rx?: number; rp?: Pose; susukDiPipi?: number; tutup?: number; wajahTua?: number; children?: React.ReactNode }> = ({ t, id, sp = SARMI_RIAS, sdir = 1, rx = 300, rp = { ...POSE.mengintip }, susukDiPipi = 0, wajahTua = 0, children }) => {
  const kepala = kp(SX, L, KS, sp, MUDA, sdir);
  return (
    <Angin suasana="diam">
      <Backdrop id={id} lx={CX} ly={900} r={850} floor={L} bright={0.8} lantaiTerang={0.5} />
      <Gebyok x={-20} y={L} w={1120} h={900} pintu={false} o={0.55} />
      <CerminUkir id={`${id}-c`} x={CX} y={L} s={1} t={t} pantul={
        <g>
          {/* pantulan wajah Mbah di cermin (menghadap kita) */}
          {wajahTua > 0.5
            ? <WajahTua id={`${id}-wt`} x={CX + 6} y={L - 470} s={0.78} t={t} cahaya={-1} />
            : <g transform={`translate(${CX} ${L - 560}) scale(0.55) translate(${-CX} ${-(L - 560)})`}>
                <Figure kind={MUDA} x={CX - 40} y={L + 120} s={KS * 1.4} dir={-1} pose={sp} />
              </g>}
        </g>
      } />
      <Lilin id={`${id}-l`} x={CX - 160} y={L - 330} s={0.55} t={t} tinggi={160} />
      <Bayangan id={`${id}-b`} lampu={{ x: CX - 160, y: L - 430 }} lantai={L} di={SX} dinding={1.3}>
        <g>
          <rect x={SX - 50} y={L - 150} width={110} height={18} fill={INK} /><rect x={SX - 40} y={L - 132} width={14} height={132} fill={INK} /><rect x={SX + 36} y={L - 132} width={14} height={132} fill={INK} />
          <Figure kind={MUDA} x={SX} y={L} s={KS} dir={sdir} pose={sp} />
        </g>
      </Bayangan>
      {susukDiPipi > 0 && <Susuk id={`${id}-s`} x={kepala[0] + sdir * 30} y={kepala[1] + 18 - susukDiPipi * 30} s={0.55} pendar={susukDiPipi * 0.6} />}
      {/* ambang pintu kiri tempat Raka mengintip */}
      <PintuKamar x={0} y={L} w={230} h={760} />
      <Figure kind="raka" x={rx} y={L} s={KS} dir={1} pose={rp} />
      <rect x={0} y={L} width={1080} height={700} fill={INK} />
      {children}
    </Angin>
  );
};
const S19: ShotFn = ({ t, id }) => <Cam z={key(t, [[0, 1.05], [4, 1.15]])} cx={600} cy={980}><RuangTengah t={t} id={id} rx={key(t, [[0, 160], [1.6, 300]])} rp={t < 1.6 ? gait(t * 3) : POSE.berdiri} /></Cam>;
const S20: ShotFn = ({ t, id }) => <Fokus z={2.6} at={kp(300, L, KS, POSE.mengintip, 'raka')} ox={60} oy={60}><RuangTengah t={t} id={id} rp={{ ...POSE.mengintip, head: 20 }} /></Fokus>;
const CABUT: Pose = { ...SARMI_RIAS, aF: [150, 150], head: -6 };
const S21: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 2.2], [4, 2.8]])} at={[CX - 80, L - 560]}><RuangTengah t={t} id={id} sp={CABUT} susukDiPipi={lin(t, 1, 3, 0, 1)} /></Fokus>;
const S22: ShotFn = ({ t, id }) => <Fokus z={3.2} at={kp(300, L, KS, POSE.takut, 'raka')} ox={50} oy={50}><RuangTengah t={t} id={id} sp={CABUT} rp={POSE.takut} susukDiPipi={1} /></Fokus>;
const S23: ShotFn = ({ t, id }) => {
  const g = t < 0.5 ? Math.sin(t * 90) * 14 : 0;
  const p: Pose = { ...SARMI_RIAS, lean: -6, head: -10, aF: [120, 30] };
  return (
    <g transform={`translate(${g} 0)`}>
      <Fokus z={2.6} at={kp(SX, L, KS, p, MUDA, -1)} ox={60} oy={60}><RuangTengah t={t} id={id} sp={p} sdir={-1} rp={POSE.kaget} wajahTua={1} /></Fokus>
      <rect width={1080} height={1920} fill="#ffe8d0" opacity={t < 0.12 ? 0.6 : 0} />
    </g>
  );
};
const TUTUP: Pose = { ...SARMI_RIAS, lean: 18, head: 28, aF: [140, 150], aB: [130, 150] };
const S24: ShotFn = ({ t, id }) => <Fokus z={2.4} at={kp(SX, L, KS, TUTUP, MUDA, -1)} ox={40} oy={80}><RuangTengah t={t} id={id} sp={TUTUP} sdir={-1} rp={POSE.takut} /></Fokus>;
const SENYUM: Pose = { ...SARMI_RIAS, head: -4, aF: [30, 60], aB: [24, 64] };
const S25: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 3], [2.5, 3.5]])} at={kp(SX, L, KS, SENYUM, MUDA, -1)} ox={-10} oy={20}><RuangTengah t={t} id={id} sp={SENYUM} sdir={-1} rp={POSE.takut} /></Fokus>;
const S26: ShotFn = ({ t, id }) => <Fokus z={1.6} at={[380, 980]}><RuangTengah t={t} id={id} sp={{ ...SENYUM, aF: [90, 10] }} sdir={-1} rp={POSE.takut} /></Fokus>;

// ---------------------------------------------------------------- 28–29: mimpi buruk, tawa di luar jendela
const Kamar: React.FC<{ t: number; id: string; sosok?: number; gelisah?: boolean }> = ({ t, id, sosok = 0, gelisah = true }) => (
  <Angin suasana="mencekam">
    <Backdrop id={id} lx={720} ly={640} r={900} floor={L} tone="bulan" bright={0.7} />
    <Dinding id={`${id}-d`} h={L} pola="anyaman" o={0.5} />
    <JendelaMalam id={`${id}-j`} x={720} y={560} w={300} h={340} t={t} sinar={0.9} teralis={3} bulan tengah={false} />
    {sosok > 0 && <g opacity={sosok}><defs><clipPath id={`${id}-jk`}><rect x={720} y={560} width={300} height={340} /></clipPath></defs><g clipPath={`url(#${id}-jk)`}><Figure kind={MUDA} x={880} y={1120} s={KS * 0.75} dir={-1} pose={{ ...POSE.berdiri, head: 6 }} col="#08060a" /></g></g>}
    <Bed x={120} y={L} w={560} />
    <Figure kind="raka" x={420 + (gelisah ? Math.sin(t * 2) * 10 : 0)} y={L - 180} s={KS} dir={-1} rot={-90 + (gelisah ? Math.sin(t * 2.4) * 4 : 0)} pose={{ ...POSE.berdiri, aF: [60 + Math.sin(t * 3) * 20, 60] }} />
    <rect x={0} y={L} width={1080} height={700} fill={INK} />
  </Angin>
);
const S27: ShotFn = ({ t, id }) => <Cam z={key(t, [[0, 1.1], [4, 1.25]])} cx={480} cy={1050}><Kamar t={t} id={id} /></Cam>;
const S28: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 1.6], [5, 2.1]])} at={[760, 760]}><Kamar t={t} id={id} sosok={lin(t, 0.8, 2.6, 0, 1)} gelisah={false} /></Fokus>;

// ---------------------------------------------------------------- 30–35: tetangga di pagar
const TX = 690, RX2 = 380;
const Pagar: React.FC<{ t: number; id: string; tp?: Pose; rp?: Pose }> = ({ t, id, tp = { ...POSE.berdiri, head: 10, aF: [50, 50] }, rp = POSE.berdiri }) => (
  <Angin suasana="tenang">
    <LatarDesa id={id} t={t} suasana="senja" />
    <Bayangan id={`${id}-b1`} lampu={{ x: 1200, y: 900 }} lantai={L} di={RX2}><Figure kind="raka" x={RX2} y={L} s={KS} dir={1} pose={rp} /></Bayangan>
    <Bayangan id={`${id}-b2`} lampu={{ x: 1200, y: 900 }} lantai={L} di={TX}><Figure kind="tetangga" x={TX} y={L} s={KS} dir={-1} pose={tp} /></Bayangan>
    <PagarBambu x={560} y={L} w={520} s={2.4} />
    <Tanah y={L} />
  </Angin>
);
const kT = (p: Pose) => kp(TX, L, KS, p, 'tetangga', -1);
const kR2 = (p: Pose) => kp(RX2, L, KS, p, 'raka', 1);
const TET_TAKUT: Pose = { ...POSE.berdiri, head: 6, lean: -4, aF: [30, 70], aB: [20, 60] };
const TET_BISIK: Pose = { ...POSE.berdiri, lean: 14, head: 14, aF: [40, 110], aB: [10, 20] };
const S29: ShotFn = ({ t, id }) => <Cam z={key(t, [[0, 1.05], [4, 1.15]])} cx={540} cy={1000}><Pagar t={t} id={id} rp={gait(t * 3)} /></Cam>;
const S30: ShotFn = ({ t, id }) => <Fokus z={2.8} at={kT(TET_TAKUT)} ox={-30} oy={60}><Pagar t={t} id={id} tp={TET_TAKUT} /></Fokus>;
const S31: ShotFn = ({ t, id }) => <Fokus z={3} at={kR2(POSE.berdiri)} ox={30} oy={60}><Pagar t={t} id={id} tp={TET_TAKUT} /></Fokus>;
const S32: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 2], [4, 2.4]])} at={[(TX + RX2) / 2, 900]}><Pagar t={t} id={id} tp={TET_BISIK} rp={{ ...POSE.berdiri, lean: 8 }} /></Fokus>;
const S33: ShotFn = ({ t, id }) => <Fokus z={3.2} at={kR2(POSE.berdiri)} ox={30} oy={50}><Pagar t={t} id={id} tp={TET_BISIK} rp={{ ...POSE.berdiri, head: -6 }} /></Fokus>;
const S34: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 3], [5, 3.6]])} at={kT(TET_BISIK)} ox={-30} oy={50}><Pagar t={t} id={id} tp={TET_BISIK} /></Fokus>;

// ---------------------------------------------------------------- 36–40: rumah dukun
const DX = 700, RX3 = 300;
const DUKUN: Pose = { ...POSE.bersila, lean: 10, head: 10, aF: [24, 50], aB: [20, 54] };
const RumahDukun: React.FC<{ t: number; id: string; dp?: Pose; rp?: Pose }> = ({ t, id, dp = DUKUN, rp = { ...POSE.bersila, head: 4, aF: [20, 50], aB: [16, 54] } }) => (
  <Angin suasana="diam">
    <Backdrop id={id} lx={520} ly={1150} r={850} floor={L} tone="night" lantaiTerang={0.6} />
    <Dinding id={`${id}-d`} h={L} pola="kotak" o={0.5} />
    <KerisPloncon x={920} y={940} s={1.2} />
    <g fill={INK}><rect x={820} y={940} width={220} height={14} /></g>
    <AngloKemenyan id={`${id}-an`} x={500} y={L} s={1.1} t={t} />
    <Sesajen x={500} y={L - 4} s={0.0001} t={t} />
    <Sesajen x={860} y={L} s={0.9} t={t} />
    <Bayangan id={`${id}-b1`} lampu={{ x: 500, y: 1220 }} lantai={L} di={DX} dinding={1.4}><Figure kind="dukun" x={DX} y={L} s={KS} dir={-1} pose={dp} /></Bayangan>
    <Bayangan id={`${id}-b2`} lampu={{ x: 500, y: 1220 }} lantai={L} di={RX3} dinding={1.4}><Figure kind="raka" x={RX3} y={L} s={KS} dir={1} pose={rp} /></Bayangan>
    <rect x={0} y={L} width={1080} height={700} fill={INK} />
  </Angin>
);
const S35: ShotFn = ({ t, id }) => <Cam z={key(t, [[0, 1.05], [5, 1.2]])} cx={540} cy={1020}><RumahDukun t={t} id={id} /></Cam>;
const RAKA_SILA: Pose = { ...POSE.bersila, head: -2, aF: [20, 50], aB: [16, 54] };
const S36: ShotFn = ({ t, id }) => <Fokus z={2.6} at={kp(RX3, L, KS, RAKA_SILA, 'raka')} ox={60} oy={60}><RumahDukun t={t} id={id} rp={RAKA_SILA} /></Fokus>;
const S37: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 2.8], [5, 3.3]])} at={kp(DX, L, KS, DUKUN, 'dukun', -1)} ox={-40} oy={50}><RumahDukun t={t} id={id} rp={RAKA_SILA} /></Fokus>;
const S38: ShotFn = ({ t, id }) => <Fokus z={3.2} at={kp(RX3, L, KS, { ...RAKA_SILA, lean: 0 }, 'raka')} ox={30} oy={40}><RumahDukun t={t} id={id} rp={{ ...RAKA_SILA, lean: 0, head: 4, aF: [30, 70] }} /></Fokus>;
const S39: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 3.8], [4, 4.6]])} at={kp(DX, L, KS, { ...DUKUN, head: 16 }, 'dukun', -1)} ox={-10} oy={20}><RumahDukun t={t} id={id} dp={{ ...DUKUN, head: 16 }} rp={RAKA_SILA} /></Fokus>;

// ---------------------------------------------------------------- 41–50: perempuan tua di jendela
const JX = 360 + 120 * 1.25, JY = L - 110 * 1.25; // tepi bawah jendela rumah Sarmi
const WJ: [number, number] = [512, 1088]; // tengah wajah perempuan tua di jendela
const DiJendela: React.FC<{ t: number; id: string; z: number; at: [number, number]; ox?: number; oy?: number; rx?: number; rp?: Pose; tangan?: number; susuk?: number; nangis?: boolean }> = ({ t, id, z, at, ox = 0, oy = 0, rx = 820, rp = POSE.berdiri, tangan = 0, susuk = 0, nangis = false }) => (
  <JalanMalam t={t} id={id} rx={rx} lx={rx > 700 ? 1000 : 150} z={z} at={at} ox={ox} oy={oy} rp={{ ...rp }} pintu={0} jendela={1} s="mencekam" depan={<>
    <defs><clipPath id={`${id}-jc`}><rect x={360 + 60 * 1.25} y={L - 220 * 1.25} width={120 * 1.25} height={110 * 1.25} /></clipPath></defs>
    <g clipPath={`url(#${id}-jc)`}>
      <WajahTua id={`${id}-wt`} x={512} y={1120} s={0.42} t={t} cahaya={1} gelap={0.3} tangan={tangan} susuk={susuk} tunduk={nangis ? 1 : 0} />
    </g>
  </>} />
);
const S40: ShotFn = ({ t, id }) => <JalanMalam t={t} id={id} rx={key(t, [[0, 40], [4, 300]])} z={1.15} at={[560, 1020]} jendela={1} />;
const S41: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={key(t, [[0, 1.8], [4, 2.3]])} at={[JX, JY - 60]} rx={760} />;
const S42: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={6} at={WJ} ox={10} oy={14} rx={760} />;
const S43: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={5.4} at={WJ} ox={-20} oy={-6} rx={760} />;
const S44: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={key(t, [[0, 7], [2.5, 8]])} at={WJ} ox={6} oy={6} rx={760} />;
const S45: ShotFn = ({ t, id }) => <JalanMalam t={t} id={id} rx={760} lx={1000} z={3} at={kp(760, L, KS * 0.9, POSE.takut, 'raka')} ox={20} oy={60} rp={POSE.takut} pintu={0} jendela={1} />;
const S46: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={key(t, [[0, 2.4], [3, 3]])} at={[JX + 120, JY - 40]} rx={760} rp={POSE.takut} />;
const S47: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={4.4} at={[JX + 20, JY - 20]} rx={760} rp={POSE.takut} tangan={lin(t, 0.3, 2, 0, 1)} />;
const S48: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={7} at={[540, 1105]} rx={760} rp={POSE.takut} tangan={1} susuk={1} />;
const S49: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={key(t, [[0, 5], [4, 5.8]])} at={WJ} ox={10} oy={30} rx={760} rp={POSE.takut} nangis />;

// ---------------------------------------------------------------- 51–56: pagi, rumah kosong
const Kosong: React.FC<{ t: number; id: string; children?: React.ReactNode; coret?: number }> = ({ t, id, children, coret = 1 }) => (
  <Angin suasana="diam">
    <Backdrop id={id} lx={120} ly={560} r={1000} floor={L} lantaiTerang={0.5} />
    <Gebyok x={-20} y={L} w={1120} h={900} pintu={false} o={0.45} />
    {/* jendela pagi di kiri: satu-satunya sumber cahaya, berkas sinar jatuh ke lantai */}
    <defs><linearGradient id={`${id}-sb`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4d9a4" stopOpacity={0.35} /><stop offset="1" stopColor="#f4d9a4" stopOpacity={0} /></linearGradient></defs>
    <rect x={40} y={420} width={170} height={300} fill="#f2dcae" />
    <g fill={INK}><rect x={34} y={414} width={182} height={12} /><rect x={34} y={714} width={182} height={14} /><rect x={119} y={420} width={10} height={300} /><rect x={40} y={560} width={170} height={8} /></g>
    <path d={`M 40 420 L 210 420 L 900 ${L} L 300 ${L} Z`} fill={`url(#${id}-sb)`} />
    {/* bekas cermin: bidang dinding lebih terang berbentuk oval */}
    <ellipse cx={CX} cy={L - 560} rx={150} ry={195} fill="#cfc6b4" opacity={0.18} />
    <g fill={INK}><rect x={560} y={L - 280} width={420} height={22} /><rect x={580} y={L - 258} width={20} height={258} /><rect x={940} y={L - 258} width={20} height={258} /></g>
    <Susuk id={`${id}-su`} x={770} y={L - 288} s={1.4} />
    <Coretan x={640} y={455} baris={['JANGAN BIARKAN DIA', 'MENEMUKAN', 'WAJAH BARUNYA']} s={0.62} o={coret} />
    {children}
    <rect x={0} y={L} width={1080} height={700} fill={INK} />
  </Angin>
);
const S50: ShotFn = ({ t, id }) => (
  <Desa t={t} id={id} suasana="subuh" s="tenang" lampu={false}>
    <Cam z={key(t, [[0, 1], [4, 1.1]])} cx={540} cy={1000}><RumahSarmi id={`${id}-r`} x={300} pintu={3} pagi /></Cam>
  </Desa>
);
const S51: ShotFn = ({ t, id }) => <Cam z={key(t, [[0, 1], [2, 1.08]])} cx={540} cy={1000}><Kosong t={t} id={id} coret={0} /></Cam>;
const S52: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 1.9], [2, 2.2]])} at={[CX, L - 560]}><Kosong t={t} id={id} coret={0} /></Fokus>;
const S53: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 4], [3, 5]])} at={[770, L - 300]}><Kosong t={t} id={id} /></Fokus>;
const S54: ShotFn = ({ t, id }) => <Cam z={1.25} cx={540} cy={800} dx={key(t, [[0, -150], [2, 0]])}><Kosong t={t} id={id} /></Cam>;
const S55: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 1.9], [3, 2.1]])} at={[640, 500]}><Kosong t={t} id={id} /></Fokus>;

// ---------------------------------------------------------------- 57–61: perempuan muda tanpa bayangan
const LX = 540;
const JalanDesa: React.FC<{ t: number; id: string; mx: number; z?: number; at?: [number, number]; senyum?: boolean }> = ({ t, id, mx, z = 1, at = [540, 980] }) => (
  <Fokus z={z} at={at}>
    <Desa t={t} id={id} s="mencekam" lampu={false}>
      <LampuTiang id={`${id}-lt`} x={LX} y={L} s={1.3} t={t} />
      <Bayangan id={`${id}-b1`} lampu={{ x: LX, y: 700 }} lantai={L} di={200}><Figure kind="petani" x={200} y={L} s={KS * 0.85} dir={1} pose={{ ...POSE.berdiri, head: 6 }} /></Bayangan>
      <Bayangan id={`${id}-b2`} lampu={{ x: LX, y: 700 }} lantai={L} di={300}><Figure kind="pemuda" x={300} y={L} s={KS * 0.9} dir={1} pose={{ ...POSE.berdiri, lean: -4 }} /></Bayangan>
      {/* perempuan muda: tanpa <Bayangan> — tidak ada bayangan di tanah */}
      <Figure kind={MUDA} x={mx} y={L} s={KS} dir={-1} pose={gait(t * 2.2)} />
    </Desa>
  </Fokus>
);
const S56: ShotFn = ({ t, id }) => <JalanDesa t={t} id={id} mx={key(t, [[0, 1000], [6, 760]])} z={1.05} />;
const S57: ShotFn = ({ t, id }) => <g><JalanDesa t={t} id={id} mx={key(t, [[0, 760], [2, 700]])} z={1.2} at={[560, 1000]} /><LabelWaktu teks="TENGAH MALAM" o={lin(t, 0.2, 0.8, 0, 0.9)} /></g>;
const S58: ShotFn = ({ t, id }) => <JalanDesa t={t} id={id} mx={680} z={4} at={kp(680, L, KS, gait(0), MUDA, -1)} />;
const S59: ShotFn = ({ t, id }) => <JalanDesa t={t} id={id} mx={key(t, [[0, 680], [2, 640]])} z={4.6} at={kp(660, L, KS, gait(0), MUDA, -1)} />;
const S60: ShotFn = ({ t, id }) => (
  <g>
    <Fokus z={key(t, [[0, 1.6], [4, 1.3]])} at={[560, 1180]}>
      <JalanDesa t={t} id={id} mx={key(t, [[0, 640], [5, 520]])} />
    </Fokus>
    <rect width={1080} height={1920} fill="#000" opacity={lin(t, 2.6, 4.2, 0, 1)} />
  </g>
);

// ---------------------------------------------------------------- jadwal: satu adegan per subtitle
const DAFTAR: ShotFn[] = [S00, S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59, S60];
const SB = subs as [number, number, string][];
export const DURASI = Math.round((SB[SB.length - 1][1] + 1.2) * 100) / 100;
export const BATAS = [0, ...SB.slice(1).map((s, i) => Math.round(((SB[i][1] + s[0]) / 2) * 100) / 100), DURASI];
export const SHOTS: Shot[] = DAFTAR.map((S, i) => [BATAS[i], BATAS[i + 1], S]);
void Glow; void KursiMakan;
