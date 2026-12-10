import React from 'react';
import { Figure, INK, POSE } from '../../engine/kit';
import { Arwah } from '../../engine/arwah';
import { Tongkat, DindingPapan, Gelas, KursiMakan, LampuAyun, MejaMakan, Piring } from '../../engine/makan';
import { Rim, ThumbKelirTegak } from '../../engine/thumb';

// Thumbnail 9:16: ilustrasi khusus — meja makan di bawah lampu gantung, Sari menatap kursi ujung,
// arwah kakek samar duduk di sana; piring keempat kosong mengilap.
const L = 1560, S = 7;
export const ThumbPiringKeempat: React.FC = () => (
  <ThumbKelirTegak baris={['PIRING', 'KEEMPAT']} y={300}>
    <defs>
      <radialGradient id="tw" cx={560} cy={820} r={1100} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#e9bb70" /><stop offset="0.3" stopColor="#b97a34" /><stop offset="0.65" stopColor="#5e3414" /><stop offset="1" stopColor="#120804" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#tw)" />
    <DindingPapan h={L} o={0.35} lebar={110} x0={0} x1={1080} />
    <LampuAyun id="tl" x={560} y={760} s={1.2} t={0.3} tali={200} />
    <KursiMakan x={250} y={L} s={S} dir={1} />
    <Rim id="trim1"><Figure kind="anakPerempuan" x={290} y={L - 120} s={S + 1} dir={1} pose={{ lean: 4, head: -4, aF: [34, 44], aB: [28, 50], lF: [88, 88], lB: [84, 84] }} /></Rim>
    <MejaMakan x={140} y={L} w={780} h={290}>
      <Piring x={360} y={L - 290} s={1.4} nasi={0.6} />
      <Piring x={720} y={L - 290} s={1.4} nasi={0} kilap={1} lauk={false} />
      <Gelas x={520} y={L - 290} s={1.2} />
    </MejaMakan>
    <KursiMakan x={960} y={L} s={S} dir={-1} />
    <g>
      <Arwah id="tar" o={0.8}><Tongkat x={1050} y={L} s={1.1} miring={-14} /><Figure kind="kakekWiryo" x={910} y={L} s={S} dir={-1} pose={{ ...POSE.duduk, lean: 2, head: 2, aF: [30, 46], aB: [24, 52] }} /></Arwah>
    </g>
    <rect x={0} y={L} width={1080} height={1920 - L} fill={INK} />
  </ThumbKelirTegak>
);
