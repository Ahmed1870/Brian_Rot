import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Cam, ChapterWord, Grain, Vignette, fade, ip, easeInOut } from '../fx';
import { GrandFacade, ParisSkyline } from '../art';
import { Briefcase, DocPaper, LimoCar, ScriptLines, TrainCar } from '../art2';
import { DealerBust, Hand, LustigBust, LustigFigure } from '../characters';

// S6 — The Second Attempt (3:01–3:39)

const ShotTrain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(180deg, #4A3049 0%, #8A4A2E 55%, #C99048 100%)',
        overflow: 'hidden',
      }}
    >
      {/* countryside band + poles streaming past */}
      <div style={{ position: 'absolute', bottom: 300, left: 0, right: 0, height: 130, background: 'linear-gradient(180deg, #5C4020, #3A2812)' }} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 2100 - ((frame * 13 + i * 420) % 2500);
        return (
          <svg key={i} style={{ position: 'absolute', left: x, bottom: 330, width: 60, height: 330 }}>
            <line x1={28} y1={330} x2={28} y2={20} stroke="#241708" strokeWidth={9} />
            <line x1={2} y1={52} x2={56} y2={52} stroke="#241708" strokeWidth={7} />
          </svg>
        );
      })}
      <ParisSkyline seed={77} tone="dusk" style={{ position: 'absolute', bottom: 380, left: -60, width: 2050, opacity: 0.5 }} />
      {/* track bed */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 190, background: 'linear-gradient(180deg, #2A1C0E, #170E05)' }} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            bottom: 58,
            left: 2000 - ((frame * 15 + i * 300) % 2400),
            width: 130,
            height: 17,
            background: '#0F0903',
          }}
        />
      ))}
      {/* the carriage — a case on the seat, a face turned away */}
      <div style={{ position: 'absolute', inset: 0, transform: `translateY(${Math.sin(frame / 3.4) * 3}px)` }}>
        <TrainCar frame={frame} style={{ position: 'absolute', left: 300, bottom: 150, width: 1330 }} />
        <Briefcase style={{ position: 'absolute', left: 700, bottom: 330, width: 190, opacity: 0.92 }} />
        <svg style={{ position: 'absolute', left: 1130, bottom: 330, width: 120, height: 150 }}>
          <circle cx={60} cy={52} r={34} fill="#0D0906" />
          <path d="M14 96 Q60 66 106 96 L106 140 L14 140 Z" fill="#0D0906" />
          <ellipse cx={60} cy={30} rx={52} ry={10} fill="#0D0906" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

const ShotVienna: React.FC = () => {
  const frame = useCurrentFrame();
  const turn = ip(frame, [140, 185], [0, 1], easeInOut);
  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(150deg, #4A3A28 0%, #2E2013 60%, #1B1108 100%)',
        overflow: 'hidden',
      }}
    >
      <Cam range={[0, 260]} s0={1.03} s1={1.1}>
        {/* window light, right */}
        <div
          style={{
            position: 'absolute',
            right: 120,
            top: 60,
            width: 380,
            height: 640,
            background: 'linear-gradient(180deg, rgba(240,220,170,0.30), rgba(240,220,170,0.05))',
            border: '4px solid rgba(20,14,8,0.6)',
          }}
        />
        {/* Lustig behind the paper — eyes only above the fold */}
        <LustigBust gaze={frame < 140 ? 0.3 : -0.4} style={{ position: 'absolute', left: 760, top: 120, width: 400 }} />
        {/* the newspaper, held wide */}
        <div style={{ position: 'absolute', left: 480, top: 330 }}>
          <DocPaper w={960} h={640} rotate={-1}>
            <div style={{ position: 'absolute', left: 40, top: 30, right: 40, display: 'flex', gap: 36 }}>
              <div style={{ flex: 1 }}>
                <ScriptLines top={0} rows={12} seed={61} />
              </div>
              <div style={{ flex: 1 }}>
                <ScriptLines top={0} rows={12} seed={67} />
              </div>
            </div>
            <div style={{ width: '52%', height: 20, background: 'rgba(74,54,28,0.5)', margin: '26px auto 0', borderRadius: 8 }} />
          </DocPaper>
        </div>
        {/* the turning page */}
        <div
          style={{
            position: 'absolute',
            left: 480,
            top: 330,
            opacity: turn > 0 && turn < 1 ? 1 : 0,
            transform: `perspective(1100px) rotateY(${-turn * 160}deg)`,
            transformOrigin: '0% 50%',
          }}
        >
          <DocPaper w={480} h={640} />
        </div>
        {/* hands gripping the edges */}
        <Hand style={{ position: 'absolute', left: 330, top: 560, width: 330, transform: 'rotate(80deg)' }} />
        <Hand style={{ position: 'absolute', right: 320, top: 560, width: 330, transform: 'scaleX(-1) rotate(80deg)' }} />
      </Cam>
    </AbsoluteFill>
  );
};

const ShotHotelTwo: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = ip(frame, [16, 100], [0, 1], easeInOut);
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#141210' }}>
      <Cam range={[0, 130]} s0={1.05} s1={1.12}>
        <GrandFacade evening awning={false} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />
        {/* a cooler grade — a different hotel, a different year-feel */}
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(38,52,58,0.22)' }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 92, background: '#100E0C' }} />
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 560 + i * 150 + enter * 210,
              bottom: 66,
              transform: `scale(${0.94 - enter * 0.16})`,
              transformOrigin: '50% 100%',
              opacity: enter <= 0 ? 0 : 1,
            }}
          >
            <DealerBust hat={i % 2 ? 'topper' : 'bowler'} beard={i === 3} style={{ width: 168 }} />
          </div>
        ))}
        {/* the new file, carried in */}
        <div style={{ position: 'absolute', left: 900 + enter * 210, bottom: 190, transform: `rotate(-4deg) scale(${0.94 - enter * 0.16})` }}>
          <DocPaper w={120} h={150} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

