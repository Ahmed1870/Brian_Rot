import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { ArabicLine, Cam, CapTitle, Fog, Grain, Vignette, fade, ip, easeInOut } from '../fx';
import { EiffelTower, ParisSkyline } from '../art';
import { Briefcase, DocPaper, InkStamp, Letterhead, NoteBundle, ScriptLines } from '../art2';
import { Hand, PoissonBust } from '../characters';
import { COLORS } from '../theme';

// S8 — How the Trick Worked (4:20–5:00)

// — the montage: five quick, calm shots, each with its own camera move —
const MontDoc: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#1C1108', overflow: 'hidden' }}>
    <Cam range={[0, 84]} s0={1.1} s1={1.3} x0={0} x1={-40}>
      <div style={{ position: 'absolute', left: 430, top: 90 }}>
        <DocPaper w={1060} h={900}>
          <Letterhead />
          <ScriptLines top={330} rows={9} seed={103} />
          <InkStamp size={210} style={{ position: 'absolute', right: 90, bottom: 110 }} />
        </DocPaper>
      </div>
    </Cam>
  </AbsoluteFill>
);

const MontDoor: React.FC = () => {
  const frame = useCurrentFrame();
  const ajar = ip(frame, [10, 74], [0, 1], easeInOut);
  return (
    <AbsoluteFill style={{ backgroundColor: '#120C06', overflow: 'hidden' }}>
      <Cam range={[0, 84]} s0={1.04} s1={1.14}>
        <div style={{ position: 'absolute', left: 660, top: 40, width: 600, height: 1040, background: '#241708', border: '6px solid #3A2812' }} />
        <div
          style={{
            position: 'absolute',
            left: 690,
            top: 70,
            width: 540,
            height: 1010,
            background: 'linear-gradient(160deg, #33220F, #1B1108)',
            transform: `perspective(1200px) rotateY(${ajar * 24}deg)`,
            transformOrigin: '0% 50%',
          }}
        >
          <div style={{ position: 'absolute', left: 60, top: 80, right: 60, height: 330, border: '3px solid rgba(176,141,60,0.4)' }} />
          <div style={{ position: 'absolute', left: 60, top: 470, right: 60, height: 330, border: '3px solid rgba(176,141,60,0.4)' }} />
          <circle cx={470} cy={560} r={17} fill="#B08D3C" />
        </div>
        {/* light spilling through the gap */}
        <div
          style={{
            position: 'absolute',
            left: 690,
            top: 70,
            width: 540 * ajar * 0.9,
            height: 1010,
            background: 'linear-gradient(90deg, rgba(255,196,96,0.34), transparent)',
          }}
        />
      </Cam>
    </AbsoluteFill>
  );
};

const MontCase: React.FC = () => (
  <AbsoluteFill
    style={{
      background: 'radial-gradient(ellipse 75% 65% at 50% 42%, #3A2812, #170E05 78%)',
      overflow: 'hidden',
    }}
  >
    <Cam range={[0, 84]} s0={1.02} s1={1.18} y0={0} y1={-16}>
      <Briefcase style={{ position: 'absolute', left: 620, top: 330, width: 680 }} />
      <div style={{ position: 'absolute', left: 800, top: 218, transform: 'rotate(-5deg)' }}>
        <NoteBundle w={330} />
      </div>
      <div style={{ position: 'absolute', left: 700, top: 262, transform: 'rotate(3deg)' }}>
        <NoteBundle w={300} />
      </div>
    </Cam>
  </AbsoluteFill>
);

const MontFace: React.FC = () => (
  <AbsoluteFill
    style={{
      background: 'radial-gradient(ellipse 70% 60% at 36% 44%, #33241A, #0D0803 78%)',
      overflow: 'hidden',
    }}
  >
    <Cam range={[0, 84]} s0={1} s1={1.12}>
      <PoissonBust worried gaze={-0.7} style={{ position: 'absolute', left: 590, bottom: -20, width: 720 }} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(255,190,92,0.12), transparent 45%, rgba(5,3,1,0.4))',
        }}
      />
    </Cam>
  </AbsoluteFill>
);

const MontTower: React.FC = () => (
  <AbsoluteFill
    style={{
      background: 'linear-gradient(180deg, #2E1E33 0%, #7A3B2E 55%, #D98E4A 100%)',
      overflow: 'hidden',
    }}
  >
    <Cam range={[0, 84]} s0={1.12} s1={1.02}>
      <EiffelTower variant="dusk" style={{ position: 'absolute', left: 640, bottom: 90, height: 900 }} />
      <ParisSkyline seed={109} tone="dusk" style={{ position: 'absolute', bottom: 30, left: -40, width: 2050 }} />
    </Cam>
  </AbsoluteFill>
);

