import React from 'react';
import { WajahTua } from '../../engine/wajahtua';
import { WajahMuda } from '../../engine/wajahmuda';
import { Backdrop, Bayangan, Cam, Figure, Glow, INK, POSE, Pose, berjalan, gait, kepalaDi, key, lin } from '../../engine/kit';
import { Angin } from '../../engine/angin';
import { Dinding, JendelaMalam, Lilin, LabelWaktu, PintuKamar, RumahLimasan, Kabur } from '../../engine/rumah';
import { Kelapa, LatarDesa, PagarBambu, Semak, Tanah } from '../../engine/luar';
import { Teplok, Bed } from '../../engine/props';
import { AngloKemenyan, CerminUkir, Coretan, Gebyok, Kendi, KerisPloncon, LampuJalan, Rantang, Sesajen, Susuk, Tungku } from '../../engine/jawa';
import { KursiMakan, Tongkat } from '../../engine/makan';
import type { Shot, ShotFn } from '../../engine/Cerita';
import { Berkas, Debu, Depan, KabutTanah } from '../../engine/suasana';
import { Gardu, KainGantung, Tekstur, hidup } from '../../engine/hidup';
import { TepiCahaya } from '../../engine/kit';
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
    <RumahLimasan id={id} x={x} y={y} s={s} nyala={0} col={pagi ? '#2a2622' : '#24190f'} />
    {/* pintu (kanan) & jendela (kiri) */}
    <rect x={x + 250 * s} y={y - 230 * s} width={90 * s} height={210 * s} fill="#0c0603" />
    {pintu > 0 && <rect x={x + 250 * s} y={y - 230 * s} width={14 * s * pintu} height={210 * s} fill="#d99a54" opacity={0.8} />}
    <rect x={x + 60 * s} y={y - 220 * s} width={120 * s} height={110 * s} fill={jendela > 0 ? '#e2a75e' : '#0c0603'} opacity={jendela > 0 ? 0.35 + 0.6 * jendela : 1} />
    {jendela > 0 && <Glow id={`${id}-jg`} x={x + 120 * s} y={y - 165 * s} r={220 * s} o={0.35 * jendela} />}
    {children}
    <g fill={pagi ? '#2a2622' : INK}>{[0, 1, 2].map((i) => <rect key={i} x={x + 60 * s + i * 40 * s + 18 * s} y={y - 220 * s} width={6 * s} height={110 * s} />)}<rect x={x + 56 * s} y={y - 112 * s} width={128 * s} height={8 * s} /></g>
  </g>
);
// geser = kamera bergeser ke samping: latar jauh bergerak lambat, tengah sedang, latar depan cepat (paralaks)
const Desa: React.FC<{ t: number; id: string; pan?: number; geser?: number; s?: 'tenang' | 'mencekam' | 'sedang'; suasana?: 'malam' | 'senja' | 'subuh'; children?: React.ReactNode; depan?: boolean; lampu?: boolean }> = ({ t, id, pan = 0, geser = t * 5, s = 'tenang', suasana = 'malam', children, depan = true, lampu = true }) => (
  <Angin suasana={s}>
    <LatarDesa id={id} t={t} pan={pan + geser * 0.4} suasana={suasana} />
    <g transform={`translate(${-geser} 0)`}>
      {lampu && <LampuJalan id={`${id}-lt`} x={880 - pan * 0.9} y={L} s={1} t={t} arah={-1} />}
      {children}
    </g>
    <KabutTanah id={`${id}-kt`} y={L + 30} t={t} o={suasana === 'malam' ? 0.16 : 0.1} />
    <g transform={`translate(${-geser * 1.8} 0)`}>
      {depan && <><Semak x={-60} y={L + 40} s={1.4} t={t} seed={3} /><Kelapa x={1060} y={L + 60} s={1.1} t={t} /></>}
    </g>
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
const DiPintu: React.FC<{ t: number; id: string; z: number; at: [number, number]; ox?: number; oy?: number; pose?: Pose; bayangTua?: number; children?: React.ReactNode }> = ({ t, id, z, at, ox = 0, oy = 0, pose = BERDIRI_ANGGUN, bayangTua = 0, children }) => (
  <Angin suasana="diam">
    <Fokus z={z} at={at} ox={ox} oy={oy}>
      <Backdrop id={id} lx={760} ly={640} r={900} floor={L} lantaiTerang={0.6} />
      <Dinding id={`${id}-d`} h={L} pola="anyaman" o={0.4} />
      <Tekstur id={`${id}-tx`} h={L} jenis="bambu" seed={3} o={0.45} />
      <Teplok id={`${id}-tp`} x={820} y={620} s={1.1} t={t} />
      <Debu cx={800} cy={600} r={300} t={t} n={30} seed={5} />
      {/* bayangan di dinding memperlihatkan wujud tua */}
      {bayangTua > 0 && <g opacity={bayangTua * 0.55}><Kabur id={`${id}-kb`} kuat={6}><Figure kind={TUA} x={300} y={L - 40} s={KS * 1.35} dir={1} pose={hidup({ ...POSE.berdiri, aF: [10, 30] }, t, 11)} col="#0a0402" /></Kabur></g>}
      <TepiCahaya id={`${id}-tc`} lampu={{ x: 820, y: 560 }} pusat={[560, L - 220]}><Figure kind={MUDA} x={560} y={L} s={KS} dir={1} pose={hidup(pose, t, 12)} /></TepiCahaya>
      <rect x={0} y={L} width={1080} height={700} fill={INK} />
      <Depan id={`${id}-dp`} jenis="kusen" x={-30} y={0} kabur={10} />
      {children}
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
// warga desa: rupa baru khusus video ini (tidak mengubah preset lama)
const WARGA_PECI = { badan: 'laki', rambut: 'peci', bawah: 'celana', atasan: 'kemeja', gemuk: 1.0 } as const;
const WARGA_KAOS = { badan: 'laki', rambut: 'pendek', bawah: 'celana', atasan: 'kaos', gemuk: 0.95, tinggi: 0.98 } as const;
const WARGA_KERUDUNG = { badan: 'perempuan', rambut: 'kerudung', bawah: 'kain', atasan: 'kebaya', gemuk: 1.1, tinggi: 0.95 } as const;
const Gunjing: React.FC<{ t: number; id: string; z?: number; at?: [number, number] }> = ({ t, id, z = 1.25, at = [560, 1000] }) => {
  const w = berjalan(t, [[0, 760], [4, 1120]], KS, MUDA, { terus: true });
  const lirik = Math.max(-18, Math.min(0, (300 - w.x) / 30)); // kepala warga ikut melirik saat ia lewat
  return (
    <Fokus z={z} at={at}>
      <Desa t={t} id={id} pan={0} geser={z > 1.6 ? 0 : t * 4} lampu={false}>
        <Gardu id={`${id}-gd`} x={320} y={L} s={1.25} t={t} />
        <Bayangan id={`${id}-b`} lampu={{ x: 370, y: L - 370 }} lantai={L} di={330}>
          <g>
            <Figure kind={WARGA_PECI} x={150} y={L - 12} s={KS * 0.9} dir={1} pose={hidup({ ...POSE.duduk, lean: 14, head: 10 + lirik * -0.3, aF: [34, 70], aB: [24, 60] }, t, 1)} />
            <Figure kind={WARGA_KERUDUNG} x={340} y={L} s={KS * 0.92} dir={-1} pose={hidup({ ...POSE.berdiri, lean: 18, head: 18 + lirik * 0.4, aF: [40, 110], aB: [10, 20] }, t, 3)} />
            <Figure kind={WARGA_KAOS} x={590} y={L} s={KS * 0.95} dir={-1} pose={hidup({ ...POSE.berdiri, head: 6 + lirik * 0.6, aF: [12, 30], aB: [6, 20] }, t, 2)} />
          </g>
        </Bayangan>
        <Figure kind={MUDA} x={w.x} y={L + 30} s={KS * 1.05} dir={1} pose={hidup(w.pose, t, 4, 0.5)} />
      </Desa>
    </Fokus>
  );
};
const S05: ShotFn = ({ t, id }) => <Gunjing t={t} id={id} />;
const S06: ShotFn = ({ t, id }) => (
  <Cam z={1.15} cx={540} cy={1000}>
    <Desa t={t} id={id} pan={t * 30} s="sedang">
      {(() => { const w = berjalan(t, [[0, 520], [5, 760]], KS * 0.8, MUDA, { terus: true }); return <Figure kind={MUDA} x={w.x} y={L} s={KS * 0.8} dir={1} pose={hidup(w.pose, t, 13)} opacity={lin(t, 3, 5, 1, 0.3)} />; })()}
    </Desa>
  </Cam>
);

// ---------------------------------------------------------------- 8–14: dapur Raka dan Ibu
const RX = 360, IX = 640;
const Dapur: React.FC<{ t: number; id: string; rp?: Pose; ip?: Pose; rdir?: 1 | -1; idir?: 1 | -1; ix?: number; rx?: number; rantang?: boolean }> = ({ t, id, rp = POSE.berdiri, ip = POSE.berdiri, rdir = 1, idir = -1, ix = IX, rx = RX, rantang = false }) => (
  <Angin suasana="diam">
    <Backdrop id={id} lx={860} ly={1150} r={950} floor={L} lantaiTerang={0.7} />
    <Dinding id={`${id}-d`} h={L} pola="anyamanHalus" o={0.45} terang />
    <Tekstur id={`${id}-tx`} h={L} jenis="bambu" seed={4} o={0.45} />
    <g fill={INK}><rect x={60} y={700} width={280} height={14} /><rect x={60} y={900} width={280} height={14} /></g>
    <Kendi x={110} y={700} s={0.8} /><Kendi x={220} y={700} s={0.6} />
    <Teplok id={`${id}-tp`} x={520} y={600} s={1} t={t} />
    <Tungku id={`${id}-tk`} x={900} y={L} s={1.2} t={t} />
    <Debu cx={720} cy={1000} r={340} t={t} n={34} seed={8} />
    <Bayangan id={`${id}-b1`} lampu={{ x: 900, y: 1190 }} lantai={L} di={rx} dinding={1.2}>
      <Figure kind="raka" x={rx} y={L} s={KS} dir={rdir} pose={hidup(rp, t, 14)} hold={rantang ? <g transform="translate(0 6) scale(0.11)"><Rantang x={0} y={100} /></g> : null} />
    </Bayangan>
    <Bayangan id={`${id}-b2`} lampu={{ x: 900, y: 1190 }} lantai={L} di={ix} dinding={1.2}>
      <Figure kind="ibu" x={ix} y={L} s={KS} dir={idir} pose={hidup(ip, t, 15)} />
    </Bayangan>
    <rect x={0} y={L} width={1080} height={700} fill={INK} />
    <Depan id={`${id}-dp`} jenis="kusen" x={1100} y={0} kabur={10} />
  </Angin>
);
const kR = (p: Pose, d: 1 | -1 = 1, x = RX) => kp(x, L, KS, p, 'raka', d);
const kI = (p: Pose, d: 1 | -1 = -1, x = IX) => kp(x, L, KS, p, 'ibu', d);
const RAKA_TANYA: Pose = { ...POSE.berdiri, head: -6, aF: [14, 30], aB: [-6, 10] };
const IBU_MASAK: Pose = { ...POSE.berdiri, lean: 10, head: 16, aF: [40, 50], aB: [20, 40] };
const S07: ShotFn = ({ t, id }) => <Cam z={key(t, [[0, 1.05], [3, 1.15]])} cx={540} cy={1000}><Dapur t={t} id={id} rp={RAKA_TANYA} ip={IBU_MASAK} idir={1} /></Cam>;
const IBU_TEGAS: Pose = { ...POSE.berdiri, head: 4, aF: [24, 40], aB: [-4, 10] };
const S08: ShotFn = ({ t, id }) => <g><Fokus z={2.8} at={kI(IBU_TEGAS)} ox={-30} oy={60}><Dapur t={t} id={id} rp={RAKA_TANYA} ip={IBU_TEGAS} /></Fokus><Depan id={`${id}-ots`} jenis="bahu" x={40} y={1340} s={1} kabur={14} /></g>;
const S09: ShotFn = ({ t, id }) => <g><Fokus z={3} at={kR(RAKA_TANYA)} ox={30} oy={50}><Dapur t={t} id={id} rp={{ ...RAKA_TANYA, aF: [18, 40] }} ip={IBU_TEGAS} /></Fokus><Depan id={`${id}-ots`} jenis="bahu" x={1060} y={1340} s={1} kabur={14} /></g>;
const IBU_BISIK: Pose = { ...POSE.berdiri, lean: 16, head: 14, aF: [40, 110], aB: [10, 20] };
const S10: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 2.1], [3, 2.4]])} at={[(RX + IX) / 2, 900]}><Dapur t={t} id={id} rp={{ ...RAKA_TANYA, head: -10 }} ip={IBU_BISIK} ix={key(t, [[0, IX], [0.8, 560]])} /></Fokus>;
const S11: ShotFn = ({ t, id }) => <g><Fokus z={3.4} at={kI(IBU_BISIK, -1, 560)} ox={-50} oy={50}><Dapur t={t} id={id} rp={{ ...RAKA_TANYA, head: -10 }} ip={IBU_BISIK} ix={560} /></Fokus><Depan id={`${id}-ots`} jenis="bahu" x={40} y={1340} s={1} kabur={14} /></g>;
const S12: ShotFn = ({ t, id }) => <Fokus z={2.2} at={kR(POSE.berdiri)} ox={40} oy={160}><Dapur t={t} id={id} rp={{ ...POSE.berdiri, head: key(t, [[0, 0], [0.6, 12], [1.2, 0]]), aF: [20, 50], aB: [16, 54] }} ip={IBU_TEGAS} rdir={t > 0.6 ? -1 : 1} /></Fokus>;
const S13: ShotFn = ({ t, id }) => (
  <Cam z={1.2} cx={520} cy={1000}>
    <Dapur t={t} id={id} rp={t > 1.8 ? { ...POSE.membawa, aF: [18, 64] } : RAKA_TANYA} ip={t < 1.8 ? { ...POSE.membawa, aF: [44, 40] } : IBU_TEGAS} rantang={t > 1.8} ix={480} />
    {t < 1.8 && <Rantang x={430} y={1010} s={0.9} />}
  </Cam>
);

