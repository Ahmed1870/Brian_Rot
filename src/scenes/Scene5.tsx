import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { Cam, ChapterWord, Grain, Vignette, fade, ip, easeInOut } from '../fx';
import { Briefcase, DocPaper, InkStamp, Letterhead, NoteBundle, ScriptLines, TableLamp } from '../art2';
import { Hand, LustigBust, LustigFigure, PoissonBust } from '../characters';

// S5 — The Fake Deal (2:22–3:01) — the climax

const Room: React.FC<{ children: React.ReactNode; lamp?: number }> = ({
  children,
  lamp = 1,
}) => (
  <AbsoluteFill
    style={{
      background:
        'radial-gradient(ellipse 75% 65% at 38% 44%, #33241A 0%, #1B110A 55%, #0A0603 100%)',
      overflow: 'hidden',
    }}
  >
    <div
      style={{
        position: 'absolute',
        left: 180,
        top: 130,
        width: 760,
        height: 760,
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,190,92,0.20) 0%, transparent 62%)',
        opacity: lamp,
      }}
    />
    {children}
    {/* table surface */}
    <div
      style={{
        position: 'absolute',
        left: -80,
        right: -80,
        bottom: -190,
        height: 420,
        background: 'linear-gradient(180deg, #42301C, #241708 70%)',
        transform: 'perspective(900px) rotateX(40deg)',
        transformOrigin: '50% 0%',
      }}
    />
  </AbsoluteFill>
);

const ShotTwoShot: React.FC = () => {
  const frame = useCurrentFrame();
  const flicker = 0.94 + Math.sin(frame / 7.3) * 0.03 + Math.sin(frame / 2.7) * 0.02;
  return (
    <Room lamp={flicker}>
      <Cam range={[0, 270]} s0={1} s1={1.08}>
        <TableLamp style={{ position: 'absolute', left: 470, top: 330, width: 240 }} />
        <PoissonBust worried gaze={0.7} style={{ position: 'absolute', left: 130, bottom: 120, width: 470 }} />
        <LustigBust gaze={-0.5} style={{ position: 'absolute', right: 150, bottom: 120, width: 470 }} />
        <div style={{ position: 'absolute', left: 800, bottom: 210 }}>
          <DocPaper w={300} h={210} rotate={-3} />
        </div>
      </Cam>
    </Room>
  );
};

const ShotDocument: React.FC = () => {
  const frame = useCurrentFrame();
  const slide = ip(frame, [10, 80], [0, 1], easeInOut);
  const reach = ip(frame, [120, 190], [0, 1], easeInOut);
  return (
    <Room>
      <Cam range={[0, 260]} s0={1.05} s1={1.16} x0={0} x1={-30}>
        {/* the document slides across the table */}
        <div
          style={{
            position: 'absolute',
            left: 330 + slide * 260,
            top: 190,
            transform: `rotate(${-4 + slide * 3}deg)`,
          }}
        >
          <DocPaper w={660} h={800}>
            <Letterhead />
            <ScriptLines top={320} rows={9} seed={47} />
            <InkStamp size={170} style={{ position: 'absolute', right: 70, bottom: 90 }} />
          </DocPaper>
        </div>
        {/* Lustig's hand delivers it, then drifts toward the briefcase */}
        <Hand
          style={{
            position: 'absolute',
            left: 180 + slide * 260 + reach * 560,
            top: 120 + reach * 420,
            width: 470,
            transform: `rotate(${-8 + reach * 16}deg)`,
            opacity: ip(frame, [220, 252], [1, 0]),
          }}
        />
        {/* the briefcase waits at the frame's edge */}
        <Briefcase style={{ position: 'absolute', right: -130, bottom: 130, width: 520 }} />
      </Cam>
    </Room>
  );
};

