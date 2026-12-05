import { CellView } from './ExcelApp';
import { PERF, FIRST_ROW, LAST_ROW, FORMULAS, VALUES, HEADERS, fmt, FCol, SALES_HEADERS, salesRow, SALES_ROWS } from './model';
import { hasAr } from './FormulaText';
import { isErr } from './engine';
import { typedCount, typeEnd } from './anim';

export type CFRule = { letters: string[]; contains: string; fill: string; color: string };
export type PerfState = {
  hdr: string[]; filled: Partial<Record<FCol, number>>; gSet?: 'G' | 'G_NESTED'; hOr?: number;
  overrides?: Record<string, CellView | null>; cf?: CFRule[];
};
const HDR_FILL = '#DDEBF7';
export function perfGetter(s: PerfState) {
  return (l: string, r: number): CellView | null => {
    const key = `${l}${r}`;
    if (s.overrides && key in s.overrides) return s.overrides[key];
    if (r === 1) return HEADERS[l] && (s.hdr.includes(l)) ? { text: HEADERS[l], bold: true, fill: HDR_FILL, align: 'c' } : null;
    if (r < FIRST_ROW || r > LAST_ROW) return null;
    const row = PERF[r - FIRST_ROW];
    let cv: CellView | null = null;
    if (l === 'A') cv = { text: row.label };
    else if (l === 'B') cv = { text: row.sales.toLocaleString('en-US'), align: 'r' };
    else if (l === 'C') cv = { text: (row.margin * 100).toFixed(1) + '%', align: 'r' };
    else if (l === 'D') cv = { text: row.code, align: 'c' };
    else if (l === 'E') cv = { text: row.isNew, align: 'c' };
    else if (l === 'F' || l === 'G' || l === 'H' || l === 'I') {
      const n = s.filled[l] ?? 0;
      if (r - 1 > n) return null;
      const i = r - FIRST_ROW;
      let v; let f;
      if (l === 'F') { v = VALUES.F[i]; f = FORMULAS.F(r); }
      else if (l === 'G') { const g = s.gSet ?? 'G'; v = VALUES[g][i]; f = FORMULAS[g](r); }
      else if (l === 'H') { const or = i < (s.hOr ?? 0); v = or ? VALUES.H[i] : VALUES.H_AND[i]; f = or ? FORMULAS.H(r) : FORMULAS.H_AND(r); }
      else { v = VALUES.I[i]; f = FORMULAS.I(r); }
      cv = { text: fmt(v, l), f, align: isErr(v) ? 'c' : undefined };
    }
    if (cv && s.cf) for (const rule of s.cf) if (rule.letters.includes(l) && cv.text.includes(rule.contains)) cv = { ...cv, fill: rule.fill, color: rule.color };
    return cv;
  };
}
export function salesGetter() {
  return (l: string, r: number): CellView | null => {
    const ci = 'ABCDEFGHIJK'.indexOf(l);
    if (r === 1) return { text: SALES_HEADERS[ci], bold: true, fill: HDR_FILL, align: 'c' };
    if (r - 1 > SALES_ROWS) return null;
    const t = salesRow(r - 1)[ci];
    const numeric = [0, 6, 7, 8, 9, 10].includes(ci);
    return { text: t, align: numeric ? 'r' : hasAr(t) ? 'r' : 'l' };
  };
}
/** كتابة حرفًا حرفًا: النص الظاهر حتى الزمن t */
export function typing(t: number, t0: number, text: string, speed = 1) {
  const k = typedCount(t, t0, text.length, speed);
  return { shown: text.slice(0, k), end: typeEnd(t0, text.length, speed), active: t >= t0 };
}
export const span = (text: string, sub: string): [number, number] => { const i = text.indexOf(sub); return [i, i + sub.length]; };
export type Ev = { t: number; name: 'click' | 'pop' | 'ding' | 'chime' | 'whoosh' | 'typing' | 'tick'; vol: number; dur?: number; rate?: number };
export const typeEv = (t0: number, len: number, speed = 1): Ev => ({ t: t0, name: 'typing', vol: 0.11, dur: typeEnd(t0, len, speed) - t0 + 0.12, rate: speed });
