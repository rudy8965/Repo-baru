import React from 'react';
import { Figure, INK, POSE } from '../../engine/kit';
import { Arwah } from '../../engine/arwah';
import { Tongkat, DindingPapan, Gelas, KursiMakan, LampuAyun, MejaMakan, Piring } from '../../engine/makan';
import { Rim, ThumbKelir, TW, TH } from '../../engine/thumb';

// Thumbnail: ilustrasi khusus — meja makan di bawah lampu gantung, Sari menatap kursi ujung,
// kakek samar berwajah pucat duduk di sana; piring keempat kosong mengilap.
const PUCAT = '#e4e6e2';
const L = 660, S = 3.3;
export const ThumbPiringKeempat: React.FC = () => (
  <ThumbKelir baris={['PIRING', 'KEEMPAT']}>
    <defs>
      <radialGradient id="tw" cx={860} cy={300} r={720} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#e9bb70" /><stop offset="0.3" stopColor="#b97a34" /><stop offset="0.65" stopColor="#5e3414" /><stop offset="1" stopColor="#120804" />
      </radialGradient>
    </defs>
    <rect width={TW} height={TH} fill="url(#tw)" />
    <DindingPapan h={L} o={0.35} lebar={80} x0={0} x1={TW} />
    <LampuAyun id="tl" x={860} y={200} s={0.7} t={0.3} />
    <KursiMakan x={640} y={L} s={S} dir={1} />
    <Rim id="trim1"><Figure kind="anakPerempuan" x={672} y={L - 58} s={S + 0.6} dir={1} pose={{ lean: 4, head: -4, aF: [34, 44], aB: [28, 50], lF: [88, 88], lB: [84, 84] }} /></Rim>
    <MejaMakan x={560} y={L} w={520} h={130}>
      <Piring x={690} y={L - 130} s={0.7} nasi={0.6} />
      <Piring x={860} y={L - 130} s={0.7} nasi={0} kilap={1} lauk={false} />
      <Gelas x={760} y={L - 130} s={0.6} />
    </MejaMakan>
    <KursiMakan x={1150} y={L} s={S} dir={-1} />
    <Arwah id="tar" o={0.85}><Tongkat x={1215} y={L} s={0.55} miring={-14} /><Figure kind="kakekWiryo" x={1112} y={L} s={S} dir={-1} pose={{ ...POSE.duduk, lean: 2, head: 2, aF: [30, 46], aB: [24, 52] }} /></Arwah>
    <rect x={0} y={L} width={TW} height={TH - L} fill={INK} />
  </ThumbKelir>
);
