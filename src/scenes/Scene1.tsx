import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { COLORS } from '../theme';
import { Cam, CapTitle, ArabicLine, Fog, Grain, Vignette, fade, ip, easeInOut } from '../fx';
import { EiffelTower, ParisSkyline } from '../art';
import { DocPaper, Letterhead, TowerDrawing, WaxSeal } from '../art2';
import { DealerBust, Hand, LustigBust } from '../characters';

// S1 — The Impossible Offer (0:00–0:37)

const ShotAerial: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #2E1E33 0%, #6E3527 42%, #C97A3D 68%, #E8A856 100%)',
        overflow: 'hidden',
      }}
    >
      <Cam range={[0, 300]} s0={1.05} s1={1.17} y0={10} y1={-16}>
        {/* sun glow */}
        <div
          style={{
            position: 'absolute',
            left: 1050,
            top: 330,
            width: 700,
            height: 700,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(255,196,110,0.55) 0%, rgba(255,160,80,0.18) 45%, transparent 70%)',
          }}
        />
        {/* high dusk clouds */}
        <div style={{ position: 'absolute', left: 120, top: 90, width: 900, height: 120, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(70,40,60,0.35), transparent 70%)' }} />
        <div style={{ position: 'absolute', left: 1050, top: 40, width: 760, height: 100, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(80,44,58,0.30), transparent 70%)' }} />
        <div style={{ position: 'absolute', left: 480, top: 210, width: 620, height: 84, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(255,170,100,0.14), transparent 70%)' }} />
        {/* far skyline — slowest layer */}
        <ParisSkyline
          seed={21}
          tone="dusk"
          style={{
            position: 'absolute',
            bottom: 120,
            left: -60,
            width: 2100,
            opacity: 0.55,
            transform: `translateX(${ip(frame, [0, 300], [0, -14])}px)`,
          }}
        />
        {/* the tower in fog, mid distance */}
        <EiffelTower
          variant="dusk"
          style={{
            position: 'absolute',
            right: 330,
            bottom: 150,
            height: 760,
            transform: `translateX(${ip(frame, [0, 300], [0, -30])}px)`,
          }}
        />
        <Fog y={560} range={[0, 300]} drift={90} opacity={0.22} />
        {/* near rooftops — fastest layer */}
        <ParisSkyline
          seed={4}
          tone="night"
          style={{
            position: 'absolute',
            bottom: -30,
            left: -80,
            width: 2150,
            transform: `translateX(${ip(frame, [0, 300], [0, -58])}px)`,
          }}
        />
        <Fog y={760} range={[0, 300]} drift={-70} opacity={0.15} />
      </Cam>
    </AbsoluteFill>
  );
};

const ShotFile: React.FC = () => {
  const frame = useCurrentFrame();
  const handX = ip(frame, [14, 74], [560, 96], easeInOut);
  const open = ip(frame, [84, 150], [0, 1], easeInOut);
  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 90% 80% at 30% 30%, #4A3220 0%, #2A1B12 55%, #170E07 100%)',
        overflow: 'hidden',
      }}
    >
      <Cam range={[0, 245]} s0={1.02} s1={1.13} x0={0} x1={-20}>
        {/* desk */}
        <div
          style={{
            position: 'absolute',
            left: -100,
            right: -100,
            bottom: -260,
            height: 560,
            background:
              'linear-gradient(180deg, #4A2E1A 0%, #33200F 60%, #241708 100%)',
            transform: 'perspective(900px) rotateX(38deg)',
            transformOrigin: '50% 0%',
          }}
        />
        {/* lamp glow from left */}
        <div
          style={{
            position: 'absolute',
            left: -200,
            top: 60,
            width: 800,
            height: 800,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(255,196,96,0.30) 0%, transparent 65%)',
          }}
        />
        {/* the file: drawing sheet below, cover sheet opens above it */}
        <div style={{ position: 'absolute', left: 470, top: 130 }}>
          <DocPaper w={760} h={880} rotate={-2}>
            <div style={{ position: 'absolute', left: 90, top: 60 }}>
              <TowerDrawing style={{ width: 580, height: 745 }} />
            </div>
          </DocPaper>
        </div>
        <div
          style={{
            position: 'absolute',
            left: 470,
            top: 130,
            transform: `rotate(${-2 - open * 16}deg) translateX(${-open * 660}px)`,
            transformOrigin: '0% 100%',
            opacity: 1 - open * 0.25,
          }}
        >
          <DocPaper w={760} h={880}>
            <Letterhead />
            <WaxSeal size={128} style={{ position: 'absolute', right: 84, bottom: 108 }} />
            <div
              style={{
                position: 'absolute',
                left: 70,
                right: 70,
                top: 300,
                height: 2,
                background: 'rgba(110,84,44,0.4)',
              }}
            />
          </DocPaper>
        </div>
        {/* gloved hand slides in and rests on the file */}
        <div style={{ position: 'absolute', right: 150, top: 420, width: 480, height: 130, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(0,0,0,0.35), transparent 70%)', transform: `translateX(${handX}px)` }} />
        <Hand
          glove
          style={{
            position: 'absolute',
            right: 96,
            top: 252,
            width: 520,
            transform: `translateX(${handX}px) rotate(-16deg)`,
          }}
        />
      </Cam>
    </AbsoluteFill>
  );
};