const ShotHesitation: React.FC = () => {
  const frame = useCurrentFrame();
  const breathe = 1 + Math.sin(frame / 24) * 0.006;
  return (
    <Room>
      <Cam range={[0, 280]} s0={1} s1={1.14} x0={0} x1={-24}>
        {/* Lustig in the background — he does not move at all */}
        <LustigBust gaze={0} style={{ position: 'absolute', right: 260, top: 150, width: 330, opacity: 0.82 }} />
        <div
          style={{
            position: 'absolute',
            right: 130,
            top: 40,
            width: 620,
            height: 720,
            background: 'radial-gradient(ellipse, rgba(6,4,2,0.44) 26%, rgba(6,4,2,0.22) 52%, transparent 74%)',
          }}
        />
        {/* Poisson close — lamplight on one side of the face */}
        <div style={{ transform: `scale(${breathe})`, transformOrigin: '30% 80%', position: 'absolute', inset: 0 }}>
          <PoissonBust
            worried
            gaze={frame < 130 ? -0.8 : 0.55}
            style={{ position: 'absolute', left: 120, bottom: -30, width: 730 }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(90deg, rgba(255,190,92,0.13) 0%, transparent 34%, transparent 58%, rgba(5,3,1,0.36) 92%)',
            }}
          />
          {/* the unsigned document waits on the table between them */}
          <div style={{ position: 'absolute', left: 800, bottom: 218, transform: 'rotate(-3deg)' }}>
            <DocPaper w={330} h={230}>
              <ScriptLines top={40} rows={4} seed={53} />
            </DocPaper>
          </div>
        </div>
      </Cam>
    </Room>
  );
};

const ShotBriefcase: React.FC = () => {
  const frame = useCurrentFrame();
  const open = ip(frame, [18, 64], [0, 1], easeInOut) - ip(frame, [148, 188], [0, 1], easeInOut);
  const notesIn = ip(frame, [66, 128], [0, 1], easeInOut);
  const reveal = fade(frame, 186, 214);
  const exit = ip(frame, [206, 246], [0, 760], easeInOut);
  return (
    <Room lamp={0.85}>
      <Cam range={[0, 250]} s0={1.12} s1={1.0}>
        {/* the case, macro */}
        <div style={{ opacity: 1 - reveal, position: 'absolute', left: 590, bottom: 190 }}>
          <div style={{ position: 'relative' }}>
            <div
              style={{
                position: 'absolute',
                left: 60,
                top: -58,
                opacity: notesIn * (1 - ip(frame, [140, 160], [0, 1])),
                transform: `translateY(${(1 - notesIn) * -190}px) rotate(-4deg)`,
              }}
            >
              <NoteBundle w={300} />
            </div>
            <div
              style={{
                position: 'absolute',
                left: 260,
                top: -40,
                opacity: notesIn,
                transform: `translateY(${(1 - notesIn) * -170}px) rotate(3deg)`,
              }}
            >
              <NoteBundle w={280} />
            </div>
            <Briefcase open={Math.max(0, open)} style={{ width: 720 }} />
          </div>
        </div>
        {/* pull-back: Lustig takes the case and leaves */}
        <div style={{ opacity: reveal, transform: `translateX(${exit}px)`, position: 'absolute', right: 560, bottom: 120 }}>
          <LustigFigure style={{ width: 300 }} />
          <Briefcase style={{ position: 'absolute', right: -190, bottom: 130, width: 260 }} />
        </div>
        {/* what remains: an empty chair and the papers */}
        <div style={{ opacity: reveal, position: 'absolute', left: 300, bottom: 130 }}>
          <svg width={300} height={430} viewBox="0 0 300 430">
            <path d="M60 430 L60 190 Q60 60 150 60 Q240 60 240 190 L240 430 L214 430 L214 250 L86 250 L86 430 Z" fill="#241708" stroke="#3A2812" strokeWidth={4} />
            <rect x={86} y={238} width={128} height={20} fill="#2E2010" />
          </svg>
          <div style={{ position: 'absolute', left: 190, top: 300 }}>
            <DocPaper w={230} h={170} rotate={7} />
          </div>
        </div>
      </Cam>
    </Room>
  );
};

export const Scene5: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={110}>
      <ChapterWord text="THE SECRET DEAL" dur={110} />
    </Sequence>
    <Sequence from={110} durationInFrames={270}>
      <ShotTwoShot />
    </Sequence>
    <Sequence from={380} durationInFrames={260}>
      <ShotDocument />
    </Sequence>
    <Sequence from={640} durationInFrames={280}>
      <ShotHesitation />
    </Sequence>
    <Sequence from={920} durationInFrames={250}>
      <ShotBriefcase />
    </Sequence>
    <Grain />
    <Vignette strength={0.62} />
  </AbsoluteFill>
);
