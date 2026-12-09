import React from 'react';
import { AbsoluteFill, Sequence, useCurrentFrame } from 'remotion';
import { ArabicLine, CapTitle, Vignette, fade, ip, easeInOut, easeOut } from '../fx';
import { EiffelTower } from '../art';
import { Bookshelf, DocPaper, PrisonBars, ScriptLines } from '../art2';
import { Hand } from '../characters';
import { COLORS, FONT } from '../theme';

// S7 — Legend vs Record (3:39–4:20). The colour drains out of the story.

const ShotFreeze: React.FC = () => {
  const frame = useCurrentFrame();
  const close = ip(frame, [10, 34], [0, 1], easeInOut);
  const drain = ip(frame, [50, 240], [0, 0.52]);
  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(ellipse 80% 70% at 50% 40%, #3A2812, #1B1108 70%)',
        overflow: 'hidden',
      }}
    >
      {/* NO camera move — the film stops breathing */}
      <div style={{ position: 'absolute', left: 590, top: 110 }}>
        <DocPaper w={740} h={880}>
          <ScriptLines top={90} rows={13} seed={91} />
        </DocPaper>
      </div>
      {/* a cover sheet swings shut in the first second, then stillness */}
      <div
        style={{
          position: 'absolute',
          left: 590,
          top: 110,
          transform: `rotate(${-13 + close * 13}deg) translateX(${(1 - close) * -120}px)`,
          transformOrigin: '0% 100%',
        }}
      >
        <div
          style={{
            width: 740,
            height: 880,
            background: 'linear-gradient(140deg, #4A3420, #33241A)',
            boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
            border: '3px solid rgba(176,141,60,0.5)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 26,
              border: '2px solid rgba(176,141,60,0.4)',
            }}
          />
        </div>
      </div>
      <Hand
        style={{
          position: 'absolute',
          left: 430,
          top: 260,
          width: 420,
          transform: `translateX(${ip(frame, [8, 34], [-180, 0], easeInOut)}px) rotate(-6deg)`,
          opacity: ip(frame, [40, 70], [1, 0]),
        }}
      />
      {/* the drain: a grey wash swallows the aged colour */}
      <div style={{ position: 'absolute', inset: 0, background: '#5A5A5C', opacity: drain, mixBlendMode: 'saturation' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(40,40,44,0.35)', opacity: drain }} />
    </AbsoluteFill>
  );
};

const ShotArchive: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ overflow: 'hidden', backgroundColor: '#232326' }}>
      <div style={{ transform: `translateX(${ip(frame, [0, 270], [0, -36])}px) scale(1.06)`, position: 'absolute', inset: 0 }}>
        <Bookshelf neutral seed={13} style={{ position: 'absolute', left: 60, top: 60, width: 1560 }} />
      </div>
      {/* a designed archival sheet — a prop, not a real document */}
      <div style={{ position: 'absolute', right: 130, top: 190, transform: 'rotate(2.4deg)' }}>
        <DocPaper w={430} h={560}>
          <div
            style={{
              fontFamily: FONT,
              fontSize: 96,
              color: '#5C4A33',
              textAlign: 'center',
              marginTop: 120,
              letterSpacing: 6,
            }}
          >
            1961
          </div>
          <div style={{ width: 200, height: 3, background: 'rgba(92,74,51,0.6)', margin: '18px auto' }} />
          <ScriptLines top={300} rows={5} seed={97} />
        </DocPaper>
      </div>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(30,30,34,0.25)' }} />
    </AbsoluteFill>
  );
};

const TIMELINE: Array<{ year: string; label: string; at: number }> = [
  { year: '1925', label: 'THE LEGEND', at: 596 },
  { year: '1935', label: 'COUNTERFEITING CASE', at: 676 },
  { year: '1947', label: 'DEATH IN CUSTODY', at: 756 },
  { year: '1961', label: 'THE STORY GAINS FAME', at: 836 },
];

const ShotTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const lineW = ip(frame, [16, 120], [0, 1], easeInOut);
  return (
    <AbsoluteFill style={{ backgroundColor: '#26262A', overflow: 'hidden' }}>
      {/* a cold pool of archive light behind the line */}
      <div
        style={{
          position: 'absolute',
          left: 260,
          top: 190,
          width: 1400,
          height: 700,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(210,205,190,0.07), transparent 65%)',
        }}
      />
      <div style={{ position: 'absolute', left: 160, right: 160, top: 300, height: 1, background: 'rgba(200,198,190,0.10)' }} />
      <div style={{ position: 'absolute', left: 160, right: 160, top: 760, height: 1, background: 'rgba(200,198,190,0.10)' }} />
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 520,
          width: 1600,
          height: 4,
          background: COLORS.brass,
          transform: `scaleX(${lineW})`,
          transformOrigin: '0% 50%',
          opacity: 0.9,
        }}
      />
      {TIMELINE.map((t, i) => {
        const o = fade(frame, t.at - 520, t.at - 520 + 22);
        const rise = ip(frame, [t.at - 520, t.at - 520 + 22], [26, 0], easeOut);
        const cx = 370 + i * 410;
        return (
          <div key={t.year} style={{ opacity: o }}>
            {/* node on the line */}
            <div
              style={{
                position: 'absolute',
                left: cx - 11,
                top: 511,
                width: 22,
                height: 22,
                borderRadius: '50%',
                background: COLORS.brassLight,
                border: '4px solid #8A6A24',
                transform: `translateY(${rise}px)`,
              }}
            />
            {/* year above the line */}
            <div
              style={{
                position: 'absolute',
                left: cx - 180,
                top: 408,
                width: 360,
                textAlign: 'center',
                fontFamily: FONT,
                fontSize: 58,
                color: COLORS.ivory,
                letterSpacing: 3,
                transform: `translateY(${rise}px)`,
              }}
            >
              {t.year}
            </div>
            {/* label below the line */}
            <div
              style={{
                position: 'absolute',
                left: cx - 180,
                top: 566,
                width: 360,
                textAlign: 'center',
                fontFamily: FONT,
                fontSize: 25,
                color: '#C9C9CE',
                letterSpacing: 2.4,
                lineHeight: 1.45,
                transform: `translateY(${-rise}px)`,
              }}
            >
              {t.label}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

const ShotRecord: React.FC = () => {
  const frame = useCurrentFrame();
  const titleO = fade(frame, 12, 40, 210, 244);
  const splitO = fade(frame, 236, 290);
  return (
    <AbsoluteFill style={{ backgroundColor: '#26262A', overflow: 'hidden' }}>
      {/* today: the real tower, neutral light */}
      <div style={{ opacity: splitO, position: 'absolute', inset: 0 }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #7E8894 0%, #B9BDC0 60%, #8E9296 100%)' }} />
        <EiffelTower variant="modern" style={{ position: 'absolute', left: 180, bottom: 0, height: 940 }} />
        {/* the record: bars of a cell, representative only */}
        <div style={{ position: 'absolute', right: 0, top: 0, width: 700, height: '100%' }}>
          <PrisonBars style={{ width: '100%', height: '100%' }} />
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 120, background: 'linear-gradient(180deg, transparent, rgba(20,20,22,0.5))' }} />
      </div>
      {/* the question, stated plainly */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          opacity: titleO,
          padding: '0 240px',
        }}
      >
        <CapTitle size={66} spacing={6}>
          THE LEGEND vs. THE RECORD
        </CapTitle>
        <div style={{ height: 34 }} />
        <ArabicLine size={46} color={COLORS.brassLight}>
          الرواية المشهورة مقابل الأدلة المتاحة
        </ArabicLine>
      </div>
    </AbsoluteFill>
  );
};

export const Scene7: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={250}>
      <ShotFreeze />
    </Sequence>
    <Sequence from={250} durationInFrames={270}>
      <ShotArchive />
    </Sequence>
    <Sequence from={520} durationInFrames={380}>
      <ShotTimeline />
    </Sequence>
    <Sequence from={900} durationInFrames={330}>
      <ShotRecord />
    </Sequence>
    <Vignette strength={0.4} />
  </AbsoluteFill>
);