const ShotDrawing: React.FC = () => {
  const frame = useCurrentFrame();
  const draw = ip(frame, [6, 84], [0.1, 1]);
  return (
    <AbsoluteFill style={{ backgroundColor: '#241708', overflow: 'hidden' }}>
      <Cam range={[0, 160]} s0={1} s1={1.22} x0={0} x1={-40} y0={0} y1={-24}>
        <div style={{ position: 'absolute', left: 210, top: -60 }}>
          <DocPaper w={1500} h={1200} rotate={-1}>
            <div style={{ position: 'absolute', left: 330, top: 90 }}>
              <TowerDrawing style={{ width: 840, height: 1010 }} drawProgress={draw} />
            </div>
          </DocPaper>
        </div>
        {/* brass compass resting at the sheet's edge */}
        <svg style={{ position: 'absolute', right: 120, top: 190, width: 150, height: 330, transform: 'rotate(16deg)' }}>
          <line x1={75} y1={10} x2={30} y2={310} stroke="#8A6A24" strokeWidth={9} />
          <line x1={75} y1={10} x2={122} y2={310} stroke="#8A6A24" strokeWidth={9} />
          <circle cx={75} cy={14} r={15} fill="#B08D3C" stroke="#7A5F22" strokeWidth={3} />
          <line x1={30} y1={310} x2={24} y2={330} stroke="#4A3A20" strokeWidth={5} />
          <line x1={122} y1={310} x2={128} y2={330} stroke="#4A3A20" strokeWidth={5} />
        </svg>
        {/* brass ruler along the bottom */}
        <div
          style={{
            position: 'absolute',
            left: 130,
            bottom: 36,
            width: 1240,
            height: 34,
            background:
              'linear-gradient(180deg, #C9A227, #8A6A24)',
            opacity: 0.9,
            transform: 'rotate(-1.4deg)',
            boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
          }}
        />
      </Cam>
    </AbsoluteFill>
  );
};