// ---------------------------------------------------------------- 15–19: rumah gelap, pintu terbuka sedikit
const JalanMalam: React.FC<{ t: number; id: string; rx: number; lx?: number; z?: number; at?: [number, number]; ox?: number; oy?: number; pintu?: number; rp?: Pose; jendela?: number; s?: 'tenang' | 'mencekam' | 'sedang'; children?: React.ReactNode; depan?: React.ReactNode; rs?: number; masuk?: number }> = ({ t, id, rx, rs = KS * 0.6, masuk = 1, lx = 150, z = 1, at = [540, 960], ox = 0, oy = 0, pintu = 0.4, rp, jendela = 0, s = 'mencekam', children, depan }) => (
  <Fokus z={z} at={at} ox={ox} oy={oy}>
    <Desa t={t} id={id} s={s} geser={z > 1.6 || depan ? 0 : t * 5} lampu={false} depan={false}>
      <RumahSarmi id={`${id}-r`} x={360} pintu={pintu} jendela={jendela} />
      <LampuJalan id={`${id}-lt`} x={lx} y={L} s={1} t={t} arah={lx > 540 ? -1 : 1} />
      {children}
      <g opacity={masuk}><Bayangan id={`${id}-b`} lampu={{ x: lx + (lx > 540 ? -46 : 46), y: L - 500 }} lantai={L} di={rx}>
        <Figure kind="raka" x={rx} y={L} s={rs} dir={1} pose={hidup(rp ?? POSE.berdiri, t, 16)} hold={<g transform="translate(0 6) scale(0.11)"><Rantang x={0} y={100} /></g>} />
      </Bayangan></g>
    </Desa>
    {depan}
  </Fokus>
);
const S14: ShotFn = ({ t, id }) => { const w = berjalan(t, [[0, 60], [2.6, 260]], KS * 0.6, 'raka'); return <JalanMalam t={t} id={id} rx={w.x} rp={w.pose} z={1.1} at={[560, 1000]} />; };
const S15: ShotFn = ({ t, id }) => <JalanMalam t={t} id={id} rx={260} z={key(t, [[0, 1.7], [2.6, 2]])} at={[420, L - 300]} rp={POSE.berdiri} pintu={key(t, [[0, 0.4], [2.6, 0.7]])} />;
const RAKA_PANGGIL: Pose = { ...POSE.berdiri, lean: 8, head: -6, aF: [18, 64], aB: [40, 40] };
const S16: ShotFn = ({ t, id }) => <JalanMalam t={t} id={id} rx={640} z={1.9} at={[620, 1080]} rp={RAKA_PANGGIL} pintu={0.5} />;
const S17: ShotFn = ({ t, id }) => <JalanMalam t={t} id={id} rx={640} z={key(t, [[0, 2.4], [3, 2.8]])} at={[360 + 290 * 1.25, 1050]} rp={RAKA_PANGGIL} pintu={key(t, [[0, 0.5], [2.2, 3]])} s="sedang" />;
const S18: ShotFn = ({ t, id }) => {
  // Raka melangkah ke ambang pintu yang terbuka (cahaya teplok dari dalam), lalu hilang ke dalam rumah
  const w = berjalan(t, [[0, 600], [1.8, 740]], KS * 0.6, 'raka', { terus: true });
  return <JalanMalam t={t} id={id} rx={w.x} z={2} at={[700, 1120]} rp={w.pose} pintu={6} masuk={lin(t, 1.3, 2, 1, 0)} />;
};

