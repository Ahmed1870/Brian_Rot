import React from 'react';
import { C } from '../theme';
import { CAIRO, INTER } from './fonts';
import { prog } from './anim';
import { FormulaText } from './FormulaText';

const TONES = { navy: C.navy, teal: C.teal, accent: C.accent, red: '#C0392B', green: '#1E8449' };
type Tone = keyof typeof TONES;
const popStyle = (t: number, at: number): React.CSSProperties | null => {
  if (t < at) return null;
  const p = prog(t, at, at + 0.28);
  return { opacity: p, transform: `translateY(${(1 - p) * 14}px) scale(${0.94 + 0.06 * p})` };
};
export const Chip: React.FC<{ x: number; y: number; w: number; t: number; at: number; text: string; tone?: Tone; size?: number }> = ({ x, y, w, t, at, text, tone = 'navy', size = 24 }) => {
  const ps = popStyle(t, at);
  if (!ps) return null;
  const dark = tone !== 'accent';
  return <div dir="rtl" style={{ position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', padding: '10px 18px', borderRadius: 14, background: TONES[tone], color: dark ? '#fff' : C.navy, fontFamily: CAIRO, fontWeight: 700, fontSize: size, whiteSpace: 'nowrap', textAlign: 'center', zIndex: 40, ...ps }}>{text}</div>;
};
export const Card: React.FC<{ x: number; y: number; w: number; t: number; at: number; title: string; tone?: Tone; children: React.ReactNode }> = ({ x, y, w, t, at, title, tone = 'navy', children }) => {
  const ps = popStyle(t, at);
  if (!ps) return null;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', borderRadius: 14, overflow: 'hidden', border: `2px solid ${TONES[tone]}`, background: '#fff', zIndex: 40, ...ps }}>
      <div dir="rtl" style={{ background: TONES[tone], color: tone === 'accent' ? C.navy : '#fff', fontFamily: CAIRO, fontWeight: 700, fontSize: 22, padding: '6px 16px', whiteSpace: 'nowrap' }}>{title}</div>
      <div dir="rtl" style={{ padding: '10px 16px', fontFamily: CAIRO, fontSize: 20, color: C.navy, lineHeight: '32px' }}>{children}</div>
    </div>
  );
};
export const Line: React.FC<{ t: number; at: number; children: React.ReactNode; color?: string }> = ({ t, at, children, color }) => {
  if (t < at) return <div style={{ height: 32 }} />;
  const p = prog(t, at, at + 0.25);
  return <div style={{ opacity: p, whiteSpace: 'nowrap', color }}>{children}</div>;
};
export const Code: React.FC<{ text: string; size?: number; rainbow?: boolean; wrap?: boolean }> = ({ text, size = 17, rainbow, wrap }) => (
  <div style={{ direction: 'ltr', fontFamily: INTER, fontSize: size, lineHeight: `${size + 8}px`, background: C.light, borderRadius: 8, padding: '6px 10px', textAlign: 'left', whiteSpace: wrap ? 'normal' : 'pre', wordBreak: 'break-all' }}>
    <FormulaText text={text} colorRefs={false} parenRainbow={rainbow} style={{ whiteSpace: wrap ? 'normal' : 'pre' }} />
  </div>
);
export const Key: React.FC<{ x: number; y: number; t: number; at: number; until: number; text: string }> = ({ x, y, t, at, until, text }) => {
  if (t < at || t > until) return null;
  return <div style={{ position: 'absolute', left: x, top: y, padding: '6px 16px', borderRadius: 8, background: '#222', color: '#fff', fontFamily: INTER, fontWeight: 600, fontSize: 20, border: '2px solid #777', zIndex: 45, direction: 'ltr' }}>{text}</div>;
};
export const Badge: React.FC = () => (
  <div dir="rtl" style={{ position: 'absolute', left: 1500, top: 956, width: 400, textAlign: 'center', padding: '4px 0', borderRadius: 10, background: C.accent, color: C.navy, fontFamily: CAIRO, fontWeight: 700, fontSize: 20, zIndex: 30 }}>بيانات توضيحية</div>
);
