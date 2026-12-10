import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Backdrop, Bayangan, Cam, FPS, Figure, Glow, Grain, INK, POSE, gait, key, lin } from './kit';
import { Meja } from './props';
import { Fonts } from './Cerita';
import { Angin } from './angin';
import { Kelapa, PohonPisang } from './luar';
import {
  Baskom, Celeng, Dinding, JamDinding, JendelaMalam, Kabur, KabutLantai, KalengBiskuit, Kelereng, LabelWaktu,
  Lilin, MesinJahit, PintuMalam, RumahLimasan, SinarCahaya, TanganHantu,
} from './rumah';

/**
 * Uji dalam rumah tengah malam: dinding gedek, lilin di meja (satu-satunya cahaya hangat),
 * jendela & pintu ke malam biru, bayangan raksasa di dinding, sosok berselubung di ambang pintu.
 * Lilin padam pada detik 6: kamar tinggal diterangi cahaya bulan.
 */
export const UjiMalamDalam: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const padam = 6;
  const terang = t < padam ? 1 : lin(t, padam, padam + 0.7, 1, 0.25);
  const lilin = { x: 560, y: 1035 };
  return (
    <AbsoluteFill>
      <Fonts />
      <svg width={1080} height={1920}>
        <Angin suasana="diam">
          <Backdrop id="md" lx={lilin.x} ly={lilin.y - 60} r={820} floor={1240} bright={terang} lantaiTerang={terang} />
          <rect width={1080} height={1240} fill="#1a2536" opacity={(1 - terang) * 0.55} />
          <Cam z={key(t, [[0, 1], [10, 1.05]])} cx={540} cy={1000}>
            <rect x={-100} y={232} width={1300} height={30} fill={INK} />
            <Dinding id="mdd" pola="anyaman" h={1240} o={0.32 * terang + 0.1} ukuran={150} />
            <JamDinding x={300} y={560} s={0.7} t={t} jam={2.02} />
            <JendelaMalam id="mdj" x={700} y={470} w={240} h={290} t={t} sinar={0} />
            <SinarCahaya id="mds" x={700} y={480} w={240} panjang={820} sudut={20} t={t} warna="#b9cbe2" o={0.18 + (1 - terang) * 0.2} />
            <PintuMalam id="mdp" x={60} y={1240} w={200} h={470} t={t} buka={key(t, [[0, 0.15], [2.5, 0.15], [4.5, 0.85]])}>
              <Figure kind="berselubung" x={130} y={0} s={4.2} dir={1} pose={POSE.berdiri} opacity={lin(t, 3.5, 5, 0, 1)} />
            </PintuMalam>
            <Bayangan id="mdb" lampu={lilin} lantai={1240} di={430} dinding={1.9} kuatDinding={0.4 * terang} kuatLantai={0.5 * terang}>
              <Figure kind="lastri" x={430} y={1240} s={4.6} pose={{ ...POSE.bersila, head: key(t, [[0, 10], [3.5, 10], [4.2, -20]]) }} />
            </Bayangan>
            <Meja x={500} y={1240} w={130} h={140} />
            <Lilin id="mdl" x={lilin.x} y={1100} s={0.4} t={t} padam={padam} goyang={t > 4 ? 1 : 0} />
          </Cam>
          <KabutLantai id="mdk" y={1250} t={t} o={0.22} warna="#c6b49a" />
        </Angin>
        <LabelWaktu teks="JAM 02.00" />
        <Grain id="mdg" dark={0.55} />
      </svg>
    </AbsoluteFill>
  );
};

