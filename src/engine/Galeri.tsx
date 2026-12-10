import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Backdrop, FPS, Figure, POSE, PRESET, NamaPreset, gait, Grain } from './kit';
import { Fonts } from './Cerita';

/** Lembar pratinjau semua preset tokoh (baris atas berdiri, baris bawah berjalan). */
export const GaleriTokoh: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const nama = Object.keys(PRESET) as NamaPreset[];
  const per = 6;
  return (
    <AbsoluteFill>
      <Fonts />
      <svg width={1080} height={1920}>
        <Backdrop id="gal" lx={540} ly={700} r={1400} floor={1880} />
        {nama.map((n, i) => {
          const row = Math.floor(i / per), col = i % per;
          const x = 95 + col * 178, y = 470 + row * 760;
          return (
            <g key={n}>
              <Figure kind={n} x={x} y={y} s={2.6} pose={POSE.berdiri} />
              <Figure kind={n} x={x} y={y + 310} s={2.6} pose={gait(t * 5 + i)} />
              <text x={x} y={y + 360} textAnchor="middle" fontFamily="AlegreyaSans" fontSize={26} fill="#f3e6c8">{n}</text>
            </g>
          );
        })}
        <Grain id="galg" />
      </svg>
    </AbsoluteFill>
  );
};
