import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { Backdrop, Bayangan, Cam, FPS, Figure, Grain, H, INK, NamaPose, NamaPreset, POSE, W, berjalan, gait, key } from './kit';
import { Kursi, LampShelf, Meja, Pintu, Teplok } from './props';
import { Fonts } from './Cerita';

/** Lembar semua pose (dengan bayangan lantai dari satu lampu di tengah atas). */
export const GaleriGerak: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const nama = Object.keys(POSE) as NamaPose[];
  const lampu = { x: 540, y: 200 };
  return (
    <AbsoluteFill>
      <Fonts />
      <svg width={1080} height={1920}>
        <Backdrop id="gg" lx={540} ly={260} r={1500} floor={1900} />
        <LampShelf id="ggl" x={540} y={260} t={t} />
        {nama.map((n, i) => {
          const col = i % 3, row = Math.floor(i / 3);
          const x = 200 + col * 340, y = 620 + row * 380;
          const lant = { ...lampu };
          return (
            <g key={n}>
              <rect x={x - 160} y={y} width={320} height={6} fill={INK} opacity={0.6} />
              {n === 'duduk' && <Kursi x={x - 6} y={y} s={3} />}
              <Bayangan id={`gb${i}`} lampu={lant} lantai={y} di={x}>
                <Figure kind={i % 2 ? 'bayu' : 'sari'} x={x} y={y} s={3} pose={POSE[n]} />
              </Bayangan>
              <text x={x} y={y + 46} textAnchor="middle" fontFamily="AlegreyaSans" fontSize={28} fill="#f3e6c8">{n}</text>
            </g>
          );
        })}
        <Grain id="ggg" />
      </svg>
    </AbsoluteFill>
  );
};

/** Adegan uji: kamar dengan teplok di meja, pintu terbuka pelan, tokoh berjalan melewati lampu. Bayangan lantai + dinding. */
export const UjiBayangan: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const lampu = { x: 560, y: 1000 };
  const bx = key(t, [[0, 120], [6, 960]]);
  return (
    <AbsoluteFill>
      <Fonts />
      <svg width={1080} height={1920}>
        <Backdrop id="ub" lx={lampu.x} ly={lampu.y - 60} r={900} floor={1300} lantaiTerang={1} />
        <Cam z={1} cx={540} cy={1100}>
          <Pintu id="ubp" x={760} y={1300} w={190} h={420} buka={key(t, [[0, 0], [2, 0], [4, 0.7]])} cahaya={0.5} dalam="#9fb0c8" />
          <Bayangan id="ubb" lampu={lampu} lantai={1300} di={bx} dinding={1.45}>
            <Figure kind="bayu" x={bx} y={1300} s={5.4} pose={gait(t * 5.5)} />
          </Bayangan>
          <Meja x={470} y={1300} w={180} h={150} />
          <Teplok id="ubt" x={560} y={1150} t={t} />
          <Bayangan id="ubs" lampu={lampu} lantai={1300} di={250}>
            <Figure kind="nenek" x={250} y={1300} s={5.4} pose={POSE.duduk} />
          </Bayangan>
          <Kursi x={244} y={1300} s={5.4 * 0.9} />
        </Cam>
        <Grain id="ubg" />
      </svg>
    </AbsoluteFill>
  );
};

/** Uji jalan natural: tiga tokoh berjalan dengan berjalan() — cek kaki tidak meluncur, lutut, lengan, naik-turun pinggul. */
export const UjiJalan: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const baris: [string, number, number, number][] = [['raka', 540, 5, 300], ['sarmiMuda', 1160, 5, 260], ['tetangga', 1780, 5, 240]];
  return (
    <AbsoluteFill style={{ background: '#d8c3a0' }}>
      <svg width={W} height={H}>
        {baris.map(([k, y, s, jarak]) => {
          const w = berjalan(t, [[0, 120], [4, 120 + jarak * 3]], s, k as NamaPreset, { terus: true });
          return (
            <g key={k}>
              <rect x={0} y={y} width={W} height={4} fill="#5a4630" />
              {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 100} y={y} width={2} height={20} fill="#5a4630" />)}
              <Figure kind={k as NamaPreset} x={w.x} y={y} s={s} dir={1} pose={w.pose} />
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
