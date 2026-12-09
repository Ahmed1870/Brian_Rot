import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Cam, Grain, LightShaft, Vignette, ip, easeInOut } from '../fx';
import { DocPaper, FountainPen, InkStamp, Letterhead, ScriptLines } from '../art2';
import { GrandFacade } from '../art';
import { LimoCar } from '../art2';
import { DealerBust, Hand, LustigBust, LustigFigure } from '../characters';

// S3 — Forging the Official (1:13–1:48)

const ShotDeskTop: React.FC = () => {
  const frame = useCurrentFrame();
  const slide = ip(frame, [40, 120], [0, 1], easeInOut);
  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(ellipse 80% 70% at 50% 42%, #3A2812 0%, #241708 60%, #120B04 100%)',
        overflow: 'hidden',
      }}
    >
      <Cam range={[0, 280]} s0={1.04} s1={1.12}>
        {/* scattered working papers */}
        <div style={{ position: 'absolute', left: 150, top: 120 }}>
          <DocPaper w={430} h={560} rotate={-7}>
            <ScriptLines top={60} rows={9} seed={8} />
          </DocPaper>
        </div>
        <div style={{ position: 'absolute', right: 130, top: 470 }}>
          <DocPaper w={400} h={520} rotate={6}>
            <ScriptLines top={60} rows={8} seed={14} />
          </DocPaper>
        </div>
        {/* the forged letterhead sheet slides to centre stage */}
        <div
          style={{
            position: 'absolute',
            left: 570 + (1 - slide) * 620,
            top: 90 + (1 - slide) * 130,
            transform: `rotate(${-3 + (1 - slide) * 9}deg)`,
          }}
        >
          <DocPaper w={720} h={900}>
            <Letterhead />
            <ScriptLines top={330} rows={10} seed={21} />
          </DocPaper>
        </div>
        {/* Lustig's hands arrange the stack */}
        <Hand
          style={{
            position: 'absolute',
            left: 120,
            top: -30 + ip(frame, [20, 90], [-160, 0], easeInOut),
            width: 430,
            transform: 'rotate(-96deg)',
          }}
        />
        <Hand
          style={{
            position: 'absolute',
            right: 90,
            bottom: -60 + ip(frame, [50, 130], [-170, 0], easeInOut),
            width: 430,
            transform: 'scaleX(-1) rotate(96deg)',
          }}
        />
        {/* pool of lamplight */}
        <div
          style={{
            position: 'absolute',
            left: 380,
            top: 40,
            width: 1150,
            height: 950,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(255,196,96,0.14) 0%, transparent 62%)',
          }}
        />
      </Cam>
    </AbsoluteFill>
  );
};

const ShotPen: React.FC = () => {
  const frame = useCurrentFrame();
  // pen travels along the line, then the stamp falls at f≈150
  const penX = ip(frame, [8, 128], [0, 560]);
  const penBob = Math.sin(frame / 3.1) * 5;
  const stampY = ip(frame, [134, 150], [-460, 0], easeInOut);
  const stampScale = ip(frame, [150, 162], [1, 0.94]);
  const ink = ip(frame, [10, 128], [0, 1]);
  return (
    <AbsoluteFill style={{ backgroundColor: '#1C1108', overflow: 'hidden' }}>
      <Cam range={[0, 265]} s0={1.02} s1={1.1} x0={0} x1={-30}>
        <div style={{ position: 'absolute', left: 260, top: 60 }}>
          <DocPaper w={1420} h={980} rotate={-1}>
            <Letterhead />
            {/* the line being written — an ink squiggle that grows */}
            <svg style={{ position: 'absolute', left: 120, top: 330 }} width={900} height={130} viewBox="0 0 900 130">
              <path
                d="M10 84 C 90 20, 150 116, 230 62 C 300 16, 350 108, 430 58 C 510 10, 560 104, 640 56 C 720 12, 790 92, 880 50"
                fill="none"
                stroke="#2E2416"
                strokeWidth={5}
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray={100}
                strokeDashoffset={100 - ink * 100}
              />
            </svg>
            <ScriptLines top={520} rows={5} seed={33} />
            {/* the stamp lands */}
            <div
              style={{
                position: 'absolute',
                right: 130,
                bottom: 120,
                transform: `translateY(${stampY}px) scale(${stampScale})`,
              }}
            >
              <InkStamp size={230} rotate={-11} />
            </div>
          </DocPaper>
        </div>
        {/* ink bottle */}
        <div style={{ position: 'absolute', right: 240, top: 150 }}>
          <svg width={110} height={130} viewBox="0 0 110 130">
            <rect x={30} y={8} width={50} height={26} rx={6} fill="#B08D3C" />
            <path d="M22 44 L88 44 L98 122 L12 122 Z" fill="#14100C" />
            <ellipse cx={55} cy={52} rx={26} ry={8} fill="#232A38" />
          </svg>
        </div>
        {/* the pen, mid-sentence */}
        <div
          style={{
            position: 'absolute',
            left: 330 + penX,
            top: 330 + penBob,
            transform: 'rotate(24deg)',
            opacity: frame > 132 ? 0 : 1,
          }}
        >
          <FountainPen style={{ width: 620 }} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

const ShotHotel: React.FC = () => {
  const frame = useCurrentFrame();
  const carX = ip(frame, [6, 108], [-1250, -60]);
  const walk = ip(frame, [118, 196], [0, 1], easeInOut);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#17100A' }}>
      <Cam range={[0, 245]} s0={1.02} s1={1.08} y0={6} y1={-8}>
        <GrandFacade evening style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
        {/* street */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 92, background: '#14100C' }} />
        <LimoCar
          style={{
            position: 'absolute',
            bottom: 58,
            left: 0,
            width: 900,
            transform: `translateX(${carX}px)`,
          }}
        />
        {/* businessmen leave the car and enter */}
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 700 + walk * (190 - i * 60) + i * 66,
              bottom: 74 + Math.abs(Math.sin(frame / 4 + i)) * (walk > 0 && walk < 1 ? 5 : 0),
              opacity: walk <= 0 ? 0 : 1,
              transform: `scale(${1 - walk * 0.24})`,
              transformOrigin: '50% 100%',
            }}
          >
            <DealerBust hat={i === 1 ? 'topper' : 'bowler'} style={{ width: 190 }} />
          </div>
        ))}
      </Cam>
    </AbsoluteFill>
  );
};

