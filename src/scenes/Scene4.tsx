import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FPS } from '../theme';
import { CUES, SCENE_BOUNDS } from '../timing';
import { ExcelApp } from '../lib/ExcelApp';
import { Cursor, clickSfx } from '../lib/Cursor';
import { Card, Line, Badge, Chip } from '../lib/Overlays';
import { PERF_LAYOUT as L, cellCenter, cellRect } from '../lib/geometry';
import { perfGetter, typing, typeEv, span, Ev } from '../lib/sheetData';
import { prog, WP } from '../lib/anim';
import { FORMULAS, VALUES, fmt } from '../lib/model';
import { CellView } from '../lib/ExcelApp';

const S0 = SCENE_BOUNDS[3];
const Q = CUES[4];
const SHEETS = ['المبيعات', 'المنتجات', 'الفروع', 'أداء الفروع'];
const HDR = 'مكافأة؟';
const AND = FORMULAS.H_AND(2);
const OR = FORMULAS.H(2);
const NOT = '=NOT(F2="حقق الهدف")';
const T_H1 = S0 + 0.5, T_H = T_H1 + 0.35, T_HENTER = typing(0, 0, HDR).end + T_H + 0.4;
const T_AND = Q.type + 0.2, T_AND_END = typing(T_AND, T_AND, AND).end, T_AND_ENTER = T_AND_END + 0.5;
const T_FILL = Math.max(Q.fill + 0.3, T_AND_ENTER + 1.5);
const SP_O = 1.5;
const T_OR = Q.or + 0.3, T_OR_END = typing(T_OR, T_OR, OR, SP_O).end, T_OR_ENTER = T_OR_END + 0.5, T_FILL2 = T_OR_ENTER + 0.9;
const T_NOT = Q.not + 0.25, T_NOT_END = typing(T_NOT, T_NOT, NOT).end, T_NOT_ENTER = T_NOT_END + 0.4, T_NOT_DEL = Q.syn - 0.5;
const fh = (r: number) => { const c = cellRect(L, 'H', r); return { x: c.x + c.w - 2, y: c.y + c.h - 2 }; };
export const WPS4: WP[] = [
  { t: S0, x: 1000, y: 600 }, { t: T_H1, ...cellCenter(L, 'H', 1), click: true },
  { t: T_AND_ENTER + 0.6, x: 1000, y: 700 }, { t: T_FILL - 0.4, ...fh(2) }, { t: T_FILL, ...fh(2), dbl: true },
  { t: T_OR - 0.8, ...cellCenter(L, 'H', 2), dbl: true },
  { t: T_FILL2 - 0.4, ...fh(2) }, { t: T_FILL2, ...fh(2), dbl: true },
  { t: Q.not - 0.2, ...cellCenter(L, 'K', 2), click: true }, { t: T_NOT_DEL, ...cellCenter(L, 'K', 2) },
  { t: Q.syn + 0.3, ...cellCenter(L, 'H', 2), click: true }, { t: Q.syn + 2, x: 1000, y: 800 },
];
export const SFX4: Ev[] = [
  ...clickSfx(WPS4), typeEv(T_H, HDR.length), typeEv(T_AND, AND.length), typeEv(T_OR, OR.length, SP_O), typeEv(T_NOT, NOT.length),
  { t: T_AND_ENTER + 0.1, name: 'ding', vol: 0.12 }, { t: T_FILL + 1.0, name: 'chime', vol: 0.12 }, { t: T_FILL2 + 1.0, name: 'chime', vol: 0.12 },
  { t: T_NOT_ENTER + 0.1, name: 'ding', vol: 0.12 }, { t: Q.lang, name: 'pop', vol: 0.12 }, { t: Q.newb, name: 'pop', vol: 0.12 }, { t: Q.syn, name: 'pop', vol: 0.12 }, { t: Q.final, name: 'pop', vol: 0.12 },
  { t: T_NOT_DEL, name: 'tick', vol: 0.12 },
];
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const t = S0 + frame / FPS;
  const hdrOn = t >= T_HENTER;
  const andOn = t >= T_AND_ENTER;
  const fillN = t < T_FILL ? (andOn ? 1 : 0) : 1 + Math.floor(prog(t, T_FILL, T_FILL + 1.0) * 47);
  let hOr = 0;
  if (t >= T_OR_ENTER) hOr = 1;
  if (t >= T_FILL2) hOr = 1 + Math.floor(prog(t, T_FILL2, T_FILL2 + 1.0) * 47);
  const ov: Record<string, CellView | null> = {};
  if (t >= T_NOT_ENTER && t < T_NOT_DEL) ov.K2 = { text: 'TRUE', f: NOT, align: 'c' };
  const getCell = perfGetter({ hdr: ['A', 'B', 'C', 'D', 'E', 'F', 'G', ...(hdrOn ? ['H'] : [])], filled: { F: 48, G: 48, H: Math.max(fillN, hOr > 0 ? 1 : 0) }, hOr, overrides: ov });
  let edit: { letter: string; row: number; text: string } | null = null;
  if (t >= T_H && t < T_HENTER) edit = { letter: 'H', row: 1, text: typing(t, T_H, HDR).shown };
  if (t >= T_AND && t < T_AND_ENTER) edit = { letter: 'H', row: 2, text: typing(t, T_AND, AND).shown };
  if (t >= T_OR && t < T_OR_ENTER) edit = { letter: 'H', row: 2, text: typing(t, T_OR, OR, SP_O).shown };
  if (t >= T_NOT && t < T_NOT_ENTER) edit = { letter: 'K', row: 2, text: typing(t, T_NOT, NOT).shown };
  let selection: { from: [string, number]; to: [string, number] } = { from: ['H', 1], to: ['H', 1] };
  if (t >= T_HENTER) selection = { from: ['H', 2], to: ['H', 2] };
  if (t >= T_FILL + 1.0 && t < T_OR - 0.8) selection = { from: ['H', 2], to: ['H', 49] };
  if (t >= T_OR - 0.8) selection = { from: ['H', 2], to: ['H', 2] };
  if (t >= T_FILL2 + 1.0 && t < Q.not - 0.2) selection = { from: ['H', 2], to: ['H', 49] };
  if (t >= Q.not - 0.2) selection = { from: ['K', 2], to: ['K', 2] };
  if (t >= T_NOT_DEL) selection = { from: ['H', 2], to: ['H', 2] };
  const hi = t >= Q.syn + 0.3 && t < Q.final ? span(OR, 'OR(AND(B2>=1200000,C2>=0.2),E2="نعم")') : null;
  const boxes = t >= Q.newb && t >= T_FILL2 + 1 ? [{ from: ['E', 14] as [string, number], to: ['H', 15] as [string, number], color: '#F0B84B' }] : [];
  const x0 = 1440;
  const notVal = fmt(VALUES.F[0] === 'حقق الهدف' ? false : true, 'K');
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <ExcelApp layout={L} topRow={1} getCell={getCell} selection={selection} edit={edit} frame={frame} sheets={SHEETS} activeSheet={3} hiLight={hi} boxes={boxes} />
      <Badge />
      <Card x={x0} y={440} w={460} t={t} at={Q.lang} title="AND — «مع بعض»" tone="navy">
        <Line t={t} at={Q.lang}>ترجع صح بس لو كل الشروط صح</Line>
        <Line t={t} at={Q.lang + 0.5}>هدف المبيعات + هامش فوق 20%</Line>
      </Card>
      {t < Q.not - 0.3 && <Card x={x0} y={640} w={460} t={t} at={Q.newb} title="OR — للاستثناءات" tone="accent">
        <Line t={t} at={Q.newb}>صح لو شرط واحد على الأقل اتحقق</Line>
        <Line t={t} at={Q.newb + 0.5}>فرع جديد = «يستحق» رغم أرقامه</Line>
      </Card>}
      <Card x={x0} y={640} w={460} t={t} at={Q.not + 2.5} title="NOT — بتعكس النتيجة" tone="teal">
        <Line t={t} at={Q.not + 2.5}>F2 ≠ «حقق الهدف» ← {notVal}</Line>
      </Card>
      <Chip x={x0} y={800} w={460} t={t} at={Q.syn} text="الدوال دي بتتحط جوه خانة الشرط في IF" tone="navy" size={20} />
      <Chip x={x0} y={870} w={460} t={t} at={Q.final} text="أي قاعدة قرار ← صيغة واحدة مفهومة" tone="teal" size={22} />
      <Cursor t={t} wps={WPS4} />
    </div>
  );
};