const ShotMeetingTwo: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ background: 'linear-gradient(180deg, #2A2013, #180F05 70%)', overflow: 'hidden' }}
    >
      <Cam range={[0, 140]} s0={1.06} s1={1.0}>
        <div
          style={{
            position: 'absolute',
            left: 240,
            right: 240,
            bottom: 150,
            height: 230,
            background: 'linear-gradient(180deg, #4A3018, #241708)',
            transform: 'perspective(850px) rotateX(44deg)',
            transformOrigin: '50% 0%',
          }}
        />
        {[0, 1, 2].map((i) => (
          <DealerBust key={i} hat={i === 2 ? 'topper' : 'bowler'} style={{ position: 'absolute', left: 380 + i * 330, top: 350, width: 226 }} />
        ))}
        <LustigFigure style={{ position: 'absolute', right: 300, top: 130, width: 218 }} />
        <div style={{ position: 'absolute', left: 830, bottom: 330 }}>
          <DocPaper w={230} h={170} rotate={3} />
        </div>
      </Cam>
    </AbsoluteFill>
  );
};

const ShotSuspicion: React.FC = () => {
  const frame = useCurrentFrame();
  const tilt = ip(frame, [30, 70], [0, -3.4]);
  const rise = ip(frame, [96, 140], [0, 1], easeInOut);
  const streetO = fade(frame, 148, 158);
  const corridorO = fade(frame, 196, 208);
  return (
    <AbsoluteFill style={{ backgroundColor: '#100B06', overflow: 'hidden' }}>
      {/* the doubter, close */}
      <div style={{ opacity: 1 - streetO, position: 'absolute', inset: 0 }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(ellipse 70% 60% at 50% 40%, #3A2812, #170E05 75%)',
          }}
        />
        <div
          style={{
            transform: `rotate(${tilt}deg) translateY(${-rise * 330}px) translateX(${-rise * 480}px)`,
            transformOrigin: '50% 90%',
            opacity: 1 - rise * 0.4,
            position: 'absolute',
            inset: 0,
          }}
        >
          <DealerBust hat="bowler" beard style={{ position: 'absolute', left: 660, bottom: -40, width: 620 }} />
        </div>
        {/* the paper he is reading, bottom of frame */}
        <div
          style={{
            position: 'absolute',
            left: 590,
            bottom: -330 + rise * 60,
            transform: `rotate(${-5 + tilt}deg)`,
          }}
        >
          <DocPaper w={740} h={520}>
            <ScriptLines top={50} rows={8} seed={71} />
          </DocPaper>
        </div>
        {/* door light grows as he leaves */}
        <div
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            width: 130 + rise * 300,
            height: '100%',
            background: 'linear-gradient(90deg, transparent, rgba(255,214,140,0.30))',
          }}
        />
      </div>
      {/* the escape: a car tears through the street */}
      <div style={{ opacity: streetO * (1 - corridorO), position: 'absolute', inset: 0 }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #241708, #0F0A05)' }} />
        <ParisSkyline seed={83} tone="night" style={{ position: 'absolute', bottom: 170, left: -40, width: 2050 }} />
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: 560 + i * 44,
              left: ip(frame, [150, 192], [-500 - i * 260, 1500 - i * 260]),
              width: 420,
              height: 7,
              background: 'rgba(233,217,166,0.35)',
            }}
          />
        ))}
        <LimoCar
          style={{
            position: 'absolute',
            bottom: 190,
            left: 0,
            width: 860,
            transform: `translateX(${ip(frame, [150, 194], [-950, 2050])}px)`,
          }}
        />
      </div>
      {/* a dark, empty corridor */}
      <div style={{ opacity: corridorO, position: 'absolute', inset: 0, background: '#070503' }}>
        <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
          <polygon points="0,0 760,330 760,750 0,1080" fill="#120C06" />
          <polygon points="1920,0 1160,330 1160,750 1920,1080" fill="#0E0905" />
          <polygon points="760,330 1160,330 1160,750 760,750" fill="#1E150B" />
          <rect x={880} y={420} width={160} height={330} fill="#0A0603" stroke="#3A2812" strokeWidth={5} />
          <circle cx={1018} cy={596} r={8} fill="#B08D3C" />
          <polygon points="0,1080 760,750 1160,750 1920,1080" fill="#080503" />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export const Scene6: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={100}>
      <ChapterWord text="THE SECOND ATTEMPT" dur={100} />
    </Sequence>
    <Sequence from={100} durationInFrames={270}>
      <ShotTrain />
    </Sequence>
    <Sequence from={370} durationInFrames={260}>
      <ShotVienna />
    </Sequence>
    <Sequence from={630} durationInFrames={130}>
      <ShotHotelTwo />
    </Sequence>
    <Sequence from={760} durationInFrames={140}>
      <ShotMeetingTwo />
    </Sequence>
    <Sequence from={900} durationInFrames={240}>
      <ShotSuspicion />
    </Sequence>
    <Grain />
    <Vignette />
  </AbsoluteFill>
);