// ---------------------------------------------------------------- 20–27: ruang tengah, cermin tua
const SX = 620, CX = 830;
const SARMI_RIAS: Pose = { lean: 4, head: -2, aF: [60, 70], aB: [40, 80], lF: [88, 88], lB: [84, 84] };
const RuangTengah: React.FC<{ t: number; id: string; sp?: Pose; sdir?: 1 | -1; rx?: number; rp?: Pose; susukDiPipi?: number; tutup?: number; wajahTua?: number; makhluk?: number; children?: React.ReactNode }> = ({ t, id, sp = SARMI_RIAS, sdir = 1, rx = 300, rp = { ...POSE.mengintip }, susukDiPipi = 0, wajahTua = 0, makhluk = 0, children }) => {
  const kepala = kp(SX, L, KS, sp, MUDA, sdir);
  return (
    <Angin suasana="diam">
      <Backdrop id={id} lx={CX} ly={900} r={850} floor={L} bright={0.8} lantaiTerang={0.5} />
      <Gebyok x={-20} y={L} w={1120} h={900} pintu={false} o={0.55} />
      <Tekstur id={`${id}-tx`} h={L} jenis="kayu" seed={5} o={0.45} />
      {/* bayangan makhluk di dinding: lebih besar dari tubuhnya, bungkuk, rambut terurai, berkedut */}
      {makhluk > 0 && <g opacity={makhluk * 0.9}><Kabur id={`${id}-mk`} kuat={3}><Figure kind={TUA} x={SX - 230 + Math.sin(t * 9) * 3} y={L - 20} s={KS * 1.9} dir={1} pose={hidup({ ...POSE.berdiri, lean: 22 + Math.sin(t * 5) * 3, head: 26, aF: [70, 40], aB: [60, 50] }, t, 17)} col="#0a0402" /></Kabur></g>}
      <CerminUkir id={`${id}-c`} x={CX} y={L} s={1} t={t} pantul={
        <g>
          {/* pantulan wajah Mbah di cermin (menghadap kita) */}
          {wajahTua > 0.5
            ? <g transform={`rotate(${Math.sin(t * 0.8 + 1) * 1.6 + Math.sin(t * 2.1 + 1) * 0.5} ${CX + 6} ${L - 470})`}><WajahTua id={`${id}-wt`} x={CX + 6} y={L - 470} s={0.78} t={t} cahaya={-1} /></g>
            : <g transform={`translate(${CX} ${L - 560}) scale(0.55) translate(${-CX} ${-(L - 560)})`}>
                <Figure kind={MUDA} x={CX - 40} y={L + 120} s={KS * 1.4} dir={-1} pose={hidup(sp, t, 18)} />
              </g>}
        </g>
      } />
      <Lilin id={`${id}-l`} x={CX - 160} y={L - 330} s={0.55} t={t} tinggi={160} />
      <Debu cx={CX - 160} cy={L - 460} r={260} t={t} n={30} seed={9} />
      <Bayangan id={`${id}-b`} lampu={{ x: CX - 160, y: L - 430 }} lantai={L} di={SX} dinding={1.3}>
        <g>
          <rect x={SX - 50} y={L - 150} width={110} height={18} fill={INK} /><rect x={SX - 40} y={L - 132} width={14} height={132} fill={INK} /><rect x={SX + 36} y={L - 132} width={14} height={132} fill={INK} />
          <Figure kind={MUDA} x={SX} y={L} s={KS} dir={sdir} pose={hidup(sp, t, 19)} />
        </g>
      </Bayangan>
      {susukDiPipi > 0 && <Susuk id={`${id}-s`} x={kepala[0] + sdir * 30} y={kepala[1] + 18 - susukDiPipi * 30} s={0.55} pendar={susukDiPipi * 0.6} />}
      {/* ambang pintu kiri tempat Raka mengintip */}
      <PintuKamar x={0} y={L} w={230} h={760} />
      <Figure kind="raka" x={rx} y={L} s={KS} dir={1} pose={hidup(rp, t, 20)} />
      <rect x={0} y={L} width={1080} height={700} fill={INK} />
      {children}
    </Angin>
  );
};
const S19: ShotFn = ({ t, id }) => { const w = berjalan(t, [[0, 140], [2, 300]], KS, 'raka'); return <Cam z={key(t, [[0, 1.05], [4, 1.15]])} cx={600} cy={980}><RuangTengah t={t} id={id} rx={w.x} rp={w.pose} /></Cam>; };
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
const Kamar: React.FC<{ t: number; id: string; sosok?: number; gelisah?: boolean; bangun?: number }> = ({ t, id, sosok = 0, gelisah = true, bangun = 0 }) => {
  const g = gelisah ? Math.sin(t * 1.7) : 0;
  const rot = -90 + g * 2;
  return (
    <Angin suasana="mencekam">
      <Backdrop id={id} lx={720} ly={640} r={900} floor={L} tone="bulan" bright={0.7} />
      <Dinding id={`${id}-d`} h={L} pola="anyaman" o={0.5} />
      <Tekstur id={`${id}-tx`} h={L} jenis="bambu" seed={6} o={0.45} />
      <JendelaMalam id={`${id}-j`} x={720} y={560} w={300} h={340} t={t} sinar={0.9} teralis={3} bulan tengah={false} />
      {sosok > 0 && <g opacity={sosok}><defs><clipPath id={`${id}-jk`}><rect x={720} y={560} width={300} height={340} /></clipPath></defs><g clipPath={`url(#${id}-jk)`}><Figure kind={MUDA} x={880} y={1040} s={KS * 0.75} dir={-1} pose={hidup({ ...POSE.berdiri, head: 6 }, t, 21)} col="#08060a" /></g></g>}
      {/* meja kecil + teplok redup di samping dipan: sumber cahaya hangat */}
      <g fill={INK}><rect x={110} y={L - 230} width={170} height={16} /><rect x={122} y={L - 214} width={12} height={214} /><rect x={256} y={L - 214} width={12} height={214} /></g>
      <Teplok id={`${id}-tp`} x={195} y={L - 230} s={0.9} t={t} />
      <Berkas id={`${id}-bm`} x={870} y={900} ke={L} lebarAtas={300} lebarBawah={420} miring={-160} t={t} o={0.2} warna="#a9bfe0" />
      <Debu cx={780} cy={1080} r={230} t={t} n={26} seed={4} warna="#d6e2f5" o={0.5} />
      <Bed x={330} y={L} w={640} />
      {/* Raka berbaring telentang, kepala di bantal */}
      <TepiCahaya id={`${id}-tc`} lampu={{ x: 195, y: L - 290 }} pusat={[700, L - 220]} kuat={0.8}>
        {bangun > 0
        ? <Figure kind="raka" x={570} y={L - 30} s={KS * 0.95} dir={1} pose={hidup({ ...POSE.duduk, lean: -4 + (1 - bangun) * 30, head: -12, aF: [20, 50], aB: [14, 40] }, t, 22)} />
        : <Figure kind="raka" x={910} y={L - 200} s={KS * 0.95} dir={1} rot={rot} pose={hidup({ ...POSE.berdiri, head: -8 + g * 10, aF: [6, 10], aB: [-4, 8] }, t, 23)} />}
      </TepiCahaya>
      {/* selimut menutup badan sampai dada, naik-turun pelan */}
      <path d={`M ${bangun > 0 ? 650 : 600} ${L - 226 - g * 3 + bangun * 40} C 690 ${L - 250 - g * 4} 830 ${L - 246} 920 ${L - 232} C 960 ${L - 226} 970 ${L - 196} 970 ${L - 170} L 590 ${L - 170} C 582 ${L - 190} 586 ${L - 214} ${bangun > 0 ? 650 : 600} ${L - 226 - g * 3 + bangun * 40} Z`} fill="#1a110b" />
      <g stroke="#3a2618" strokeWidth={3} fill="none" opacity={0.7}><path d={`M 670 ${L - 236} C 700 ${L - 214} 720 ${L - 196} 740 ${L - 176}`} /><path d={`M 830 ${L - 240} C 850 ${L - 214} 860 ${L - 196} 870 ${L - 176}`} /></g>
      <rect x={0} y={L} width={1080} height={700} fill={INK} />
    </Angin>
  );
};
const S27: ShotFn = ({ t, id }) => <Cam z={key(t, [[0, 1.5], [4, 1.7]])} cx={560} cy={1080}><Kamar t={t} id={id} /></Cam>;
const S28: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 1.8], [2, 2.1]])} at={[870, 760]}><Kamar t={t} id={id} sosok={lin(t, 0, 0.5, 0, 1)} gelisah={false} /></Fokus>;