const ShotMeeting: React.FC = () => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame / 26) * 0.5;
  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #33241A 0%, #241708 58%, #170E07 100%)',
        overflow: 'hidden',
      }}
    >
      <Cam range={[0, 200]} s0={1} s1={1.09} y0={0} y1={-10}>
        {/* panelled wall + window shafts */}
        {[260, 700, 1140, 1580].map((x) => (
          <div
            key={x}
            style={{
              position: 'absolute',
              left: x,
              top: 0,
              width: 300,
              height: 640,
              border: '3px solid rgba(176,141,60,0.20)',
              background: 'rgba(255,214,140,0.045)',
            }}
          />
        ))}
        <div
          style={{
            position: 'absolute',
            left: 180,
            top: 0,
            width: 420,
            height: 900,
            background:
              'linear-gradient(180deg, rgba(255,214,140,0.20), transparent 80%)',
            clipPath: 'polygon(20% 0, 80% 0, 100% 100%, 0 100%)',
            transform: 'rotate(9deg)',
            opacity: 0.5,
          }}
        />
        {/* long table */}
        <div
          style={{
            position: 'absolute',
            left: 130,
            right: 130,
            bottom: 60,
            height: 300,
            background:
              'linear-gradient(180deg, #503219 0%, #33200F 55%, #1E1206 100%)',
            transform: 'perspective(800px) rotateX(46deg)',
            transformOrigin: '50% 0%',
            boxShadow: '0 -6px 40px rgba(0,0,0,0.4)',
          }}
        />
        {/* Lustig at the head of the table — still, hands on the desk */}
        <LustigBust style={{ position: 'absolute', left: 772, top: 196, width: 376 }} />
        <Hand style={{ position: 'absolute', left: 660, top: 672, width: 310, transform: 'rotate(58deg)' }} />
        <Hand style={{ position: 'absolute', right: 660, top: 672, width: 310, transform: 'scaleX(-1) rotate(58deg)' }} />
        <div style={{ position: 'absolute', left: 838, top: 690 }}>
          <DocPaper w={244} h={180} rotate={1.5} />
        </div>
        {/* dealers — backs of heads in the foreground */}
        <div style={{ position: 'absolute', inset: 0, transform: `rotate(${sway}deg)`, transformOrigin: '50% 100%' }}>
          <DealerBust dark hat="bowler" style={{ position: 'absolute', left: 60, bottom: -190, width: 560 }} />
        </div>
        <div style={{ position: 'absolute', inset: 0, transform: `rotate(${-sway}deg)`, transformOrigin: '50% 100%' }}>
          <DealerBust dark hat="topper" style={{ position: 'absolute', right: 40, bottom: -170, width: 590 }} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

const ShotTitle: React.FC = () => {
  const frame = useCurrentFrame();
  const match = ip(frame, [26, 66], [0, 1], easeInOut);
  const titleO = fade(frame, 76, 104);
  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #1E1428 0%, #4A2430 46%, #8A4A2E 78%, #5A3220 100%)',
        overflow: 'hidden',
      }}
    >
      {/* the real tower, monumental low angle */}
      <div style={{ opacity: match }}>
        <EiffelTower
          variant="dusk"
          style={{
            position: 'absolute',
            left: 560,
            bottom: -140,
            height: 1330,
            transform: `scale(${ip(frame, [0, 205], [1.06, 1.0])})`,
          }}
        />
      </div>
      {/* the drawing, aligned over it, dissolving away — the match cut */}
      <div style={{ opacity: 1 - match }}>
        <div
          style={{
            position: 'absolute',
            left: 560,
            bottom: -140,
            height: 1330,
            width: 798,
            background: 'rgba(231,217,184,0.92)',
            clipPath:
              'polygon(38% 100%, 46% 30%, 49% 4%, 51% 4%, 54% 30%, 62% 100%, 56% 100%, 50% 78%, 44% 100%)',
          }}
        />
        <EiffelTower
          variant="drawing"
          style={{ position: 'absolute', left: 560, bottom: -140, height: 1330 }}
        />
      </div>
      <Fog y={820} range={[0, 205]} drift={60} opacity={0.14} />
      {/* title */}
      <div
        style={{
          position: 'absolute',
          top: 120,
          left: 0,
          right: 0,
          opacity: titleO,
          padding: '0 200px',
        }}
      >
        <CapTitle size={63} spacing={7}>
          THE MAN WHO SOLD
          <br />
          THE EIFFEL TOWER TWICE
        </CapTitle>
        <div style={{ height: 30 }} />
        <ArabicLine size={47} color={COLORS.brassLight}>
          الرجل الذي باع برج إيفل مرتين
        </ArabicLine>
      </div>
    </AbsoluteFill>
  );
};

export const Scene1: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={300}>
      <ShotAerial />
    </Sequence>
    <Sequence from={300} durationInFrames={245}>
      <ShotFile />
    </Sequence>
    <Sequence from={545} durationInFrames={160}>
      <ShotDrawing />
    </Sequence>
    <Sequence from={705} durationInFrames={200}>
      <ShotMeeting />
    </Sequence>
    <Sequence from={905} durationInFrames={205}>
      <ShotTitle />
    </Sequence>
    <Grain />
    <Vignette />
  </AbsoluteFill>
);
