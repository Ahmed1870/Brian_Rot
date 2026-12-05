import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FPS } from '../theme';
import { CUES, SCENE_BOUNDS } from '../timing';
import { ExcelApp } from '../lib/ExcelApp';
import { Cursor, clickSfx } from '../lib/Cursor';
import { Card, Line, Badge, Code, Key } from '../lib/Overlays';
import { PERF_LAYOUT as L, cellCenter, cellRect } from '../lib/geometry';
import { perfGetter, typing, typeEv, span, Ev } from '../lib/sheetData';
import { prog, WP } from '../lib/anim';
import { FORMULAS } from '../lib/model';

const S0 = SCENE_BOUNDS[2];
const Q = CUES[3];
const SHEETS = ['المبيعات', 'المنتجات', 'الفروع', 'أداء الفروع'];
const HDR = 'تصنيف الأداء';
const NEST = FORMULAS.G_NESTED(2);
const IFS = FORMULAS.G(2);
const T_G1 = S0 + 0.5, T_H = T_G1 + 0.35, T_HE = typing(0, 0, HDR).end + T_H, T_HENTER = T_HE + 0.4;
const SP_N = 1.7, SP_I = 1.15;
const T_NEST = Q.old, T_NEST_END = typing(T_NEST, T_NEST, NEST, SP_N).end, T_NEST_ENTER = T_NEST_END + 0.4;
const T_ZOOM_A = T_NEST + 1.5, T_ZOOM_B = Q.ifs + 0.1;
const T_IFS = Q.ifs + 0.2, T_IFS_END = typing(T_IFS, T_IFS, IFS, SP_I).end, T_IFS_ENTER = T_IFS_END + 0.4;
const T_FILL = T_IFS_ENTER + 1.0;
const fh = (r: number) => { const c = cellRect(L, 'G', r); return { x: c.x + c.w - 2, y: c.y + c.h - 2 }; };
export const WPS3: WP[] = [
  { t: S0, ...cellCenter(L, 'F', 3) }, { t: T_G1, ...cellCenter(L, 'G', 1), click: true },
  { t: T_NEST_ENTER + 0.5, x: 1100, y: 600 }, { t: Q.ifs + 0.1, x: 1000, y: 620 },
  { t: T_FILL - 0.4, ...fh(2) }, { t: T_FILL, ...fh(2), dbl: true }, { t: T_FILL + 1.5, x: 1000, y: 700 },
];
export const SFX3: Ev[] = [
  ...clickSfx(WPS3), typeEv(T_H, HDR.length), typeEv(T_NEST, NEST.length, SP_N), typeEv(T_IFS, IFS.length, SP_I),
  { t: T_NEST_ENTER + 0.1, name: 'ding', vol: 0.12 }, { t: T_ZOOM_A, name: 'whoosh', vol: 0.1 }, { t: T_IFS_ENTER + 0.1, name: 'ding', vol: 0.12 },
  { t: T_FILL + 0.2, name: 'whoosh', vol: 0.1 }, { t: T_FILL + 1.1, name: 'chime', vol: 0.12 },
  { t: Q.gold, name: 'pop', vol: 0.12 }, { t: Q.gold + 3.5, name: 'pop', vol: 0.12 }, { t: Q.true, name: 'pop', vol: 0.12 }, { t: Q.cmp, name: 'pop', vol: 0.12 }, { t: Q.cmp + 1.5, name: 'pop', vol: 0.12 },
];
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const t = S0 + frame / FPS;
  const hdrOn = t >= T_HENTER;
  const gSet: 'G' | 'G_NESTED' = t < T_IFS_ENTER ? 'G_NESTED' : 'G';
  const nestOn = t >= T_NEST_ENTER;
  const fillN = t < T_FILL ? (t >= T_IFS_ENTER ? 1 : nestOn ? 1 : 0) : 1 + Math.floor(prog(t, T_FILL, T_FILL + 1.0) * 47);
  const getCell = perfGetter({ hdr: ['A', 'B', 'C', 'D', 'E', 'F', ...(hdrOn ? ['G'] : [])], filled: { F: 48, G: fillN }, gSet });
  let edit: { letter: string; row: number; text: string } | null = null;
  if (t >= T_H && t < T_HENTER) edit = { letter: 'G', row: 1, text: typing(t, T_H, HDR).shown };
  if (t >= T_NEST && t < T_NEST_ENTER) edit = { letter: 'G', row: 2, text: typing(t, T_NEST, NEST, SP_N).shown };
  if (t >= T_IFS && t < T_IFS_ENTER) edit = { letter: 'G', row: 2, text: typing(t, T_IFS, IFS, SP_I).shown };
  let selection: { from: [string, number]; to: [string, number] } = { from: ['G', 1], to: ['G', 1] };
  if (t >= T_HENTER) selection = { from: ['G', 2], to: ['G', 2] };
  if (t >= T_FILL + 1.1) selection = { from: ['G', 2], to: ['G', 49] };
  if (t >= Q.gold) selection = { from: ['G', 2], to: ['G', 2] };
  const zoomP = prog(t, T_ZOOM_A, T_ZOOM_A + 0.6) * (1 - prog(t, T_ZOOM_B - 0.5, T_ZOOM_B));
  const zoom = zoomP > 0.01 ? { s: 1 + 0.55 * zoomP, ox: 252, oy: 222 } : null;
  const hi = t >= Q.true && t < Q.cmp ? span(IFS, 'TRUE,"يحتاج خطة"') : null;
  const x0 = 1440;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <ExcelApp layout={L} topRow={1} getCell={getCell} selection={selection} edit={edit} frame={frame} sheets={SHEETS} activeSheet={3} zoom={zoom} hiLight={hi} parenRainbow={t >= T_NEST_ENTER && t < T_IFS_ENTER} />
      <Badge />
      {t < Q.cmp - 0.1 && <Card x={x0} y={300} w={460} t={t} at={Q.gold} title="القاعدة الذهبية" tone="accent">
        <Line t={t} at={Q.gold}>رتّب الشروط من الأكبر للأصغر</Line>
        <Line t={t} at={Q.gold + 0.5}><span dir="ltr" style={{ unicodeBidi: 'isolate' }}>≥ 1,500,000</span> ← ممتاز</Line>
        <Line t={t} at={Q.gold + 1.0}><span dir="ltr" style={{ unicodeBidi: 'isolate' }}>≥ 1,200,000</span> ← جيد</Line>
        <Line t={t} at={Q.gold + 1.5}><span dir="ltr" style={{ unicodeBidi: 'isolate' }}>≥ 900,000</span> ← مقبول</Line>
        <Line t={t} at={Q.gold + 3.5} color="#C0392B">لو بدأت بالأصغر ← الكل «مقبول»</Line>
      </Card>}
      {t < Q.cmp - 0.1 && <Card x={x0} y={600} w={460} t={t} at={Q.true} title="آخر زوج: TRUE" tone="teal">
        <Line t={t} at={Q.true}>شرط صحيح دايمًا ← قيمة احتياطية</Line>
        <Line t={t} at={Q.true + 0.5}>مفيش قيمة تتسقط من غير تصنيف</Line>
      </Card>}
      <Card x={x0} y={300} w={460} t={t} at={Q.cmp} title="متاهة: IF جوه IF" tone="red">
        <Code text={NEST} size={15} rainbow wrap />
      </Card>
      <Card x={x0} y={500} w={460} t={t} at={Q.cmp + 1.5} title="قايمة: IFS" tone="green">
        <Code text={'=IFS(\n  B2>=1500000,"ممتاز",\n  B2>=1200000,"جيد",\n  B2>=900000,"مقبول",\n  TRUE,"يحتاج خطة")'} size={15} />
      </Card>
      <Cursor t={t} wps={WPS3} />
    </div>
  );
};
