import React from 'react';

/**
 * Arwah: tokoh di dalamnya tampil samar — pendar pucat kebiruan di sekeliling siluet,
 * tubuh sedikit tembus pandang, tepi bergetar halus. o = kekuatan (0..1).
 */
export const Arwah: React.FC<{ id: string; o?: number; t?: number; children: React.ReactNode }> = ({ id, o = 1, t = 0, children }) => (
  <g opacity={o}>
    <defs>
      <filter id={`${id}-p`} x="-40%" y="-40%" width="180%" height="180%">
        <feMorphology in="SourceAlpha" operator="dilate" radius={3} result="d" />
        <feFlood floodColor="#dfe8ea" />
        <feComposite in2="d" operator="in" result="w" />
        <feGaussianBlur in="w" stdDeviation={14} />
      </filter>
      <filter id={`${id}-b`} x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.02 0.06" numOctaves={1} seed={Math.floor(t * 8) % 5} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={4} />
      </filter>
    </defs>
    <g filter={`url(#${id}-p)`} opacity={0.55}>{children}</g>
    <g filter={`url(#${id}-b)`} opacity={0.62}>{children}</g>
  </g>
);
