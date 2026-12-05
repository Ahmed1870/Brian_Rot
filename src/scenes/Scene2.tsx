import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FPS } from '../theme';
import { CUES, SCENE_BOUNDS } from '../timing';
import { ExcelApp } from '../lib/ExcelApp';
import { Cursor, clickSfx } from '../lib/Cursor';
import { Card, Chip, Line, Key, Badge, Code } from '../lib/Overlays';
import { PERF_LAYOUT as L, cellCenter, cellRect } from '../lib/geometry';
import { perfGetter, typing, typeEv, span, Ev } from '../lib/sheetData';
import { prog, WP, lin } from '../lib/anim';
import { FORMULAS } from '../lib/model';

const S0 = SCENE_BOUNDS[1];
const Q = CUES[2];
const SHEETS = ['المبيعات', 'المنتجات', 'الفروع', 'أداء الفروع'];
const HDR = 'الحالة';
const FTXT = FORMULAS.F(2);
// الجدول الزمني
const T_F1 = S0 + 0.35, T_HTYPE = T_F1 + 0.35;
const T_HEND = typing(0, 0, HDR).end - 0 + T_HTYPE; // نهاية كتابة العنوان
const T_HENTER = T_HEND + 0.35;
const T_F2 = Math.max(T_HENTER + 0.3, Q.pick + 0.2);
const T_TYPE = Q.type;
const T_END = typing(T_TYPE, T_TYPE, FTXT).end;
const T_ENTER = T_END + 0.6;
const fh = (r: number) => { const c = cellRect(L, 'F', r); return { x: c.x + c.w - 2, y: c.y + c.h - 2 }; };
const T_FILL = Q.fill + 1.2;
const F3 = cellCenter(L, 'F', 3);
export const WPS2: WP[] = [
  { t: S0, x: 520, y: 700 }, { t: T_F1, ...cellCenter(L, 'F', 1), click: true },
  { t: T_F2, ...cellCenter(L, 'F', 2), click: true },
  { t: T_END + 1.0, x: 1000, y: 520 }, { t: Q.fill + 0.2, x: 1100, y: 420 },
  { t: T_FILL - 0.4, ...fh(2) }, { t: T_FILL, ...fh(2), dbl: true },
  { t: Q.after + 0.2, x: 900, y: 600 }, { t: Q.after + 1.2, ...F3, click: true },
];
export const SFX2: Ev[] = [
  ...clickSfx(WPS2), typeEv(T_HTYPE, HDR.length), typeEv(T_TYPE, FTXT.length),
  { t: Q.parts, name: 'pop', vol: 0.12 }, { t: Q.parts + 1.6, name: 'pop', vol: 0.12 }, { t: Q.parts + 3.2, name: 'pop', vol: 0.12 },
  { t: T_ENTER + 0.1, name: 'ding', vol: 0.13 }, { t: Q.note, name: 'pop', vol: 0.12 }, { t: Q.quote, name: 'pop', vol: 0.12 }, { t: Q.ops, name: 'pop', vol: 0.12 },
  { t: T_FILL + 0.2, name: 'whoosh', vol: 0.1 }, { t: T_FILL + 1.1, name: 'ding', vol: 0.13 }, { t: Q.power, name: 'chime', vol: 0.12 },
];
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const t = S0 + frame / FPS;
  const hdrOn = t >= T_HENTER;
  const hTyp = typing(t, T_HTYPE, HDR);
  const fTyp = typing(t, T_TYPE, FTXT);
  const committed = t >= T_ENTER;
  const fillN = t < T_FILL ? (committed ? 1 : 0) : Math.max(1, 1 + Math.floor(prog(t, T_FILL, T_FILL + 1.0) * 47));
  const getCell = perfGetter({ hdr: hdrOn ? ['A', 'B', 'C', 'D', 'E', 'F'] : ['A', 'B', 'C', 'D', 'E'], filled: { F: fillN } });
  let selection: { from: [string, number]; to: [string, number] } = { from: ['F', 1], to: ['F', 1] };
  if (t >= T_HENTER) selection = { from: ['F', 2], to: ['F', 2] };
  if (t >= T_FILL + 1.1 && t < Q.after + 1.2) selection = { from: ['F', 2], to: ['F', 49] };
  if (t >= Q.after + 1.2) selection = { from: ['F', 3], to: ['F', 3] };
  let edit: { letter: string; row: number; text: string } | null = null;
  if (t >= T_HTYPE && t < T_HENTER) edit = { letter: 'F', row: 1, text: hTyp.shown };
  if (t >= T_TYPE && t < T_ENTER) edit = { letter: 'F', row: 2, text: fTyp.shown };
  const showBar = t >= Q.quote && t < Q.ops;
  const hi = showBar ? span(FTXT, '"حقق الهدف"') : t >= Q.ops && t < T_FILL - 1 ? span(FTXT, '>=') : null;
  const x0 = 1440;
  const OPS: [string, string][] = [['>', 'أكبر من'], ['<', 'أصغر من'], ['=', 'يساوي'], ['>=', 'أكبر من أو يساوي']];
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <ExcelApp layout={L} topRow={1} getCell={getCell} selection={selection} edit={edit} frame={frame} sheets={SHEETS} activeSheet={3} hiLight={hi} />
      <Badge />
      <Key x={1560} y={880} t={t} at={T_FILL + 0.1} until={T_FILL + 1.6} text="Double-click ■" />
      <Card x={x0} y={300} w={460} t={t} at={Q.parts} title="بنية IF — تلات حتت" tone="navy">
        <Line t={t} at={Q.parts}>1) الشرط: نعم أو لا <span dir="ltr" style={{ unicodeBidi: 'isolate', color: '#2F6FE4' }}>logical_test</span></Line>
        <Line t={t} at={Q.parts + 1.6}>2) لو الشرط صح <span dir="ltr" style={{ unicodeBidi: 'isolate', color: '#1E8449' }}>value_if_true</span></Line>
        <Line t={t} at={Q.parts + 3.2}>3) لو الشرط غلط <span dir="ltr" style={{ unicodeBidi: 'isolate', color: '#C0392B' }}>value_if_false</span></Line>
      </Card>
      <Card x={x0} y={520} w={460} t={t} at={Q.note} title="تفصيلتين بيوقّعوا المبتدئين" tone="accent">
        <Line t={t} at={Q.quote}>1) النص بين علامتين تنصيص <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>" "</span></Line>
        <Line t={t} at={Q.ops}>2) علامات المقارنة:</Line>
        {t >= Q.ops && (
          <div dir="ltr" style={{ display: 'grid', gridTemplateColumns: '60px 1fr', gap: '0 8px', fontFamily: 'inherit', fontSize: 18, lineHeight: '28px', textAlign: 'left' }}>
            {OPS.map(([o, d], i) => (<div key={o} style={{ display: 'contents' }}><b style={{ opacity: prog(t, Q.ops + 0.3 * i, Q.ops + 0.3 * i + 0.25) }}>{o}</b><span dir="rtl" style={{ opacity: prog(t, Q.ops + 0.3 * i, Q.ops + 0.3 * i + 0.25), textAlign: 'right' }}>{d}</span></div>))}
          </div>
        )}
      </Card>
      <Chip x={x0} y={820} w={460} t={t} at={Q.power} text="حكم واحد مكتوب صح ← الجدول كله" tone="teal" size={22} />
      <Cursor t={t} wps={WPS2} />
    </div>
  );
};
