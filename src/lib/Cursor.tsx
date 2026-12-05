import React from 'react';
import { C, f, FPS } from '../theme';
import { clickTimes, cursorAt, WP } from './anim';

export const Cursor: React.FC<{ t: number; wps: WP[] }> = ({ t, wps }) => {
  const p = cursorAt(t, wps);
  const clicks = clickTimes(wps);
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, pointerEvents: 'none', zIndex: 50 }}>
      {clicks.map((c, i) => {
        const a = (t - c) * FPS;
        if (a < 0 || a > 12) return null;
        const w = wps.reduce((best, x) => (Math.abs(x.t - c) < Math.abs(best.t - c) ? x : best), wps[0]);
        const r = 6 + a * 3.2;
        return <div key={i} style={{ position: 'absolute', left: w.x - r, top: w.y - r, width: r * 2, height: r * 2, borderRadius: r, border: `3px solid ${C.teal}`, opacity: 1 - a / 12, boxSizing: 'border-box' }} />;
      })}
      <svg width={30} height={36} viewBox="0 0 30 36" style={{ position: 'absolute', left: p.x - 3, top: p.y - 2, direction: 'ltr' }}>
        <path d="M3 2 L3 27 L9 21 L14 32 L18 30 L13 20 L22 20 Z" fill="#fff" stroke="#111" strokeWidth={2} strokeLinejoin="round" />
      </svg>
    </div>
  );
};
export const clickSfx = (wps: WP[]) => clickTimes(wps).map((t) => ({ t, name: 'click' as const, vol: 0.14 }));
