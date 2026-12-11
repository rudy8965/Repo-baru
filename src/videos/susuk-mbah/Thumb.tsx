import React from 'react';
import { Figure, INK, POSE, kepalaDi, type Pose } from '../../engine/kit';
import { CerminUkir, Susuk } from '../../engine/jawa';
import { Lilin } from '../../engine/rumah';
import { Gebyok } from '../../engine/jawa';
import { Rim, ThumbKelirTegak } from '../../engine/thumb';
import { WajahTua } from '../../engine/wajahtua';

// Thumbnail 9:16: Mbah Sarmi muda duduk di depan cermin ukir — di cermin terpantul wajah aslinya yang tua dan penuh luka,
// tangannya memegang susuk hitam. Tokoh bergaris tepi putih bercahaya.
const L = 1580, S = 7.4;
const P: Pose = { lean: 4, head: -2, aF: [40, 118], aB: [40, 80], lF: [88, 88], lB: [84, 84] };
const K = kepalaDi(360, L, S, P, 'sarmiMuda', 1);
export const ThumbSusukMbah: React.FC = () => (
  <ThumbKelirTegak baris={['SUSUK', 'MBAH']} y={300}>
    <defs>
      <radialGradient id="tw" cx={700} cy={1000} r={1100} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#e9bb70" /><stop offset="0.3" stopColor="#a8682c" /><stop offset="0.65" stopColor="#4e2a10" /><stop offset="1" stopColor="#120804" />
      </radialGradient>
    </defs>
    <rect width={1080} height={1920} fill="url(#tw)" />
    <Gebyok x={-20} y={L} w={1120} h={1000} pintu={false} o={0.5} />
    <CerminUkir id="tc" x={760} y={L} s={1.25} t={0} pantul={<WajahTua id="twt" x={768} y={962} s={0.98} cahaya={-1} />} />
    <Lilin id="tl" x={560} y={L - 412} s={0.65} t={0.3} tinggi={160} />
    <Rim id="trim">
      <g>
        <rect x={290} y={L - 190} width={130} height={22} fill={INK} /><rect x={300} y={L - 168} width={16} height={168} fill={INK} /><rect x={394} y={L - 168} width={16} height={168} fill={INK} />
        <Figure kind="sarmiMuda" x={360} y={L} s={S} dir={1} pose={P} />
      </g>
    </Rim>
    <Susuk id="ts" x={K[0] + 66} y={K[1] + 26} s={1.6} pendar={1} />
    <rect x={0} y={L} width={1080} height={1920 - L} fill={INK} />
  </ThumbKelirTegak>
);