// ---------------------------------------------------------------- 30–35: tetangga di pagar
const TX = 690, RX2 = 380;
const Pagar: React.FC<{ t: number; id: string; tp?: Pose; rp?: Pose; rx?: number }> = ({ t, id, tp = { ...POSE.berdiri, head: 10, aF: [50, 50] }, rp = POSE.berdiri, rx = RX2 }) => (
  <Angin suasana="tenang">
    <LatarDesa id={id} t={t} suasana="senja" />
    <Bayangan id={`${id}-b1`} lampu={{ x: 1200, y: 900 }} lantai={L} di={rx}><Figure kind="raka" x={rx} y={L} s={KS} dir={1} pose={hidup(rp, t, 24)} /></Bayangan>
    <Bayangan id={`${id}-b2`} lampu={{ x: 1200, y: 900 }} lantai={L} di={TX}><Figure kind="tetangga" x={TX} y={L} s={KS} dir={-1} pose={hidup(tp, t, 25)} /></Bayangan>
    <PagarBambu x={560} y={L} w={520} s={2.4} />
    <Tanah y={L} />
  </Angin>
);
const kT = (p: Pose) => kp(TX, L, KS, p, 'tetangga', -1);
const kR2 = (p: Pose) => kp(RX2, L, KS, p, 'raka', 1);
const TET_TAKUT: Pose = { ...POSE.berdiri, head: 6, lean: -4, aF: [30, 70], aB: [20, 60] };
const TET_BISIK: Pose = { ...POSE.berdiri, lean: 14, head: 14, aF: [40, 110], aB: [10, 20] };
const S29: ShotFn = ({ t, id }) => { const w = berjalan(t, [[0, 60], [3.6, RX2]], KS, 'raka'); return <Cam z={key(t, [[0, 1.05], [4, 1.15]])} cx={540} cy={1000}><Pagar t={t} id={id} rx={w.x} rp={w.pose} /></Cam>; };
const S30: ShotFn = ({ t, id }) => <g><Fokus z={2.8} at={kT(TET_TAKUT)} ox={-30} oy={60}><Pagar t={t} id={id} tp={TET_TAKUT} /></Fokus><Depan id={`${id}-ots`} jenis="bahu" x={40} y={1340} s={1} kabur={14} /></g>;
const S31: ShotFn = ({ t, id }) => <g><Fokus z={3} at={kR2(POSE.berdiri)} ox={30} oy={60}><Pagar t={t} id={id} tp={TET_TAKUT} /></Fokus><Depan id={`${id}-ots`} jenis="bahu" x={1060} y={1340} s={1} kabur={14} /></g>;
const S32: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 2], [4, 2.4]])} at={[(TX + RX2) / 2, 900]}><Pagar t={t} id={id} tp={TET_BISIK} rp={{ ...POSE.berdiri, lean: 8 }} /></Fokus>;
const S33: ShotFn = ({ t, id }) => <g><Fokus z={3.2} at={kR2(POSE.berdiri)} ox={30} oy={50}><Pagar t={t} id={id} tp={TET_BISIK} rp={{ ...POSE.berdiri, head: -6 }} /></Fokus><Depan id={`${id}-ots`} jenis="bahu" x={1060} y={1340} s={1} kabur={14} /></g>;
const S34: ShotFn = ({ t, id }) => <g><Fokus z={key(t, [[0, 3], [5, 3.6]])} at={kT(TET_BISIK)} ox={-30} oy={50}><Pagar t={t} id={id} tp={TET_BISIK} /></Fokus><Depan id={`${id}-ots`} jenis="bahu" x={40} y={1340} s={1} kabur={14} /></g>;

