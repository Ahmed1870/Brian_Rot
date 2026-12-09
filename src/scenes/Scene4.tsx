import React from 'react';
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { Cam, Grain, NameTag, Vignette, ip } from '../fx';
import { EiffelTower, ParisSkyline } from '../art';
import { TowerDrawing } from '../art2';
import { DealerBust, LustigBust, LustigFigure, PoissonBust } from '../characters';

// S4 — Choosing the Victim (1:48–2:22)

const ShotShoulder: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #2C1E12 0%, #1E1206 70%, #140C04 100%)',
        overflow: 'hidden',
      }}
    >
      <Cam range={[0, 260]} s0={1.02} s1={1.1} x0={0} x1={-26}>
        {/* the drawing on the table, centre of attention */}
        <div
          style={{
            position: 'absolute',
            left: 700,
            top: 470,
            transform: 'perspective(700px) rotateX(52deg) rotate(-2deg)',
            transformOrigin: '50% 100%',
          }}
        >
          <div style={{ background: '#E7D9B8', padding: '26px 60px', boxShadow: '0 18px 44px rgba(0,0,0,0.5)' }}>
            <TowerDrawing style={{ width: 330, height: 424 }} />
          </div>
        </div>
        {/* dealers' faces beyond the table */}
        <DealerBust hat="bowler" style={{ position: 'absolute', left: 560, top: 130, width: 240 }} />
        <DealerBust hat="topper" beard style={{ position: 'absolute', left: 900, top: 104, width: 256 }} />
        <DealerBust hat="bowler" style={{ position: 'absolute', right: 330, top: 140, width: 232 }} />
        {/* Lustig over the shoulder — foreground silhouette */}
        <div style={{ position: 'absolute', left: -140, bottom: -260, width: 760 }}>
          <LustigBust gaze={0.4} style={{ width: '100%' }} />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(90deg, rgba(8,5,2,0.88) 30%, rgba(8,5,2,0.25) 78%, transparent)',
            }}
          />
        </div>
        <NameTag text="VICTOR LUSTIG" range={[36, 226]} side="right" />
      </Cam>
    </AbsoluteFill>
  );
};

const ShotLimo: React.FC = () => {
  const frame = useCurrentFrame();
  const vib = Math.sin(frame / 2.2) * 2.2;
  return (
    <AbsoluteFill style={{ backgroundColor: '#0C0A09', overflow: 'hidden' }}>
      {/* windows with Paris streaming past */}
      {[150, 1010].map((x, wi) => (
        <div
          key={wi}
          style={{
            position: 'absolute',
            left: x,
            top: 120,
            width: 760,
            height: 470,
            borderRadius: 26,
            overflow: 'hidden',
            border: '14px solid #1A1512',
            background: 'linear-gradient(180deg, #6E4630, #A8763E)',
          }}
        >
          <ParisSkyline
            seed={wi === 0 ? 41 : 53}
            tone="dusk"
            style={{
              position: 'absolute',
              bottom: 30,
              left: 0,
              width: 1500,
              transform: `translateX(${-((frame * 6.5 + wi * 500) % 760)}px)`,
            }}
          />
          <EiffelTower
            variant="dusk"
            style={{
              position: 'absolute',
              bottom: 60,
              height: 330,
              left: 900 - ((frame * 6.5 + wi * 500) % 1500),
              opacity: 0.85,
            }}
          />
          {/* glass reflection */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(115deg, rgba(255,255,255,0.20) 0%, transparent 34%, rgba(255,255,255,0.07) 60%, transparent 80%)',
            }}
          />
        </div>
      ))}
      {/* cabin pillars + passengers in silhouette */}
      <div style={{ position: 'absolute', left: 880, top: 0, width: 110, height: 1080, background: '#12100D' }} />
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${vib}px)` }}>
        <DealerBust dark hat="bowler" style={{ position: 'absolute', left: 330, bottom: -240, width: 480 }} />
        <DealerBust dark hat="topper" style={{ position: 'absolute', right: 300, bottom: -230, width: 500 }} />
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: 190,
          background: 'linear-gradient(180deg, transparent, #060505)',
        }}
      />
    </AbsoluteFill>
  );
};

const ShotTowerVisit: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #584A63 0%, #9A6A44 58%, #C99048 100%)',
        overflow: 'hidden',
      }}
    >
      <Cam range={[0, 240]} s0={1} s1={2.05} x0={0} x1={-160} y0={0} y1={190}>
        <EiffelTower variant="dusk" style={{ position: 'absolute', left: 620, bottom: 60, height: 1010 }} />
        <ParisSkyline seed={61} tone="dusk" style={{ position: 'absolute', bottom: 40, left: -30, width: 2000, opacity: 0.7 }} />
        {/* the party of dealers, small before the giant */}
        {[0, 1, 2, 3].map((i) => (
          <DealerBust
            key={i}
            hat={i % 2 ? 'topper' : 'bowler'}
            style={{ position: 'absolute', left: 420 + i * 92, bottom: 18, width: 118 }}
          />
        ))}
        <LustigFigure style={{ position: 'absolute', left: 830, bottom: 26, width: 96 }} />
      </Cam>
      {/* ground haze */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 130, background: 'linear-gradient(180deg, transparent, rgba(30,18,8,0.5))' }} />
    </AbsoluteFill>
  );
};

const ShotPoissonCU: React.FC = () => {
  const frame = useCurrentFrame();
  const gaze = interpolate(
    frame,
    [10, 62, 96, 148, 182, 234, 258],
    [-1, -1, 1, 1, -0.9, -0.9, 0.2],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(150deg, #3A2A3E 0%, #5C3423 60%, #33200F 100%)',
        overflow: 'hidden',
      }}
    >
      {/* the tower behind him, out of focus in spirit */}
      <EiffelTower
        variant="dusk"
        style={{ position: 'absolute', right: 120, bottom: 40, height: 900, opacity: 0.4 }}
      />
      <Cam range={[0, 260]} s0={1} s1={1.13} x0={0} x1={-18}>
        {/* Lustig, small and perfectly calm in the distance */}
        <LustigFigure style={{ position: 'absolute', right: 520, bottom: 55, width: 128, opacity: 0.95 }} />
        {/* Poisson — the decision forming on his face */}
        <PoissonBust
          gaze={gaze}
          worried
          style={{ position: 'absolute', left: 190, bottom: -60, width: 760 }}
        />
      </Cam>
      <NameTag text="ANDRÉ POISSON" range={[44, 226]} side="right" />
    </AbsoluteFill>
  );
};

export const Scene4: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={260}>
      <ShotShoulder />
    </Sequence>
    <Sequence from={260} durationInFrames={260}>
      <ShotLimo />
    </Sequence>
    <Sequence from={520} durationInFrames={240}>
      <ShotTowerVisit />
    </Sequence>
    <Sequence from={760} durationInFrames={260}>
      <ShotPoissonCU />
    </Sequence>
    <Grain />
    <Vignette />
  </AbsoluteFill>
);
