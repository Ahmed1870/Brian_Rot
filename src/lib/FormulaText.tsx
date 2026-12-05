import React from 'react';
import { REF_COLORS } from '../theme';

export const hasAr = (s: string) => /[\u0600-\u06FF]/.test(s);
export const Bi: React.FC<{ text: string; style?: React.CSSProperties }> = ({ text, style }) =>
  hasAr(text) ? <span dir="rtl" style={{ unicodeBidi: 'isolate', ...style }}>{text}</span> : <span style={style}>{text}</span>;

export function refList(text: string): string[] {
  const out: string[] = [];
  const noStr = text.replace(/"[^"]*"?/g, '""');
  const re = /\b([A-Z]{1,2}\d+)\b/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(noStr))) if (!out.includes(m[1])) out.push(m[1]);
  return out;
}
export const refColor = (text: string, ref: string) => REF_COLORS[refList(text).indexOf(ref) % REF_COLORS.length];

/** صيغة LTR مع تلوين المراجع وعزل النصوص العربية (Bidi) */
export const FormulaText: React.FC<{ text: string; colorRefs?: boolean; hiLight?: [number, number] | null; parenRainbow?: boolean; style?: React.CSSProperties }> = ({ text, colorRefs = true, hiLight, parenRainbow, style }) => {
  const parts: React.ReactNode[] = [];
  const re = /("[^"]*"?)|([A-Z]{1,2}\d+(?![A-Za-z(]))|([A-Z]+(?=\())|(\d+(?:\.\d+)?)|([()])|([\s\S])/g;
  let m: RegExpExecArray | null;
  let i = 0;
  let depth = 0;
  const pal = ['#B8860B', '#2F6FE4', '#C0392B', '#2E9E48', '#8E44C8'];
  while ((m = re.exec(text))) {
    const idx = m.index;
    const hl = hiLight && idx >= hiLight[0] && idx < hiLight[1];
    const bg = hl ? { background: '#F0B84B66', borderRadius: 3 } : {};
    if (m[1]) {
      const raw = m[1];
      const closed = raw.length > 1 && raw.endsWith('"');
      const inner = raw.slice(1, closed ? -1 : undefined);
      parts.push(<span key={i++} style={{ color: '#0B6B3A', ...bg }}>"<Bi text={inner} />{closed ? '"' : ''}</span>);
    }
    else if (m[2]) parts.push(<span key={i++} style={{ color: colorRefs ? refColor(text, m[2]) : '#222', ...bg }}>{m[2]}</span>);
    else if (m[3]) parts.push(<span key={i++} style={{ color: '#7A2E8E', fontWeight: 600, ...bg }}>{m[3]}</span>);
    else if (m[4]) parts.push(<span key={i++} style={{ color: '#1F4E9E', ...bg }}>{m[4]}</span>);
    else if (m[5]) {
      if (m[5] === '(') { parts.push(<span key={i++} style={{ color: parenRainbow ? pal[depth % 5] : '#222', fontWeight: parenRainbow ? 700 : 400 }}>(</span>); depth++; }
      else { depth = Math.max(0, depth - 1); parts.push(<span key={i++} style={{ color: parenRainbow ? pal[depth % 5] : '#222', fontWeight: parenRainbow ? 700 : 400 }}>)</span>); }
    } else parts.push(<span key={i++} style={{ ...bg }}>{m[6]}</span>);
  }
  return <span style={{ direction: 'ltr', unicodeBidi: 'isolate', whiteSpace: 'pre', textAlign: 'left', ...style }}>{parts}</span>;
};