// — the file closes; the four words land on its cover —
const WORDS = ['AUTHORITY', 'SECRECY', 'GREED', 'TRUST'];
const ShotWords: React.FC = () => {
  const frame = useCurrentFrame();
  const close = ip(frame, [14, 46], [0, 1], easeInOut);
  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse 80% 70% at 50% 40%, #33241A, #140C04 78%)',
        overflow: 'hidden',
      }}
    >
      {/* desk + open file that gets closed */}
      <div style={{ position: 'absolute', left: 520, top: 120 }}>
        <DocPaper w={880} h={840}>
          <ScriptLines top={80} rows={13} seed={113} />
        </DocPaper>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 520,
          top: 120,
          transform: `rotate(${-11 + close * 11}deg) translateX(${(1 - close) * -110}px)`,
          transformOrigin: '0% 100%',
          opacity: ip(frame, [40, 58], [1, 0]),
        }}
      >
        <DocPaper w={880} h={840} />
      </div>
      <Hand
        style={{
          position: 'absolute',
          left: 380,
          top: 300,
          width: 440,
          transform: 'rotate(-4deg)',
          opacity: ip(frame, [52, 76], [1, 0]),
        }}
      />
      {/* the closed case file — dark leather, brass corners */}
      <div
        style={{
          position: 'absolute',
          left: 520,
          top: 120,
          width: 880,
          height: 840,
          opacity: fade(frame, 44, 60),
          background: 'linear-gradient(145deg, #3B2A1A, #241708)',
          border: '3px solid rgba(176,141,60,0.55)',
          boxShadow: '0 30px 70px rgba(0,0,0,0.6)',
        }}
      >
        <div style={{ position: 'absolute', inset: 30, border: '2px solid rgba(176,141,60,0.35)' }} />
        {/* the verdict, word by word */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0 60px',
          }}
        >
          <div
            style={{
              fontFamily: "'CairoLocal', sans-serif",
              fontSize: 57,
              letterSpacing: 5,
              color: COLORS.ivory,
              textAlign: 'center',
              lineHeight: 1.5,
              textShadow: '0 2px 12px rgba(0,0,0,0.6)',
            }}
          >
            {WORDS.map((w, i) => (
              <span key={w} style={{ opacity: fade(frame, 78 + i * 44, 78 + i * 44 + 20) }}>
                {w}
                {i < WORDS.length - 1 ? ' — ' : ''}
              </span>
            ))}
          </div>
          <div style={{ height: 30 }} />
          <div style={{ opacity: fade(frame, 262, 282) }}>
            <ArabicLine size={43} color={COLORS.brassLight}>
              السلطة — السرية — الطمع — الثقة
            </ArabicLine>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// — pull-back at sunset; the city keeps moving, the tower does not —
const ShotPullback: React.FC = () => {
  const frame = useCurrentFrame();
  const lights = ip(frame, [120, 280], [0.25, 1]);
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #241430 0%, #6E3527 48%, #C97A3D 76%, #8A4A2E 100%)',
        overflow: 'hidden',
      }}
    >
      <Cam range={[0, 310]} s0={1.22} s1={1.0}>
        <div
          style={{
            position: 'absolute',
            left: 1150,
            top: 240,
            width: 620,
            height: 620,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,196,110,0.5), transparent 65%)',
          }}
        />
        <EiffelTower variant="dusk" style={{ position: 'absolute', left: 660, bottom: 110, height: 920 }} />
        <div style={{ opacity: lights }}>
          <ParisSkyline seed={127} tone="dusk" style={{ position: 'absolute', bottom: 60, left: -50, width: 2080 }} />
        </div>
        <ParisSkyline seed={131} tone="night" style={{ position: 'absolute', bottom: -16, left: -70, width: 2120 }} />
        <Fog y={700} range={[0, 310]} drift={80} opacity={0.13} />
      </Cam>
    </AbsoluteFill>
  );
};

// — the last card —
const ShotClosing: React.FC = () => {
  const frame = useCurrentFrame();
  const en = fade(frame, 34, 66);
  const ar = fade(frame, 76, 106);
  return (
    <AbsoluteFill style={{ backgroundColor: '#070403', overflow: 'hidden' }}>
      {/* the tower, one last time, barely there */}
      <EiffelTower
        variant="night"
        style={{ position: 'absolute', left: 700, bottom: -60, height: 900, opacity: 0.30 }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '0 220px',
        }}
      >
        <div style={{ opacity: en }}>
          <CapTitle size={60} spacing={6}>
            THE TOWER NEVER CHANGED HANDS.
          </CapTitle>
        </div>
        <div style={{ height: 36 }} />
        <div style={{ opacity: ar }}>
          <ArabicLine size={48} color={COLORS.brassLight}>
            البرج لم يتغير مالكه أبدًا
          </ArabicLine>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Scene8: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={84}>
      <MontDoc />
    </Sequence>
    <Sequence from={84} durationInFrames={84}>
      <MontDoor />
    </Sequence>
    <Sequence from={168} durationInFrames={84}>
      <MontCase />
    </Sequence>
    <Sequence from={252} durationInFrames={84}>
      <MontFace />
    </Sequence>
    <Sequence from={336} durationInFrames={84}>
      <MontTower />
    </Sequence>
    <Sequence from={420} durationInFrames={280}>
      <ShotWords />
    </Sequence>
    <Sequence from={700} durationInFrames={310}>
      <ShotPullback />
    </Sequence>
    <Sequence from={1010} durationInFrames={190}>
      <ShotClosing />
    </Sequence>
    <Sequence from={0} durationInFrames={1010}>
      <Grain opacity={0.045} />
    </Sequence>
    <Vignette strength={0.5} />
  </AbsoluteFill>
);