const ShotOrbit: React.FC = () => {
  const frame = useCurrentFrame();
  const orbit = ip(frame, [0, 260], [-1.1, 1.1]);
  const dust = Array.from({ length: 18 }).map((_, i) => {
    const rnd = (n: number) => ((Math.sin(i * 977 + n * 131) * 0.5 + 0.5) * 700) % 700;
    return { x: 300 + rnd(1), y: 120 + rnd(2) * 0.6, d: 20 + (i % 5) * 9 };
  });
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #2E2013 0%, #201405 60%, #140C04 100%)',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: -60,
          transform: `rotate(${orbit}deg) scale(${ip(frame, [0, 260], [1.03, 1.1])})`,
          transformOrigin: '50% 62%',
        }}
      >
        <LightShaft left={240} top={-40} width={330} height={880} rotate={13} opacity={0.16} />
        <LightShaft left={1180} top={-40} width={300} height={880} rotate={16} opacity={0.11} />
        {/* seated dealers along both sides */}
        {[0, 1, 2].map((i) => (
          <DealerBust
            key={`l${i}`}
            hat={i === 1 ? 'topper' : 'bowler'}
            beard={i === 2}
            style={{ position: 'absolute', left: 170 + i * 295, top: 468, width: 246 }}
          />
        ))}
        {[0, 1].map((i) => (
          <DealerBust
            key={`r${i}`}
            hat={i === 0 ? 'bowler' : 'topper'}
            flip
            style={{ position: 'absolute', right: 260 + i * 350, top: 478, width: 254 }}
          />
        ))}
        {/* Lustig standing at the head of the table */}
        <LustigFigure style={{ position: 'absolute', left: 862, top: 58, width: 235 }} />
        {/* long table */}
        <div
          style={{
            position: 'absolute',
            left: 210,
            right: 210,
            bottom: 130,
            height: 250,
            background: 'linear-gradient(180deg, #503219, #2A1A0C 70%)',
            transform: 'perspective(850px) rotateX(44deg)',
            transformOrigin: '50% 0%',
          }}
        />
        {/* dust motes in the shafts */}
        {dust.map((d, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: d.x + Math.sin(frame / d.d + i) * 14,
              top: d.y + ((frame * 0.35 + i * 47) % 420),
              width: 4.4,
              height: 4.4,
              borderRadius: '50%',
              background: 'rgba(255,230,170,0.55)',
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Scene3: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={280}>
      <ShotDeskTop />
    </Sequence>
    <Sequence from={280} durationInFrames={265}>
      <ShotPen />
    </Sequence>
    <Sequence from={545} durationInFrames={245}>
      <ShotHotel />
    </Sequence>
    <Sequence from={790} durationInFrames={260}>
      <ShotOrbit />
    </Sequence>
    <Grain />
    <Vignette />
  </AbsoluteFill>
);
