import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, delayRender, continueRender } from 'remotion';
import { FPS, Grain, H, W, lin } from './kit';
import { SHOTS } from './shots';
import { SUBS } from './subs';

export const DUR = 78.73;
export const JUDUL = 'TAWA DARI JAUH · BAGIAN 3';

let fontsReady: Promise<void> | null = null;
const loadFonts = () => {
  if (!fontsReady) {
    const list = [
      new FontFace('AlegreyaSans', `url(${staticFile('fonts/AlegreyaSans-500.woff2')})`, { weight: '500' }),
      new FontFace('Crimson', `url(${staticFile('fonts/CrimsonText-Regular.ttf')})`),
      new FontFace('SpecialElite', `url(${staticFile('fonts/special-elite.woff2')})`),
    ];
    fontsReady = Promise.all(list.map((f) => f.load())).then((fs) => { fs.forEach((f) => document.fonts.add(f)); });
  }
  return fontsReady;
};
export const Fonts: React.FC = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => { loadFonts().then(() => continueRender(h)); }, [h]);
  return null;
};

const Shot: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const [a, b, S] = SHOTS[i];
  const fadeIn = i === 0 ? 1 : lin(t, 0, 0.22, 0, 1);
  const fadeOut = i === SHOTS.length - 1 ? 1 : lin(t, b - a - 0.12, b - a, 1, 0.6);
  const id = `s${i}`;
  return (
    <AbsoluteFill style={{ background: '#050201' }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ opacity: fadeIn * fadeOut }}>
        <S t={t} id={id} />
        <Grain id={id} />
        {/* bawah gelap untuk subtitle */}
        <defs>
          <linearGradient id={`${id}-bot`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.6" stopColor="#030101" stopOpacity="0" />
            <stop offset="0.75" stopColor="#030101" stopOpacity="0.55" />
            <stop offset="1" stopColor="#020100" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill={`url(#${id}-bot)`} />
      </svg>
    </AbsoluteFill>
  );
};

const Subtitle: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const s = SUBS.find(([a, b]) => t >= a - 0.05 && t <= b + 0.2);
  if (!s) return null;
  const [a, b, txt, who, dim] = s;
  const o = Math.min(lin(t, a - 0.05, a + 0.2, 0, 1), lin(t, b - 0.05, b + 0.2, 1, 0)) * (dim ?? 1);
  const lines = txt.split('|');
  const lh = 63;
  const last = 1458;
  return (
    <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
      <g opacity={o} style={{ filter: 'drop-shadow(0 2px 6px rgba(0,0,0,0.8))' }}>
        {who && <text x={540} y={last - lh * lines.length - 4} textAnchor="middle" fontFamily="Crimson" fontSize={26} letterSpacing={6} fill="#a8916f">{who}</text>}
        {lines.map((l, i) => (
          <text key={i} x={540} y={last - lh * (lines.length - 1 - i)} textAnchor="middle" fontFamily="AlegreyaSans" fontWeight={500} fontSize={48} fill={who ? '#e9a95a' : '#f3e6c8'}>{l}</text>
        ))}
      </g>
    </svg>
  );
};

export const Tawa3: React.FC = () => (
  <AbsoluteFill style={{ background: '#050201' }}>
    <Fonts />
    <Audio src={staticFile('narasi.m4a')} />
    {SHOTS.map(([a, b], i) => (
      <Sequence key={i} from={Math.round(a * FPS)} durationInFrames={Math.round((b - a) * FPS)}>
        <Shot i={i} />
      </Sequence>
    ))}
    <svg width={W} height={H} style={{ position: 'absolute', inset: 0 }}>
      <text x={540} y={150} textAnchor="middle" fontFamily="Crimson" fontSize={34} letterSpacing={6.5} fill="#a68b69" opacity={0.9}>{JUDUL}</text>
    </svg>
    <Subtitle />
  </AbsoluteFill>
);
