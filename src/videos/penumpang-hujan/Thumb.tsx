import React from 'react';
import { Figure, Glow, INK, POSE } from '../../engine/kit';
import { BarisPohon } from '../../engine/luar';
import { Hujan, Truk } from '../../engine/truk';
import { Rim, ThumbKelir, TW, TH } from '../../engine/thumb';

// Thumbnail: ilustrasi khusus — truk tua berhenti di jalan hutan berhujan, Bagas berwajah pucat di sorot lampu,
// barisan anak pucat samar di belakang. Tokoh bergaris tepi putih bercahaya.
const PUCAT = '#e4e6e2';
export const ThumbPenumpangHujan: React.FC = () => (
  <ThumbKelir baris={['PENUMPANG', 'HUJAN']}>
    <defs>
      <radialGradient id="tw" cx={900} cy={430} r={760} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#d9a35a" /><stop offset="0.3" stopColor="#8a5424" /><stop offset="0.65" stopColor="#3a1f0c" /><stop offset="1" stopColor="#0c0603" />
      </radialGradient>
    </defs>
    <rect width={TW} height={TH} fill="url(#tw)" />
    <BarisPohon y={560} tinggi={260} col="#5a3418" seed={4} rapat={50} t={0} />
    <BarisPohon y={600} tinggi={460} col="#2a1609" seed={17} rapat={120} t={0} />
    <rect x={0} y={600} width={TW} height={120} fill="#140a05" />
    {/* barisan anak samar di belakang */}
    <g opacity={0.45}>{Array.from({ length: 8 }, (_, i) => <Figure key={i} kind={i % 3 === 1 ? 'anakPerempuan' : 'anakLaki'} x={520 + i * 42} y={604} s={2.2} dir={1} pose={POSE.berdiri} wajah={PUCAT} senyum={0.6} />)}</g>
    <Truk id="tt" x={1010} y={640} s={0.62} dir={-1} t={0.3} lampu={1} kabin={0.7} goyang={0} asap={0.4} rem={0} />
    <Glow id="tg" x={860} y={560} r={200} o={0.35} c="#ffe2a8" />
    <Rim id="trim">
      <Figure kind="anakLaki" x={690} y={632} s={4.6} dir={1} pose={{ ...POSE.berdiri, head: -2, aF: [8, 6], aB: [-4, 6] }} wajah={PUCAT} senyum={0.8} />
    </Rim>
    <Hujan t={0.4} lebat={160} o={0.3} w={TW} h={TH} panjang={40} />
    <rect x={0} y={640} width={TW} height={80} fill={INK} opacity={0.6} />
  </ThumbKelir>
);
