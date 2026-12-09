import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { COLORS } from '../theme';
import { Cam, CapTitle, Fog, Grain, Vignette, fade, ip } from '../fx';
import { EiffelTower, ParisSkyline, RadioMast, srand } from '../art';
import { LimoCar } from '../art2';

// S2 — Why It Seemed Possible (0:37–1:13)

const Crowd: React.FC<{ seed?: number; width?: number; tone?: string }> = ({
  seed = 5,
  width = 1700,
  tone = '#2A1B12',
}) => {
  const rnd = srand(seed);
  const people: React.ReactNode[] = [];
  for (let i = 0; i < 46; i++) {
    const x = rnd() * width;
    const s = 0.7 + rnd() * 0.75;
    const y = 60 + rnd() * 46;
    people.push(
      <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
        <circle cx={0} cy={0} r={11} fill={tone} />
        <path d="M-13 44 L-9 10 L9 10 L13 44 Z" fill={tone} />
        <ellipse cx={0} cy={-8} rx={16} ry={4} fill={tone} />
        <path d="M-9 -8 C-9 -22 9 -22 9 -8 Z" fill={tone} />
      </g>,
    );
  }
  return (
    <svg viewBox={`0 0 ${width} 120`} style={{ width, height: 120 }}>
      {people}
    </svg>
  );
};

const ShotExpo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #93A7B4 0%, #C9BC97 55%, #DCC79C 100%)',
        overflow: 'hidden',
      }}
    >
      <Cam range={[0, 300]} s0={1.03} s1={1.1} x0={14} x1={-22}>
        {/* exhibition hall with glass arch, left */}
        <svg viewBox="0 0 900 420" style={{ position: 'absolute', left: -60, bottom: 210, width: 980, opacity: 0.9 }}>
          <path d="M40 420 L40 240 Q450 20 860 240 L860 420 Z" fill="rgba(214,222,216,0.5)" stroke="#5C4A33" strokeWidth={5} />
          {[0.2, 0.4, 0.6, 0.8].map((t, i) => (
            <path key={i} d={`M ${40 + t * 60} 420 L ${40 + t * 60} ${300 - t * 120} Q 450 ${20 + t * 30} ${860 - t * 60} ${300 - t * 120} L ${860 - t * 60} 420`} fill="none" stroke="rgba(92,74,51,0.5)" strokeWidth={3} />
          ))}
          <rect x={30} y={408} width={840} height={14} fill="#5C4A33" />
        </svg>
        <ParisSkyline seed={31} tone="day" style={{ position: 'absolute', bottom: 96, left: -40, width: 2050 }} />
        {/* the brand-new tower, 1889 paint */}
        <EiffelTower variant="day" style={{ position: 'absolute', right: 300, bottom: 190, height: 880 }} />
        {/* flags */}
        {[1150, 1230, 1310].map((x, i) => (
          <g key={x}>
            <svg style={{ position: 'absolute', left: x, top: 130 + i * 26, width: 90, height: 660 }}>
              <line x1={6} y1={0} x2={6} y2={660} stroke="#4A3826" strokeWidth={4} />
              <polygon points="6,4 62,16 6,30" fill={i === 1 ? '#8E2F24' : '#33506E'} />
            </svg>
          </g>
        ))}
        {/* crowd on the esplanade */}
        <div style={{ position: 'absolute', bottom: 58, left: 60, transform: `translateX(${ip(frame, [0, 300], [0, 26])}px)` }}>
          <Crowd seed={9} width={1750} />
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 90,
            background: 'linear-gradient(180deg, #B39B6B, #8A6F45)',
          }}
        />
      </Cam>
    </AbsoluteFill>
  );
};

const ShotTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const morph = ip(frame, [60, 190], [0, 1]);
  const labelO = fade(frame, 96, 126, 216, 246);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#241708' }}>
      {/* 1889 layer fades as 1925 takes over */}
      <AbsoluteFill style={{ opacity: 1 - morph }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #93A7B4, #DCC79C)' }} />
        <EiffelTower variant="day" style={{ position: 'absolute', right: 330, bottom: 170, height: 860 }} />
        <ParisSkyline seed={31} tone="day" style={{ position: 'absolute', bottom: 90, left: -40, width: 2050 }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: morph }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #3A2A3E 0%, #7A4630 62%, #A86A3C 100%)' }} />
        <EiffelTower variant="dusk" style={{ position: 'absolute', right: 330, bottom: 170, height: 860 }} />
        <ParisSkyline seed={31} tone="dusk" style={{ position: 'absolute', bottom: 90, left: -40, width: 2050 }} />
        {/* a period car crosses the new Paris */}
        <LimoCar
          style={{
            position: 'absolute',
            bottom: 66,
            left: 0,
            width: 760,
            transform: `translateX(${ip(frame, [70, 250], [-820, 1560])}px)`,
          }}
        />
        {/* shopfront signs — abstract period boards */}
        {[120, 420, 1450, 1700].map((x, i) => (
          <div
            key={x}
            style={{
              position: 'absolute',
              left: x,
              bottom: 330 + (i % 2) * 60,
              width: 190,
              height: 54,
              background: i % 2 ? '#5A1F16' : '#2C2115',
              border: `2px solid ${COLORS.brass}`,
              opacity: 0.92,
            }}
          >
            <div style={{ height: 8, background: 'rgba(233,217,166,0.5)', margin: '12px 16px 6px' }} />
            <div style={{ height: 6, background: 'rgba(233,217,166,0.35)', margin: '0 26px' }} />
          </div>
        ))}
      </AbsoluteFill>
      <div style={{ position: 'absolute', top: 96, left: 0, right: 0, opacity: labelO }}>
        <CapTitle size={54} spacing={12} color={COLORS.ivory}>
          PARIS — 1925
        </CapTitle>
      </div>
    </AbsoluteFill>
  );
};

const Worker: React.FC<{ x: number; y: number; s?: number; brush?: boolean }> = ({
  x,
  y,
  s = 1,
  brush = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-52} r={15} fill="#1E150D" />
    <path d="M-13 -56 C-13 -68 13 -68 13 -56 L13 -52 L-13 -52 Z" fill="#1E150D" />
    <path d="M-14 -38 L14 -38 L18 34 L8 34 L4 -8 L-2 34 L-14 34 Z" fill="#1E150D" />
    <path
      d={brush ? 'M12 -30 L44 6 L38 14 L8 -16 Z' : 'M-12 -30 L-36 8 L-28 14 L-6 -14 Z'}
      fill="#1E150D"
    />
    {brush && <rect x={40} y={8} width={7} height={26} fill="#8A6A24" transform="rotate(38 44 20)" />}
  </g>
);

