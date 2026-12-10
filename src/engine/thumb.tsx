import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Grain } from './kit';
import { Fonts } from './Cerita';

export const TW = 1280, TH = 720;

/** Garis tepi putih tipis bercahaya untuk tokoh di thumbnail. */
export const Rim: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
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

/** Bingkai thumbnail: ilustrasi (children) + judul Special Elite di kiri. baris = baris judul besar. */
export const ThumbKelir: React.FC<{ baris: string[]; sub?: string; children: React.ReactNode }> = ({ baris, sub, children }) => (
  <AbsoluteFill style={{ background: '#050201' }}>
    <Fonts />
    <svg width={TW} height={TH} viewBox={`0 0 ${TW} ${TH}`}>
      {children}
      <g fontFamily="SpecialElite" fill="#f4e7cb" style={{ filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.9))' }}>
        {baris.map((b, i) => <text key={i} x={70} y={230 + i * 80} fontSize={74} letterSpacing={2}>{b}</text>)}
        {sub && <text x={74} y={230 + (baris.length - 1) * 80 + 62} fontSize={32} letterSpacing={6} fill="#e3a65a">{sub}</text>}
      </g>
      <Grain id="tgr" dark={0.5} w={TW} h={TH} />
    </svg>
  </AbsoluteFill>
);

/** Thumbnail vertikal 9:16 (1080x1920): ilustrasi penuh + judul Special Elite besar di atas. */
export const ThumbKelirTegak: React.FC<{ baris: string[]; sub?: string; y?: number; children: React.ReactNode }> = ({ baris, sub, y = 330, children }) => (
  <AbsoluteFill style={{ background: '#050201' }}>
    <Fonts />
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      {children}
      <g fontFamily="SpecialElite" fill="#f4e7cb" textAnchor="middle" style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.95))' }}>
        {baris.map((b, i) => <text key={i} x={540} y={y + i * 150} fontSize={140} letterSpacing={4}>{b}</text>)}
        {sub && <text x={540} y={y + (baris.length - 1) * 150 + 90} fontSize={44} letterSpacing={8} fill="#e3a65a">{sub}</text>}
      </g>
      <Grain id="tgrt" dark={0.5} w={1080} h={1920} />
    </svg>
  </AbsoluteFill>
);
