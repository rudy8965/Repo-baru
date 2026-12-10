import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { FPS, Figure, Grain, gait, key } from './kit';
import { Fonts } from './Cerita';
import { LatarDepan, LatarDesa, LatarHutan, LatarMakam, LatarSawah, TANAH } from './luar';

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