const ShotMaintenance: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #6E5136 0%, #4A3420 60%, #33241A 100%)',
        overflow: 'hidden',
      }}
    >
      <Cam range={[0, 260]} s0={1.05} s1={1.05} x0={30} x1={-46}>
        {/* far lattice layer — depth behind the working face */}
        <EiffelTower
          variant="night"
          style={{ position: 'absolute', left: -260, top: -1420, height: 2900, opacity: 0.32 }}
        />
        {/* a colossal section of lattice fills the frame */}
        <EiffelTower
          variant="day"
          style={{ position: 'absolute', left: 330, top: -1250, height: 2500, opacity: 0.96 }}
        />
        {/* diagonal shaft of daylight */}
        <div
          style={{
            position: 'absolute',
            left: -300,
            top: -200,
            width: 1500,
            height: 1500,
            background:
              'linear-gradient(115deg, rgba(255,226,160,0.13) 0%, rgba(255,226,160,0.05) 42%, transparent 68%)',
            transform: 'rotate(8deg)',
          }}
        />
        {/* scaffolding planks */}
        {[300, 560, 820].map((y, i) => (
          <div key={y}>
            <div
              style={{
                position: 'absolute',
                left: -40,
                top: y,
                width: 2050,
                height: 26,
                background: 'linear-gradient(180deg, #7A5A30, #5C4020)',
                boxShadow: '0 12px 26px rgba(0,0,0,0.4)',
              }}
            />
            <svg style={{ position: 'absolute', left: 0, top: y - 6, width: 1920, height: 60 }}>
              <line x1={200 + i * 300} y1={0} x2={340 + i * 300} y2={56} stroke="#4A3420" strokeWidth={10} />
              <line x1={340 + i * 300} y1={0} x2={200 + i * 300} y2={56} stroke="#4A3420" strokeWidth={10} />
            </svg>
          </div>
        ))}
        <svg viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          <Worker x={600} y={230} s={2.05} brush />
          <Worker x={1180} y={495} s={1.9} />
          <Worker x={800} y={745} s={2.15} brush />
        </svg>
        {/* fresh paint where the brush has just passed */}
        <div style={{ position: 'absolute', left: 690, top: 250, width: 210, height: 44, background: 'rgba(46,32,18,0.55)', transform: 'rotate(24deg)', borderRadius: 10 }} />
        {/* rope + bucket hanging from the middle plank */}
        <svg style={{ position: 'absolute', left: 1560, top: 560, width: 90, height: 300 }}>
          <line x1={45} y1={0} x2={45} y2={218} stroke="#2A1D10" strokeWidth={5} />
          <path d="M16 224 L74 224 L68 292 L22 292 Z" fill="#31402E" stroke="#1E150D" strokeWidth={3} />
          <ellipse cx={45} cy={224} rx={29} ry={6} fill="#20281E" />
        </svg>
        {/* paint pot + brush on the nearest plank */}
        <div style={{ position: 'absolute', left: 1330, top: 788 }}>
          <svg width={90} height={70} viewBox="0 0 90 70">
            <path d="M14 18 L76 18 L70 66 L20 66 Z" fill="#31402E" stroke="#1E150D" strokeWidth={3} />
            <ellipse cx={45} cy={18} rx={31} ry={7} fill="#20281E" />
            <rect x={52} y={-16} width={8} height={36} fill="#8A6A24" transform="rotate(24 56 0)" />
          </svg>
        </div>
        {/* drifting dust in the light */}
        {Array.from({ length: 22 }).map((_, i) => {
          const rnd = srand(i * 13 + 2);
          const dx = Math.sin(frame / (34 + i * 2) + i) * 16;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: rnd() * 1850,
                top: rnd() * 900,
                width: 5,
                height: 5,
                borderRadius: '50%',
                background: 'rgba(255,230,170,0.5)',
                transform: `translate(${dx}px, ${(frame * 0.24 + i * 40) % 130}px)`,
              }}
            />
          );
        })}
      </Cam>
    </AbsoluteFill>
  );
};

const ShotRadio: React.FC = () => {
  const frame = useCurrentFrame();
  const worldX = ip(frame, [0, 110], [0, -760]) + ip(frame, [150, 250], [0, 560]);
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #2E1E33 0%, #6E3527 55%, #B06A38 100%)',
        overflow: 'hidden',
      }}
    >
      <div style={{ position: 'absolute', inset: 0, transform: `translateX(${worldX}px)`, width: 2900 }}>
        <ParisSkyline seed={17} tone="dusk" style={{ position: 'absolute', bottom: 130, left: 0, width: 2900, opacity: 0.75 }} />
        {/* transmission mast */}
        <RadioMast frame={frame} style={{ position: 'absolute', left: 330, bottom: 210, height: 700 }} />
        {/* the tower, waiting to take the signal back */}
        <EiffelTower variant="dusk" style={{ position: 'absolute', left: 1980, bottom: 170, height: 820 }} />
        <Fog y={640} range={[0, 260]} drift={70} opacity={0.13} />
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 120,
          background: 'linear-gradient(180deg, transparent, rgba(10,6,3,0.55))',
        }}
      />
    </AbsoluteFill>
  );
};

export const Scene2: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={300}>
      <ShotExpo />
    </Sequence>
    <Sequence from={300} durationInFrames={260}>
      <ShotTransition />
    </Sequence>
    <Sequence from={560} durationInFrames={260}>
      <ShotMaintenance />
    </Sequence>
    <Sequence from={820} durationInFrames={260}>
      <ShotRadio />
    </Sequence>
    <Grain />
    <Vignette />
  </AbsoluteFill>
);
