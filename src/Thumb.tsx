import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Bedong, Figure, Glow, Grain, INK } from './kit';
import { CurtainWindow, Crib, LampShelf } from './props';
import { Fonts } from './Video';

/** Thumbnail khusus (ilustrasi baru, bukan potongan adegan): Sari menjaga ranjang bayi, bayangan perempuan di tirai. */
const TW = 1280, TH = 720;

const Rim: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <g>
    <defs>
      <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
        <feMorphology in="SourceAlpha" operator="dilate" radius="1.8" result="d" />
        <feFlood floodColor="#fff6e4" />
        <feComposite in2="d" operator="in" result="w" />
        <feGaussianBlur in="w" stdDeviation="2.2" result="wb" />
        <feMerge><feMergeNode in="wb" /><feMergeNode in="w" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    <g filter={`url(#${id})`}>{children}</g>
  </g>
);

export const ThumbTawa3: React.FC = () => (
  <AbsoluteFill style={{ background: '#050201' }}>
    <Fonts />
    <svg width={TW} height={TH} viewBox={`0 0 ${TW} ${TH}`}>
      <defs>
        <radialGradient id="tw" cx={820} cy={300} r={760} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#e9bb70" /><stop offset="0.3" stopColor="#b97a34" /><stop offset="0.65" stopColor="#5e3414" /><stop offset="1" stopColor="#120804" />
        </radialGradient>
        <linearGradient id="tf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b0d07" /><stop offset="1" stopColor="#050201" /></linearGradient>
      </defs>
      <rect width={TW} height={TH} fill="url(#tw)" />
      <rect x={0} y={0} width={TW} height={22} fill={INK} />
      <LampShelf id="tl" x={1170} y={300} s={0.7} t={0.4} />
      {/* jendela dengan bayangan perempuan berambut panjang, kepala miring */}
      <g transform="translate(560 70) scale(0.86)">
        <CurtainWindow id="tcw" x={0} y={40} w={410} h={450} t={0.6}>
          <g opacity={0.9}>
            <defs><filter id="thb" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter></defs>
            <g fill="#1a0c05" filter="url(#thb)">
              <path d="M 185 175 C 120 190 95 250 95 330 L 97 470 L 333 470 L 335 330 C 335 250 310 190 245 175 Z" />
              <g transform="rotate(20 215 170)">
                <path d="M 169 70 C 145 160 137 260 145 380 C 175 360 185 260 189 170 L 241 170 C 245 260 259 350 287 372 C 291 260 283 160 261 70 Z" />
                <ellipse cx={215} cy={98} rx={48} ry={60} />
                <rect x={197} y={140} width={36} height={50} />
              </g>
            </g>
          </g>
        </CurtainWindow>
      </g>
      <rect x={0} y={560} width={TW} height={160} fill="url(#tf)" />
      {/* ranjang bayi + bedong */}
      <Crib x={830} y={590} w={300} h={260} bars={8}>
        <Bedong id="tb" x={150} y={-150} s={2.1} gunting={1} />
      </Crib>
      {/* Sari menoleh ke jendela, memegang gunting */}
      <Rim id="trim">
        <Figure kind="sari" x={440} y={600} s={4.9} dir={1} pose={{ lean: 4, head: -10, aF: [78, 12], aB: [-6, 12], lF: [5, 3], lB: [-5, 3] }} />
      </Rim>
      <Glow id="tg" x={300} y={360} r={420} o={0.12} c="#000" />
      {/* judul */}
      <g fontFamily="SpecialElite" fill="#f4e7cb" style={{ filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.9))' }}>
        <text x={70} y={230} fontSize={74} letterSpacing={2}>TAWA</text>
        <text x={70} y={310} fontSize={74} letterSpacing={2}>DARI JAUH</text>
        <text x={74} y={372} fontSize={32} letterSpacing={6} fill="#e3a65a">BAGIAN 3</text>
      </g>
      <Grain id="tgr" dark={0.5} w={TW} h={TH} />
    </svg>
  </AbsoluteFill>
);