// ---------------------------------------------------------------- 36–40: rumah dukun
const DX = 700, RX3 = 300;
const DUKUN: Pose = { ...POSE.bersila, lean: 10, head: 10, aF: [24, 50], aB: [20, 54] };
const RumahDukun: React.FC<{ t: number; id: string; dp?: Pose; rp?: Pose }> = ({ t, id, dp = DUKUN, rp = { ...POSE.bersila, head: 4, aF: [20, 50], aB: [16, 54] } }) => (
  <Angin suasana="diam">
    <Backdrop id={id} lx={520} ly={1150} r={850} floor={L} tone="night" lantaiTerang={0.6} />
    <Dinding id={`${id}-d`} h={L} pola="kotak" o={0.5} />
    <Tekstur id={`${id}-tx`} h={L} jenis="bambu" seed={7} o={0.45} />
    <KerisPloncon x={920} y={940} s={1.2} />
    <g fill={INK}><rect x={820} y={940} width={220} height={14} /></g>
    <AngloKemenyan id={`${id}-an`} x={500} y={L} s={1.1} t={t} />
    <Debu cx={500} cy={L - 260} r={280} t={t} n={30} seed={12} />
    <Sesajen x={500} y={L - 4} s={0.0001} t={t} />
    <Sesajen x={860} y={L} s={0.9} t={t} />
    <Bayangan id={`${id}-b1`} lampu={{ x: 500, y: 1220 }} lantai={L} di={DX} dinding={1.4}><Figure kind="dukun" x={DX} y={L} s={KS} dir={-1} pose={hidup(dp, t, 26)} /></Bayangan>
    <Bayangan id={`${id}-b2`} lampu={{ x: 500, y: 1220 }} lantai={L} di={RX3} dinding={1.4}><Figure kind="raka" x={RX3} y={L} s={KS} dir={1} pose={hidup(rp, t, 27)} /></Bayangan>
    <rect x={0} y={L} width={1080} height={700} fill={INK} />
    <Depan id={`${id}-dp`} jenis="tirai" x={1000} y={0} t={t} kabur={8} />
  </Angin>
);
const S35: ShotFn = ({ t, id }) => <Cam z={key(t, [[0, 1.05], [5, 1.2]])} cx={540} cy={1020}><RumahDukun t={t} id={id} /></Cam>;
const RAKA_SILA: Pose = { ...POSE.bersila, head: -2, aF: [20, 50], aB: [16, 54] };
const S36: ShotFn = ({ t, id }) => <g><Fokus z={2.6} at={kp(RX3, L, KS, RAKA_SILA, 'raka')} ox={60} oy={60}><RumahDukun t={t} id={id} rp={RAKA_SILA} /></Fokus><Depan id={`${id}-ots`} jenis="bahu" x={1060} y={1340} s={1} kabur={14} /></g>;
const S37: ShotFn = ({ t, id }) => <g><Fokus z={key(t, [[0, 2.8], [5, 3.3]])} at={kp(DX, L, KS, DUKUN, 'dukun', -1)} ox={-40} oy={50}><RumahDukun t={t} id={id} rp={RAKA_SILA} /></Fokus><Depan id={`${id}-ots`} jenis="bahu" x={40} y={1340} s={1} kabur={14} /></g>;
const S38: ShotFn = ({ t, id }) => <g><Fokus z={3.2} at={kp(RX3, L, KS, { ...RAKA_SILA, lean: 0 }, 'raka')} ox={30} oy={40}><RumahDukun t={t} id={id} rp={{ ...RAKA_SILA, lean: 0, head: 4, aF: [30, 70] }} /></Fokus><Depan id={`${id}-ots`} jenis="bahu" x={1060} y={1340} s={1} kabur={14} /></g>;
const S39: ShotFn = ({ t, id }) => <g><Fokus z={key(t, [[0, 3.8], [4, 4.6]])} at={kp(DX, L, KS, { ...DUKUN, head: 16 }, 'dukun', -1)} ox={-10} oy={20}><RumahDukun t={t} id={id} dp={{ ...DUKUN, head: 16 }} rp={RAKA_SILA} /></Fokus><Depan id={`${id}-ots`} jenis="bahu" x={40} y={1340} s={1} kabur={14} /></g>;

