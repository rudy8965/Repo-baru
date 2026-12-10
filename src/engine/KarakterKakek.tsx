import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Backdrop, FPS, Figure, Grain, INK, POSE } from './kit';
import { Fonts } from './Cerita';
import { Arwah } from './arwah';
import { KursiMakan, Tongkat } from './makan';

/** Lembar karakter: Kakek (ayah Pak Wiryo) — hidup, arwah duduk di kursi, dan close-up kepala. */
export const KarakterKakek: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const lbl = (x: number, txt: string) => <text x={x} y={1700} textAnchor="middle" fontFamily="Crimson" fontSize={34} fill="#d8c29a" letterSpacing={4}>{txt}</text>;
  return (
    <AbsoluteFill style={{ background: '#050201' }}>
      <Fonts />
      <svg width={1080} height={1920}>
        <Backdrop id="kk" lx={540} ly={700} r={1100} floor={1500} />
        <text x={540} y={150} textAnchor="middle" fontFamily="SpecialElite" fontSize={52} fill="#f4e7cb">KAKEK (AYAH PAK WIRYO)</text>
        {/* close-up kepala */}
        <defs><clipPath id="kkc"><rect x={240} y={200} width={600} height={640} rx={20} /></clipPath></defs>
        <rect x={240} y={200} width={600} height={640} rx={20} fill="#c98a44" opacity={0.25} />
        <g clipPath="url(#kkc)"><Figure kind="kakekWiryo" x={420} y={2480} s={22} dir={1} pose={{ ...POSE.berdiri, head: 6 }} /></g>
        {/* hidup: berdiri dengan tongkat */}
        <Figure kind="kakekWiryo" x={260} y={1500} s={6.2} dir={1} pose={{ ...POSE.berdiri, aF: [20, 0], aB: [-4, 8] }} hold={<g transform="rotate(20)"><Tongkat x={-6} y={44} s={0.17} miring={0} /></g>} />
        {lbl(260, 'semasa hidup')}
        {/* arwah duduk */}
        <KursiMakan x={830} y={1500} s={6.2} dir={-1} />
        <Arwah id="kka" o={0.9} t={t}><Tongkat x={910} y={1500} s={1} miring={-14} /><Figure kind="kakekWiryo" x={790} y={1500} s={6.2} dir={-1} pose={{ lean: 2, head: 2, aF: [30, 46], aB: [24, 52], lF: [88, 88], lB: [84, 84] }} /></Arwah>
        {lbl(800, 'arwah di kursi keempat')}
        <rect x={0} y={1500} width={1080} height={420} fill={INK} opacity={0.6} />
        <Grain id="kkg" />
      </svg>
    </AbsoluteFill>
  );
};
