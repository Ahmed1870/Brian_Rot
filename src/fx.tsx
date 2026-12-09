import React, { useMemo } from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import { COLORS, FONT } from './theme';

// ── helpers ──────────────────────────────────────────────────────────────────
export const ip = (
  frame: number,
  input: [number, number],
  output: [number, number],
  easing?: (t: number) => number,
): number =>
  interpolate(frame, input, output, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });

export const easeInOut = Easing.inOut(Easing.ease);
export const easeOut = Easing.out(Easing.ease);
export const easeIn = Easing.in(Easing.ease);

// fade helper: in at a→b, out at c→d (all local frames)
export const fade = (
  frame: number,
  a: number,
  b: number,
  c?: number,
  d?: number,
): number => {
  const into = ip(frame, [a, b], [0, 1], easeOut);
  if (c === undefined || d === undefined) return into;
  return Math.min(into, ip(frame, [c, d], [1, 0], easeIn));
};

// ── camera wrapper: slow cinematic move over a shot's local range ────────────
export const Cam: React.FC<{
  range: [number, number];
  s0?: number;
  s1?: number;
  x0?: number;
  x1?: number;
  y0?: number;
  y1?: number;
  children: React.ReactNode;
}> = ({ range, s0 = 1, s1 = 1, x0 = 0, x1 = 0, y0 = 0, y1 = 0, children }) => {
  const frame = useCurrentFrame();
  const scale = ip(frame, range, [s0, s1], easeInOut);
  const x = ip(frame, range, [x0, x1], easeInOut);
  const y = ip(frame, range, [y0, y1], easeInOut);
  return (
    <AbsoluteFill
      style={{
        transform: `scale(${scale}) translate(${x}px, ${y}px)`,
        transformOrigin: '50% 50%',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// ── film grain (past scenes only) ────────────────────────────────────────────
const NOISE_URI =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/></filter><rect width='300' height='300' filter='url(#n)' opacity='0.6'/></svg>`,
  );

export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.055 }) => {
  const frame = useCurrentFrame();
  const gx = (Math.floor(frame / 2) % 7) * 37;
  const gy = (Math.floor(frame / 3) % 5) * 53;
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `url("${NOISE_URI}")`,
        backgroundPosition: `${gx}px ${gy}px`,
        opacity,
        mixBlendMode: 'overlay',
        pointerEvents: 'none',
      }}
    />
  );
};

// ── vignette ─────────────────────────────────────────────────────────────────
export const Vignette: React.FC<{ strength?: number }> = ({
  strength = 0.55,
}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse 90% 78% at 50% 46%, transparent 52%, rgba(5,3,2,${strength}) 100%)`,
      pointerEvents: 'none',
    }}
  />
);

// ── drifting fog band ────────────────────────────────────────────────────────
export const Fog: React.FC<{
  y: number;
  range: [number, number];
  drift?: number;
  opacity?: number;
  h?: number;
}> = ({ y, range, drift = 130, opacity = 0.16, h = 300 }) => {
  const frame = useCurrentFrame();
  const x = ip(frame, range, [0, drift], easeInOut);
  return (
    <div
      style={{
        position: 'absolute',
        left: -420,
        top: y,
        width: 2800,
        height: h,
        transform: `translateX(${x}px)`,
        background:
          'radial-gradient(ellipse 42% 50% at 30% 50%, rgba(232,220,196,0.85), transparent 70%), radial-gradient(ellipse 38% 46% at 68% 46%, rgba(220,205,178,0.7), transparent 70%)',
        opacity,
        pointerEvents: 'none',
      }}
    />
  );
};

// ── shaft of light (window / lamp motivated) ─────────────────────────────────
export const LightShaft: React.FC<{
  left: number;
  top: number;
  width: number;
  height: number;
  rotate?: number;
  opacity?: number;
}> = ({ left, top, width, height, rotate = 18, opacity = 0.13 }) => (
  <div
    style={{
      position: 'absolute',
      left,
      top,
      width,
      height,
      background:
        'linear-gradient(180deg, rgba(255,214,140,0.9), rgba(255,214,140,0.12) 75%, transparent)',
      clipPath: 'polygon(18% 0, 82% 0, 100% 100%, 0 100%)',
      transform: `rotate(${rotate}deg)`,
      transformOrigin: '50% 0%',
      opacity,
      mixBlendMode: 'screen',
      pointerEvents: 'none',
    }}
  />
);

// ── typography ───────────────────────────────────────────────────────────────
export const CapTitle: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
  spacing?: number;
  weight?: number;
}> = ({ children, size = 64, color = COLORS.ivory, spacing = 10 }) => (
  <div
    style={{
      fontFamily: FONT,
      fontSize: size,
      letterSpacing: spacing,
      color,
      textAlign: 'center',
      textShadow: '0 3px 22px rgba(0,0,0,0.65)',
      lineHeight: 1.25,
    }}
  >
    {children}
  </div>
);

export const ArabicLine: React.FC<{
  children: React.ReactNode;
  size?: number;
  color?: string;
}> = ({ children, size = 44, color = COLORS.ivory }) => (
  <div
    dir="rtl"
    style={{
      fontFamily: FONT,
      fontSize: size,
      color,
      textAlign: 'center',
      textShadow: '0 3px 18px rgba(0,0,0,0.6)',
      lineHeight: 1.5,
    }}
  >
    {children}
  </div>
);

// lower-third name tag with brass rule
export const NameTag: React.FC<{
  text: string;
  range: [number, number];
  side?: 'left' | 'right';
}> = ({ text, range, side = 'left' }) => {
  const frame = useCurrentFrame();
  const o = fade(frame, range[0], range[0] + 18, range[1] - 18, range[1]);
  const slide = ip(frame, [range[0], range[0] + 18], [side === 'left' ? -26 : 26, 0], easeOut);
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 134,
        [side]: 90,
        opacity: o,
        transform: `translateX(${slide}px)`,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          width: 54,
          height: 3,
          background: COLORS.brass,
          marginBottom: 12,
          marginLeft: side === 'right' ? 'auto' : 0,
        }}
      />
      <div
        style={{
          fontFamily: FONT,
          fontSize: 34,
          letterSpacing: 7,
          color: COLORS.ivory,
          textShadow: '0 2px 14px rgba(0,0,0,0.8)',
          textAlign: side,
        }}
      >
        {text}
      </div>
    </div>
  );
};

// centred chapter word (THE SECRET DEAL / THE SECOND ATTEMPT)
export const ChapterWord: React.FC<{ text: string; dur: number }> = ({
  text,
  dur,
}) => {
  const frame = useCurrentFrame();
  const o = fade(frame, 6, 30, dur - 26, dur - 4);
  const scale = ip(frame, [0, dur], [1.04, 1], easeInOut);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A0705',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: o,
      }}
    >
      <div style={{ transform: `scale(${scale})` }}>
        <CapTitle size={58} spacing={14}>
          {text}
        </CapTitle>
        <div
          style={{
            width: 120,
            height: 2,
            background: COLORS.brass,
            margin: '26px auto 0',
            opacity: 0.85,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const useMemoOnce = useMemo;