// ---------------------------------------------------------------- 41–50: perempuan tua di jendela
const JX = 360 + 120 * 1.25, JY = L - 110 * 1.25; // tepi bawah jendela rumah Sarmi
const WJ: [number, number] = [512, 1088]; // tengah wajah perempuan tua di jendela
const DiJendela: React.FC<{ t: number; id: string; z: number; at: [number, number]; ox?: number; oy?: number; rx?: number; rp?: Pose; tangan?: number; susuk?: number; nangis?: boolean }> = ({ t, id, z, at, ox = 0, oy = 0, rx = 820, rp = POSE.berdiri, tangan = 0, susuk = 0, nangis = false }) => (
  <JalanMalam t={t} id={id} rx={rx} lx={rx > 700 ? 1000 : 150} z={z} at={at} ox={ox} oy={oy} rp={{ ...rp }} pintu={0} jendela={1} s="mencekam" depan={<>
    <defs><clipPath id={`${id}-jc`}><rect x={360 + 60 * 1.25} y={L - 220 * 1.25} width={120 * 1.25} height={110 * 1.25} /></clipPath></defs>
    <g clipPath={`url(#${id}-jc)`}>
      <g transform={`rotate(${Math.sin(t * 0.8 + 2) * 1.6 + Math.sin(t * 2.1 + 2) * 0.5} ${512} ${1120})`}><WajahTua id={`${id}-wt`} x={512} y={1120} s={0.42} t={t} cahaya={1} gelap={0.3} tangan={tangan} susuk={susuk} tunduk={nangis ? 1 : 0} /></g>
    </g>
  </>} />
);
const S40: ShotFn = ({ t, id }) => { const w = berjalan(t, [[0, 40], [4.4, 300]], KS * 0.6, 'raka', { terus: true }); return <JalanMalam t={t} id={id} rx={w.x} rp={w.pose} z={1.15} at={[560, 1020]} jendela={1} />; };
const S41: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={key(t, [[0, 1.8], [4, 2.3]])} at={[JX, JY - 60]} rx={760} />;
const S42: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={6} at={WJ} ox={10} oy={14} rx={760} />;
const S43: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={5.4} at={WJ} ox={-20} oy={-6} rx={760} />;
const S44: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={key(t, [[0, 7], [2.5, 8]])} at={WJ} ox={6} oy={6} rx={760} />;
const S45: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={key(t, [[0, 2.1], [2.5, 2.3]])} at={[(JX + 760) / 2, JY - 40]} rx={760} rp={{ ...POSE.takut, head: -14 }} />;
const S46: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={key(t, [[0, 2.4], [3, 3]])} at={[JX + 120, JY - 40]} rx={760} rp={POSE.takut} />;
const S47: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={4.4} at={[JX + 20, JY - 20]} rx={760} rp={POSE.takut} tangan={lin(t, 0.3, 2, 0, 1)} />;
const S48: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={7} at={[540, 1105]} rx={760} rp={POSE.takut} tangan={1} susuk={1} />;
const S49: ShotFn = ({ t, id }) => <DiJendela t={t} id={id} z={key(t, [[0, 5], [4, 5.8]])} at={WJ} ox={10} oy={30} rx={760} rp={POSE.takut} nangis />;

