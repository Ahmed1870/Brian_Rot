import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FPS } from '../theme';
import { CUES, SCENE_BOUNDS } from '../timing';
import { ExcelApp, CellView } from '../lib/ExcelApp';
import { Cursor, clickSfx } from '../lib/Cursor';
import { Card, Line, Badge, Chip } from '../lib/Overlays';
import { PERF_LAYOUT as L, cellCenter, cellRect } from '../lib/geometry';
import { perfGetter, typing, typeEv, Ev } from '../lib/sheetData';
import { prog, WP } from '../lib/anim';
import { FORMULAS, VALUES, PERF } from '../lib/model';
import { evaluate, Val } from '../lib/engine';
import { fmt } from '../lib/model';

const S0 = SCENE_BOUNDS[4];
const Q = CUES[5];
const SHEETS = ['المبيعات', 'المنتجات', 'الفروع', 'أداء الفروع'];
const HDR = 'المنطقة';
const SW = FORMULAS.I(2);
// حالات الأخطاء (تُحسب بالمحرك فعلًا)
const E1_BAD = '=IF(B6>=1200000,حقق,"لا")';
const E1_OK = '=IF(B6>=1200000,"حقق","لا")';
const E2_F = '=IF(J5>=1200000,"حقق","لا")';
const E4_BAD = '=SWITCH(J7,"N","ن","S","ص")';
const E4_OK = '=SWITCH(J7,"N","ن","S","ص","؟")';
const getBase = (extra: Record<string, Val>) => (ref: string): Val => {
  if (ref in extra) return extra[ref];
  const m = /^([A-C])(\d+)$/.exec(ref);
  if (!m) return null;
  const r = PERF[+m[2] - 2];
  return m[1] === 'A' ? r.label : m[1] === 'B' ? r.sales : r.margin;
};
const e1bad = evaluate(E1_BAD, getBase({})), e1ok = evaluate(E1_OK, getBase({}));
const e2bad = evaluate(E2_F, getBase({ J5: '900000' })), e2ok = evaluate(E2_F, getBase({ J5: 900000 }));
const e4bad = evaluate(E4_BAD, getBase({ J7: 'X' })), e4ok = evaluate(E4_OK, getBase({ J7: 'X' }));
export const E_RESULTS = { e1bad, e1ok, e2bad, e2ok, e4bad, e4ok };
const wrongRank = VALUES.F.filter((v) => v === 'حقق الهدف').length; // صفوف ≥ 1.2M التي كانت ستظهر «مقبول» لو انعكس الترتيب
const T_I1 = S0 + 0.6, T_H = T_I1 + 0.35, T_HENTER = typing(0, 0, HDR).end + T_H + 0.4;
const T_SW = Q.type + 0.2, SP = 1.3, T_SW_END = typing(T_SW, T_SW, SW, SP).end, T_SW_ENTER = T_SW_END + 0.5, T_FILL = T_SW_ENTER + 0.9;
const T_E1 = Q.e1 + 0.3, SP1 = 1.6, T_E1_END = typing(T_E1, T_E1, E1_BAD, SP1).end, T_E1_ENTER = T_E1_END + 0.4, T_E1_FIX = T_E1_ENTER + 1.8;
const T_E2 = Q.e2 + 0.2, T_E2_J = T_E2 + 0.6, T_E2_ENTER = typing(T_E2_J, T_E2_J, E2_F, 1.6).end + 0.4, T_E2_FIX = T_E2_ENTER + 2.2;
const T_E4 = Q.e4 + 0.3, T_E4_END = typing(T_E4, T_E4, E4_BAD, SP1).end, T_E4_ENTER = T_E4_END + 0.4, T_E4_FIX = T_E4_ENTER + 2.2;
const T_CLEAR = Q.end + 0.6;
const fh = (r: number) => { const c = cellRect(L, 'I', r); return { x: c.x + c.w - 2, y: c.y + c.h - 2 }; };
export const WPS5: WP[] = [
  { t: S0, x: 1000, y: 700 }, { t: T_I1, ...cellCenter(L, 'I', 1), click: true },
  { t: Q.code, x: 900, y: 500 }, { t: T_FILL - 0.4, ...fh(2) }, { t: T_FILL, ...fh(2), dbl: true },
  { t: T_E1 - 0.6, ...cellCenter(L, 'K', 3), click: true }, { t: T_E1_FIX, ...cellCenter(L, 'K', 3) },
  { t: T_E2 - 0.3, ...cellCenter(L, 'J', 5), click: true }, { t: T_E2_J + 2.0, ...cellCenter(L, 'K', 5), click: true },
  { t: T_E4 - 0.5, ...cellCenter(L, 'J', 7), click: true }, { t: T_E4 + 0.3, ...cellCenter(L, 'K', 7), click: true },
  { t: T_CLEAR, x: 1000, y: 700 },
];
export const SFX5: Ev[] = [
  ...clickSfx(WPS5), typeEv(T_H, HDR.length), typeEv(T_SW, SW.length, SP), typeEv(T_E1, E1_BAD.length, SP1), typeEv(T_E2_J, E2_F.length, 1.6), typeEv(T_E4, E4_BAD.length, SP1),
  { t: T_SW_ENTER + 0.1, name: 'ding', vol: 0.12 }, { t: T_FILL + 1.0, name: 'chime', vol: 0.12 },
  { t: T_E1_ENTER + 0.1, name: 'pop', vol: 0.12 }, { t: T_E1_FIX, name: 'ding', vol: 0.12 }, { t: T_E2_ENTER + 0.1, name: 'pop', vol: 0.12 }, { t: T_E2_FIX, name: 'ding', vol: 0.12 },
  { t: T_E4_ENTER + 0.1, name: 'pop', vol: 0.12 }, { t: T_E4_FIX, name: 'ding', vol: 0.12 }, { t: Q.code, name: 'pop', vol: 0.12 }, { t: Q.err, name: 'whoosh', vol: 0.1 }, { t: Q.e3, name: 'pop', vol: 0.12 },
];
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const t = S0 + frame / FPS;
  const hdrOn = t >= T_HENTER;
  const fillN = t < T_FILL ? (t >= T_SW_ENTER ? 1 : 0) : 1 + Math.floor(prog(t, T_FILL, T_FILL + 1.0) * 47);
  const ov: Record<string, CellView | null> = {};
  if (t < T_CLEAR) {
    if (t >= T_E1_ENTER) ov.K3 = t < T_E1_FIX ? { text: fmt(e1bad, 'K'), f: E1_BAD, align: 'c' } : { text: fmt(e1ok, 'K'), f: E1_OK };
    if (t >= T_E2) ov.J5 = t < T_E2_FIX ? { text: '900000', align: 'l', color: '#000' } : { text: '900,000', align: 'r' };
    if (t >= T_E2_ENTER) ov.K5 = t < T_E2_FIX ? { text: fmt(e2bad, 'K'), f: E2_F } : { text: fmt(e2ok, 'K'), f: E2_F };
    if (t >= T_E4 + 0.3) ov.J7 = { text: 'X', align: 'c' };
    if (t >= T_E4_ENTER) ov.K7 = t < T_E4_FIX ? { text: fmt(e4bad, 'K'), f: E4_BAD, align: 'c' } : { text: fmt(e4ok, 'K'), f: E4_OK, align: 'c' };
  }
  const getCell = perfGetter({ hdr: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', ...(hdrOn ? ['I'] : [])], filled: { F: 48, G: 48, H: 48, I: fillN }, hOr: 48, overrides: ov });
  let edit: { letter: string; row: number; text: string } | null = null;
  if (t >= T_H && t < T_HENTER) edit = { letter: 'I', row: 1, text: typing(t, T_H, HDR).shown };
  if (t >= T_SW && t < T_SW_ENTER) edit = { letter: 'I', row: 2, text: typing(t, T_SW, SW, SP).shown };
  if (t >= T_E1 && t < T_E1_ENTER) edit = { letter: 'K', row: 3, text: typing(t, T_E1, E1_BAD, SP1).shown };
  if (t >= T_E2_J && t < T_E2_ENTER) edit = { letter: 'K', row: 5, text: typing(t, T_E2_J, E2_F, 1.6).shown };
  if (t >= T_E4 && t < T_E4_ENTER) edit = { letter: 'K', row: 7, text: typing(t, T_E4, E4_BAD, SP1).shown };
  let selection: { from: [string, number]; to: [string, number] } = { from: ['I', 1], to: ['I', 1] };
  if (t >= T_HENTER) selection = { from: ['I', 2], to: ['I', 2] };
  if (t >= T_FILL + 1.0) selection = { from: ['I', 2], to: ['I', 49] };
  if (t >= T_E1 - 0.6) selection = { from: ['K', 3], to: ['K', 3] };
  if (t >= T_E2 - 0.3) selection = { from: ['J', 5], to: ['J', 5] };
  if (t >= T_E2_J + 2.0) selection = { from: ['K', 5], to: ['K', 5] };
  if (t >= T_E4 - 0.5) selection = { from: ['J', 7], to: ['J', 7] };
  if (t >= T_E4 + 0.3) selection = { from: ['K', 7], to: ['K', 7] };
  if (t >= T_CLEAR) selection = { from: ['A', 1], to: ['A', 1] };
  const boxes = t >= Q.code && t < Q.type + 6 ? [{ from: ['D', 2] as [string, number], to: ['D', 13] as [string, number], color: '#2F6FE4', dash: true }] : [];
  const x0 = 1440;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <ExcelApp layout={L} topRow={1} getCell={getCell} selection={selection} edit={edit} frame={frame} sheets={SHEETS} activeSheet={3} boxes={boxes} />
      <Badge />
      {t < Q.err - 0.2 && <Card x={x0} y={440} w={460} t={t} at={Q.code} title="أكواد المناطق" tone="navy">
        <Line t={t} at={Q.code}><span dir="ltr" style={{ unicodeBidi: 'isolate' }}>N</span> ← القاهرة الكبرى</Line>
        <Line t={t} at={Q.code + 0.5}><span dir="ltr" style={{ unicodeBidi: 'isolate' }}>S</span> ← الصعيد</Line>
        <Line t={t} at={Q.code + 1.0}><span dir="ltr" style={{ unicodeBidi: 'isolate' }}>D</span> ← الدلتا</Line>
        <Line t={t} at={Q.type + 4}>+ قيمة افتراضية لأي كود غريب</Line>
      </Card>}
      <Chip x={x0} y={480} w={460} t={t} at={Q.err} text="فقرة الأخطاء الشائعة" tone="red" size={26} />
      <Card x={x0} y={540} w={460} t={t} at={Q.e1} title="1) نص من غير تنصيص" tone="red">
        <Line t={t} at={T_E1_ENTER + 0.1}>النتيجة: <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>{fmt(e1bad, 'K')}</span></Line>
        <Line t={t} at={T_E1_FIX} color="#1E8449">✔ بعد التنصيص: «{String(e1ok)}»</Line>
      </Card>
      <Card x={x0} y={690} w={460} t={t} at={Q.e2} title="2) رقم مخزن كنص" tone="red">
        <Line t={t} at={T_E2_ENTER + 0.1}>«900000» نص ≥ 1,200,000 ← «{String(e2bad)}» غلط</Line>
        <Line t={t} at={T_E2_FIX} color="#1E8449">✔ بعد التحويل لرقم: «{String(e2ok)}»</Line>
      </Card>
      {t >= Q.e3 && t < Q.e4 + 0.2 && <Card x={x0} y={820} w={460} t={t} at={Q.e3} title="3) ترتيب IFS مقلوب" tone="red">
        <Line t={t} at={Q.e3}>{wrongRank} صف ≥ 1.2M يوقفوا عند «مقبول»</Line>
      </Card>}
      {t >= Q.e4 + 0.2 && <Card x={x0} y={820} w={460} t={t} at={Q.e4 + 0.2} title="4) SWITCH من غير افتراضي" tone="red">
        <Line t={t} at={T_E4_ENTER + 0.1}>كود غريب ← <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>{fmt(e4bad, 'K')}</span> وليس <span dir="ltr" style={{ unicodeBidi: 'isolate' }}>#VALUE!</span></Line>
        <Line t={t} at={T_E4_FIX} color="#1E8449">✔ مع القيمة الافتراضية: «{String(e4ok)}»</Line>
      </Card>}
      <Cursor t={t} wps={WPS5} />
    </div>
  );
};
