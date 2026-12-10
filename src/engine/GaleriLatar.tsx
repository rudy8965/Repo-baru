import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FPS, Figure, Grain, POSE, gait, key } from './kit';
import { Fonts } from './Cerita';
import { Angin, RumpunBambu, Bambu, Beringin, BarisPohon, Kamboja, Kelapa, Gunung, Kabut, Langit, LatarDepan, LatarDesa, LatarHutan, LatarMakam, LatarSawah, PohonPisang, RumpunPisang, TANAH, Tanah, warnaJarak } from './luar';

/** Pratinjau latar luar: kamera menggeser (paralaks) sambil tokoh berjalan. */
const buat = (L: typeof LatarDesa, kind: 'sari' | 'bayu' | 'kakek' | 'petani', suasana?: 'senja' | 'malam' | 'subuh'): React.FC => () => {
  const t = useCurrentFrame() / FPS;
  const pan = key(t, [[0, -160], [6, 160]]);
  const fx = 400 + t * 50;
  return (
    <AbsoluteFill>
      <Fonts />
      <svg width={1080} height={1920}>
        <L id="lt" t={t} pan={pan} suasana={suasana} />
        <g transform={`translate(${-pan} 0)`}><Figure kind={kind} x={fx} y={TANAH} s={4.6} pose={gait(t * 5)} /></g>
        <LatarDepan t={t} pan={pan} />
        <Grain id="ltg" dark={0.5} />
      </svg>
    </AbsoluteFill>
  );
};
export const UjiDesa = buat(LatarDesa, 'bayu');
export const UjiHutan = buat(LatarHutan, 'sari');
export const UjiMakam = buat(LatarMakam, 'kakek');
export const UjiSawah = buat(LatarSawah, 'petani', 'senja');

/** Pratinjau pohon pisang: pohon tunggal dekat dengan tandan + rumpun di tengah malam. */
export const UjiPisang: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  return (
    <AbsoluteFill>
      <Fonts />
      <svg width={1080} height={1920}>
        <Langit id="up" suasana="malam" bulan={{ x: 760, y: 360 }} bintang />
        <Gunung y={1000} tinggi={200} col={warnaJarak('malam', 0.9)} seed={4} />
        <RumpunPisang x={300} y={1120} s={0.6} t={t} col={warnaJarak('malam', 0.5)} seed={5} />
        <Kabut id="upk" y={1100} t={t} o={0.18} />
        <Tanah y={TANAH} />
        <PohonPisang x={720} y={TANAH} s={1.5} t={t} seed={3} tinggi={330} tandan kering={3} />
        <Figure kind="sari" x={360} y={TANAH} s={4.6} pose={POSE.berdiri} />
        <LatarDepan t={t} kanan={false} />
        <Grain id="upg" dark={0.5} />
      </svg>
    </AbsoluteFill>
  );
};

/** Uji angin: 0–4 dtk tenang, 4–8 dtk mencekam, 8–12 dtk kencang. Rambut dan kain tokoh ikut angin. */
export const UjiAngin: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const suasana = t < 4 ? 'tenang' : t < 8 ? 'mencekam' : 'kencang';
  return (
    <AbsoluteFill>
      <Fonts />
      <svg width={1080} height={1920}>
        <Angin suasana={suasana} arah={1}>
          <Langit id="ua" suasana="senja" />
          <Gunung y={980} tinggi={220} col={warnaJarak('senja', 0.9)} seed={4} />
          <BarisPohon y={1040} tinggi={170} col={warnaJarak('senja', 0.75)} seed={8} t={t} />
          <Kabut id="uak" y={1040} t={t} o={0.15} />
          <Beringin x={150} y={1150} s={0.55} t={t} col={warnaJarak('senja', 0.45)} />
          <Bambu x={560} y={1150} s={0.6} t={t} col={warnaJarak('senja', 0.45)} />
          <Kelapa x={880} y={1150} s={0.75} t={t} col={warnaJarak('senja', 0.45)} />
          <Tanah y={1148} col={warnaJarak('senja', 0.4)} />
          <Tanah y={TANAH} />
          <Kamboja x={180} y={TANAH} s={0.8} t={t} />
          <PohonPisang x={860} y={TANAH} s={1.2} t={t} seed={3} tinggi={330} tandan kering={3} />
          <Figure kind="gadis" x={400} y={TANAH} s={4.4} pose={POSE.berdiri} />
          <Figure kind="ibu" x={560} y={TANAH} s={4.4} dir={-1} pose={POSE.berdiri} />
          <Figure kind="bayu" x={680} y={TANAH} s={4.4} dir={-1} pose={POSE.berdiri} />
          <LatarDepan t={t} />
        </Angin>
        <text x={540} y={1500} textAnchor="middle" fontFamily="AlegreyaSans" fontSize={44} fill="#f3e6c8">angin: {suasana}</text>
        <Grain id="uag" dark={0.5} />
      </svg>
    </AbsoluteFill>
  );
};

/** Uji rumpun bambu: dekat + jauh. 0–5 dtk angin tenang, 5–10 dtk mencekam. */
export const UjiBambu: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const suasana = t < 5 ? 'tenang' : 'mencekam';
  return (
    <AbsoluteFill>
      <Fonts />
      <svg width={1080} height={1920}>
        <Angin suasana={suasana}>
          <Langit id="ub" suasana="malam" bulan={{ x: 300, y: 330 }} bintang />
          <Gunung y={1000} tinggi={200} col={warnaJarak('malam', 0.9)} seed={7} />
          <BarisPohon y={1060} tinggi={150} col={warnaJarak('malam', 0.75)} seed={3} t={t} />
          <RumpunBambu x={200} y={1140} s={0.45} t={t} seed={9} col={warnaJarak('malam', 0.5)} roboh={false} />
          <Kabut id="ubk" y={1120} t={t} o={0.18} />
          <Tanah y={1138} col={warnaJarak('malam', 0.45)} />
          <Tanah y={TANAH} />
          <RumpunBambu x={760} y={TANAH} s={1} t={t} seed={4} />
          <Figure kind="kakek" x={420} y={TANAH} s={4.4} pose={POSE.berdiri} />
          <LatarDepan t={t} kanan={false} />
        </Angin>
        <Grain id="ubg" dark={0.5} />
      </svg>
    </AbsoluteFill>
  );
};