// ---------------------------------------------------------------- 51–56: pagi, rumah kosong
const Kosong: React.FC<{ t: number; id: string; children?: React.ReactNode; coret?: number }> = ({ t, id, children, coret = 1 }) => (
  <Angin suasana="diam">
    <Backdrop id={id} lx={120} ly={560} r={1000} floor={L} lantaiTerang={0.5} />
    <Gebyok x={-20} y={L} w={1120} h={900} pintu={false} o={0.45} />
    <Tekstur id={`${id}-tx`} h={L} jenis="kayu" seed={8} o={0.45} />
    {/* jendela pagi di kiri: satu-satunya sumber cahaya, berkas sinar jatuh ke lantai */}
    <defs><linearGradient id={`${id}-sb`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4d9a4" stopOpacity={0.35} /><stop offset="1" stopColor="#f4d9a4" stopOpacity={0} /></linearGradient></defs>
    <rect x={40} y={420} width={170} height={300} fill="#f2dcae" />
    <g fill={INK}><rect x={34} y={414} width={182} height={12} /><rect x={34} y={714} width={182} height={14} /><rect x={119} y={420} width={10} height={300} /><rect x={40} y={560} width={170} height={8} /></g>
    <path d={`M 40 420 L 210 420 L 900 ${L} L 300 ${L} Z`} fill={`url(#${id}-sb)`} />
    <Debu cx={420} cy={820} r={330} t={t} n={44} seed={21} o={0.8} />
    {/* bekas cermin: paku dan garis debu berbentuk bingkai oval (bukan bidang terang) */}
    <ellipse cx={CX} cy={L - 560} rx={150} ry={195} fill="none" stroke="#1a120a" strokeWidth={7} opacity={0.45} />
    <ellipse cx={CX} cy={L - 560} rx={140} ry={185} fill="none" stroke="#1a120a" strokeWidth={2} opacity={0.3} strokeDasharray="14 10" />
    <path d={`M ${CX} ${L - 790} L ${CX} ${L - 770}`} stroke={INK} strokeWidth={6} /><circle cx={CX} cy={L - 792} r={6} fill={INK} />
    <g fill={INK}><rect x={560} y={L - 280} width={420} height={22} /><rect x={580} y={L - 258} width={20} height={258} /><rect x={940} y={L - 258} width={20} height={258} /></g>
    <Susuk id={`${id}-su`} x={770} y={L - 288} s={1.4} />
    <Coretan x={640} y={455} baris={['JANGAN BIARKAN DIA', 'MENEMUKAN', 'WAJAH BARUNYA']} s={0.62} o={coret} />
    {children}
    <rect x={0} y={L} width={1080} height={700} fill={INK} />
  </Angin>
);
const S50: ShotFn = ({ t, id }) => (
  <Desa t={t} id={id} suasana="subuh" s="tenang" geser={0} lampu={false}>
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
const JalanDesa: React.FC<{ t: number; id: string; mk: [number, number][]; z?: number; at?: [number, number]; senyum?: boolean }> = ({ t, id, mk, z = 1, at = [540, 980] }) => {
  const w = berjalan(t, mk, KS, MUDA, { terus: true });
  return (
  <Fokus z={z} at={at}>
    <Desa t={t} id={id} s="mencekam" geser={z > 1.6 ? 0 : t * 5} lampu={false}>
      <LampuJalan id={`${id}-lt`} x={LX} y={L} s={1.1} t={t} />
      <Bayangan id={`${id}-b1`} lampu={{ x: LX + 50, y: L - 550 }} lantai={L} di={200}><Figure kind="petani" x={200} y={L} s={KS * 0.85} dir={1} pose={hidup({ ...POSE.berdiri, head: 6 }, t, 28)} /></Bayangan>
      <Bayangan id={`${id}-b2`} lampu={{ x: LX + 50, y: L - 550 }} lantai={L} di={300}><Figure kind="pemuda" x={300} y={L} s={KS * 0.9} dir={1} pose={hidup({ ...POSE.berdiri, lean: -4 }, t, 29)} /></Bayangan>
      {/* perempuan muda: tanpa <Bayangan> — tidak ada bayangan di tanah */}
      <Figure kind={MUDA} x={w.x} y={L} s={KS} dir={-1} pose={hidup(w.pose, t, 30)} />
    </Desa>
  </Fokus>
  );
};
const S56: ShotFn = ({ t, id }) => <JalanDesa t={t} id={id} mk={[[0, 1060], [6, 700]]} z={1.05} />;
const S57: ShotFn = ({ t, id }) => <g><JalanDesa t={t} id={id} mk={[[0, 700], [2, 590]]} z={1.2} at={[560, 1000]} /><LabelWaktu teks="TENGAH MALAM" o={lin(t, 0.2, 0.8, 0, 0.9)} /></g>;
const S58: ShotFn = ({ t, id }) => { const x = 700 - 20 * Math.min(3, t); return <JalanDesa t={t} id={id} mk={[[0, 700], [3, 640]]} z={4} at={kp(x, L, KS, POSE.berdiri, MUDA, -1)} />; };
const S59: ShotFn = ({ t, id }) => (
  // close-up: wajah cantik di bawah lampu jalan, senyumnya pelan-pelan melebar terlalu jauh
  <Angin suasana="mencekam">
    <Cam z={key(t, [[0, 1.05], [2.4, 1.3]])} cx={560} cy={880}>
      <Backdrop id={id} lx={160} ly={520} r={950} floor={1600} tone="night" />
      <LampuJalan id={`${id}-lt`} x={60} y={1060} s={1.1} t={t} />
      <g transform={`rotate(${Math.sin(t * 0.8 + 3) * 1.6 + Math.sin(t * 2.1 + 3) * 0.5} ${570} ${1120})`}><WajahMuda id={`${id}-wm`} x={570} y={1120} s={3} t={t} cahaya={-1} senyum={lin(t, 0.2, 1.9, 0, 1)} susuk={1} /></g>
    </Cam>
  </Angin>
);
const S60: ShotFn = ({ t, id }) => (
  <g>
    <Fokus z={key(t, [[0, 1.6], [4, 1.3]])} at={[560, 1180]}>
      <JalanDesa t={t} id={id} mk={[[0, 640], [5, 400]]} />
    </Fokus>
    <rect width={1080} height={1920} fill="#000" opacity={lin(t, 2.6, 4.2, 0, 1)} />
  </g>
);

// ---------------------------------------------------------------- jadwal: satu adegan per subtitle

// ---------------------------------------------------------------- sub-adegan: kalimat panjang dipecah per frasa
const NENEK: Pose = { ...POSE.duduk, lean: 16, head: 10, aF: [40, 70], aB: [30, 60] };
const TerasNenek: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <Desa t={t} id={id} pan={0} geser={0} lampu={false} depan={false}>
    <RumahSarmi id={`${id}-r`} x={260} jendela={0.5} />
    <Teplok id={`${id}-tp`} x={530} y={L - 200} s={0.8} t={t} />
    {/* lincak bambu di teras */}
    <g fill={INK}><rect x={360} y={L - 96} width={200} height={12} /><rect x={368} y={L - 84} width={8} height={84} /><rect x={544} y={L - 84} width={8} height={84} /></g>
    <Bayangan id={`${id}-b`} lampu={{ x: 530, y: L - 260 }} lantai={L} di={470} dinding={0.8}>
      <g><Figure kind={TUA} x={470} y={L} s={KS * 0.55} dir={-1} pose={hidup({ ...NENEK, head: 10 + Math.sin(t * 0.8) * 3 }, t, 31)} /><Tongkat x={420} y={L} s={0.55} miring={8} /></g>
    </Bayangan>
  </Desa>
);
const S00b: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 1.8], [1.5, 2.1]])} at={[470, L - 120]} cy={900}><TerasNenek t={t} id={id} /></Fokus>;
const S00c: ShotFn = ({ t, id }) => {
  const z = key(t, [[0, 1], [5, 1.12]]);
  return (
    <Angin suasana="diam">
      <Cam z={z} cx={540} cy={900}>
        <Backdrop id={id} lx={230} ly={700} r={900} floor={1500} />
        <Dinding id={`${id}-d`} h={1500} pola="anyaman" o={0.35} />
        <Tekstur id={`${id}-tx`} h={1500} jenis="bambu" seed={9} o={0.45} />
        <Teplok id={`${id}-tp`} x={170} y={820} s={1.3} t={t} />
        <g transform={`rotate(${Math.sin(t * 0.8 + 4) * 1.6 + Math.sin(t * 2.1 + 4) * 0.5} ${590} ${1080})`}><WajahTua id={`${id}-wt`} x={590} y={1080} s={2.6} t={t} cahaya={-1} rapi /></g>
      </Cam>
    </Angin>
  );
};
const S03a: ShotFn = ({ t, id }) => {
  // tangannya yang halus terulur membesarkan sumbu teplok: kulit kencang tertimpa cahaya
  const p: Pose = { ...BERDIRI_ANGGUN, head: -4, aF: [lin(t, 0, 1.4, 20, 78), lin(t, 0, 1.4, 30, 70)] };
  return <DiPintu t={t} id={id} z={key(t, [[0, 2.6], [2.8, 2.9]])} at={kp(560, L, KS, p, MUDA)} ox={120} oy={70} pose={p} />;
};
const S05a: ShotFn = ({ t, id }) => <Gunjing t={t} id={id} z={key(t, [[0, 1.6], [2, 1.75]])} at={[300, 1000]} />;
const S06a: ShotFn = ({ t, id }) => <Gunjing t={t} id={id} z={1.7} at={[700, 1040]} />;
const S10b: ShotFn = ({ t, id }) => {
  const k = kp(560, L, KS, BERDIRI_ANGGUN, MUDA);
  return (
    <DiPintu t={t} id={id} z={key(t, [[0, 6], [2.6, 7]])} at={k} ox={20} oy={10}>
      <Susuk id={`${id}-su`} x={k[0] + 28} y={k[1] + 16} s={0.5} pendar={0.6 + 0.4 * Math.sin(t * 4)} />
    </DiPintu>
  );
};
const S21b: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 4.8], [5, 5.4]])} at={kp(SX, L, KS, CABUT, MUDA, 1)} ox={30} oy={20}><RuangTengah t={t} id={id} sp={CABUT} susukDiPipi={lin(t, 0.4, 3.5, 0.2, 1)} /></Fokus>;
const S27a: ShotFn = ({ t, id }) => (
  <Cam z={key(t, [[0, 1.1], [2.4, 1.2]])} cx={540} cy={950}>
    <Desa t={t} id={id} pan={0} s="mencekam">
      <RumahLimasan id={`${id}-rk`} x={260} y={L} s={1.3} nyala={lin(t, 1, 2, 1, 0.15)} />
    </Desa>
  </Cam>
);
const S28a: ShotFn = ({ t, id }) => <Fokus z={key(t, [[0, 1.7], [3, 1.9]])} at={[700, L - 320]}><Kamar t={t} id={id} gelisah={false} bangun={1} /></Fokus>;
const S34b: ShotFn = ({ t, id }) => <Cam z={key(t, [[0, 1.2], [3.5, 1.35]])} cx={560} cy={940}><RuangTengah t={t} id={id} sp={SARMI_RIAS} rx={-400} makhluk={lin(t, 0.3, 1.6, 0, 1)} /></Cam>;
const S37b: ShotFn = ({ t, id }) => (
  <Fokus z={key(t, [[0, 3], [5, 3.6]])} at={[500, L - 170]} oy={40}>
    <RumahDukun t={t} id={id} rp={RAKA_SILA} />
    <Susuk id={`${id}-su`} x={500} y={L - 40} s={1.2} pendar={0.7 + 0.3 * Math.sin(t * 3)} />
  </Fokus>
);
type Entri = ShotFn | [number, ShotFn][];
const DAFTAR: Entri[] = [[[0, S00], [4.1, S00b], [5.6, S00c]], S01, S02, [[0, S03a], [18.85, S03]], S04, [[0, S05a], [27.5, S05]], [[0, S06a], [31.9, S06]], S07, S08, S09, [[0, S10], [47.0, S10b]], S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, [[0, S21], [89.0, S21b]], S22, S23, S24, S25, S26, [[0, S27a], [109.7, S27]], [[0, S28a], [116.6, S28]], S29, S30, S31, S32, S33, [[0, S34], [139.5, S34b]], S35, S36, [[0, S37], [154.4, S37b]], S38, S39, S40, S41, S42, S43, S44, S45, S46, S47, S48, S49, S50, S51, S52, S53, S54, S55, S56, S57, S58, S59, S60];
const SB = subs as [number, number, string][];
export const DURASI = Math.round((SB[SB.length - 1][1] + 1.2) * 100) / 100;
export const BATAS = [0, ...SB.slice(1).map((s, i) => Math.round(((SB[i][1] + s[0]) / 2) * 100) / 100), DURASI];
export const SHOTS: Shot[] = DAFTAR.flatMap((E, i): Shot[] => {
  if (typeof E === 'function') return [[BATAS[i], BATAS[i + 1], E]];
  const awal = E.map(([m], k) => (k === 0 ? BATAS[i] : m));
  return E.map(([, S], k) => [awal[k], k + 1 < E.length ? awal[k + 1] : BATAS[i + 1], S] as Shot);
});
void Glow; void KursiMakan;