/** Uji luar rumah di bawah cahaya bulan biru: rumah limasan menyala, celeng lewat, orang berselubung berjalan. */
export const UjiMalamLuar: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const biru = (k: number) => `rgb(${Math.round(16 + 60 * k)},${Math.round(22 + 70 * k)},${Math.round(34 + 90 * k)})`;
  return (
    <AbsoluteFill>
      <Fonts />
      <svg width={1080} height={1920}>
        <Angin suasana="tenang">
          <Backdrop id="ml" lx={760} ly={420} r={1300} floor={1250} tone="bulan" />
          <circle cx={760} cy={380} r={46} fill="#eef2f6" />
          <Glow id="mlb" x={760} y={380} r={320} o={0.3} c="#dfe8f5" />
          <path d="M -50 1100 Q 300 1040 600 1090 T 1150 1070 L 1150 1260 L -50 1260 Z" fill={biru(0.55)} />
          <Kelapa x={120} y={1160} s={0.8} t={t} col={biru(0.3)} />
          <PohonPisang x={980} y={1170} s={0.9} t={t} col={biru(0.3)} seed={6} tinggi={300} />
          <RumahLimasan id="mlr" x={360} y={1180} s={0.9} nyala={0.9} col={biru(0.12)} />
          <rect y={1176} width={1080} height={100} fill={biru(0.08)} />
          <Celeng x={lin(t, 0, 10, -160, 1200)} y={1250} s={1} t={t} dir={1} />
          <Figure kind="berselubung" x={lin(t, 0, 10, 1150, 620)} y={1250} s={4.4} dir={-1} pose={gait(t * 4.6)} />
          <KabutLantai id="mlk" y={1240} t={t} o={0.35} warna="#9fb2cc" />
          <Kabur id="mlkb" kuat={10}><path d="M -40 1500 Q 80 1180 160 1250 Q 220 1150 280 1300 L 300 1500 Z" fill={INK} /></Kabur>
        </Angin>
        <Grain id="mlg" dark={0.6} />
      </svg>
    </AbsoluteFill>
  );
};

/** Lembar benda & makhluk baru (close-up). */
export const GaleriBenda: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const sel = (i: number, label: string, isi: React.ReactNode, warm = true) => {
    const cx = (i % 3) * 360, cy = Math.floor(i / 3) * 560 + 120;
    return (
      <g key={i} transform={`translate(${cx} ${cy})`}>
        <defs><radialGradient id={`gb${i}`} cx="0.5" cy="0.45" r="0.7"><stop offset="0" stopColor={warm ? '#c98b44' : '#5d7392'} /><stop offset="1" stopColor={warm ? '#24120a' : '#0d131d'} /></radialGradient></defs>
        <clipPath id={`gc${i}`}><rect x={6} y={6} width={348} height={548} rx={8} /></clipPath>
        <rect x={6} y={6} width={348} height={548} rx={8} fill={`url(#gb${i})`} />
        <rect x={6} y={420} width={348} height={134} fill="#120904" opacity={0.85} />
        <g clipPath={`url(#gc${i})`}><g transform="translate(180 420)">{isi}</g></g>
        <text x={180} y={510} textAnchor="middle" fontFamily="AlegreyaSans" fontSize={26} fill="#f3e6c8">{label}</text>
      </g>
    );
  };
  return (
    <AbsoluteFill style={{ background: '#050201' }}>
      <Fonts />
      <svg width={1080} height={1920}>
        {sel(0, 'lilin (padam & asap)', <Lilin id="gl" x={0} y={0} s={0.8} t={t} padam={3} />)}
        {sel(1, 'jam dinding', <JamDinding x={0} y={-200} s={1.1} t={t} jam={2} />)}
        {sel(2, 'kaleng uang', <KalengBiskuit x={0} y={0} s={0.7} uang={6} />)}
        {sel(3, 'kelereng', <Kelereng id="gk" t={t} butir={[[-80 + t * 20, -12], [-20, -12], [40, -12], [90 - t * 8, -12], [10, -40]]} />)}
        {sel(4, 'baskom + yuyu', <Baskom x={0} y={0} s={0.6} air={1} t={t} riak={1} yuyu={3} />)}
        {sel(5, 'mesin jahit', <MesinJahit x={0} y={0} s={0.75} t={t} jalan={1} />)}
        {sel(6, 'tangan hantu', <TanganHantu x={30} y={-200} s={0.9} t={t} raih={lin(t, 0, 2, 0, 1)} />, false)}
        {sel(7, 'tuyul', <Figure kind="tuyul" x={0} y={0} s={4.6} pose={gait(t * 6)} />, false)}
        {sel(8, 'selendang & selubung', <g><Figure kind="lastri" x={-60} y={0} s={3.6} pose={POSE.berdiri} /><Figure kind="berselubung" x={70} y={0} s={3.6} dir={-1} pose={POSE.berdiri} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};

