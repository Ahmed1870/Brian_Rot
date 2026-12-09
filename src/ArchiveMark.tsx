import React from 'react';
import { useCurrentFrame } from 'remotion';
import { COLORS, FONT } from './theme';
import { ip } from './fx';

// THE CASE ARCHIVE MARK — the WhatsApp number as an engraved case-file plate.
// Present from frame 0 to frame 9000, bottom-right inside the safe area.
// It never blinks, never moves, and appears nowhere else in the film.
export const ArchiveMark: React.FC = () => {
  const frame = useCurrentFrame();
  // Golden sweep across the plate: once at the reveal (frames 8–105),
  // then one subtle pass every 600 frames. The number itself never changes.
  const sweepPos = ((): number => {
    if (frame < 130) return ip(frame, [8, 108], [125, -25]);
    const ph = frame % 600;
    if (ph < 105) return ip(ph, [0, 105], [125, -25]);
    return -25;
  })();

  return (
    <div
      style={{
        position: 'absolute',
        right: 46,
        bottom: 38,
        width: 458,
        padding: 2.5,
        background:
          'linear-gradient(135deg, #7A5C1E 0%, #E9D9A6 28%, #9A7A2C 52%, #E9D9A6 76%, #7A5C1E 100%)',
        borderRadius: 7,
        boxShadow: '0 10px 30px rgba(0,0,0,0.55)',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 5,
          background: 'rgba(13,10,7,0.66)',
          boxShadow:
            'inset 0 1px 0 rgba(233,217,166,0.35), inset 0 -8px 18px rgba(0,0,0,0.5)',
          padding: '9px 18px 11px',
        }}
      >
        {/* engraved corner screws */}
        {[
          { left: 7, top: 7 },
          { right: 7, top: 7 },
          { left: 7, bottom: 7 },
          { right: 7, bottom: 7 },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              width: 7,
              height: 7,
              borderRadius: '50%',
              background:
                'radial-gradient(circle at 35% 30%, #F2E4B8, #8A6A24 70%)',
              ...pos,
            }}
          />
        ))}
        <div
          style={{
            fontFamily: FONT,
            fontSize: 12.5,
            letterSpacing: 4.5,
            color: COLORS.brass,
            textAlign: 'center',
            opacity: 0.92,
          }}
        >
          THE CASE ARCHIVE MARK
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 34,
            letterSpacing: 3.5,
            color: '#EFE3BC',
            textAlign: 'center',
            lineHeight: 1.22,
            textShadow: '0 1px 0 rgba(0,0,0,0.7), 0 0 14px rgba(233,217,166,0.14)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          2010 · 6417 · 3353
        </div>
        {/* travelling light reflection */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(103deg, transparent 42%, rgba(255,240,200,0.16) 50%, transparent 58%)',
            backgroundSize: '250% 100%',
            backgroundPosition: `${sweepPos}% 0`,
          }}
        />
      </div>
    </div>
  );
};
