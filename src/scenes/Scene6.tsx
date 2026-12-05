import React from 'react';
import { useCurrentFrame } from 'remotion';
import { C, FPS } from '../theme';
import { CUES, SCENE_BOUNDS } from '../timing';
import { ExcelApp } from '../lib/ExcelApp';
import { Cursor, clickSfx } from '../lib/Cursor';
import { Card, Line, Badge, Chip, Key } from '../lib/Overlays';
import { PERF_LAYOUT as L, cellCenter, colX, colW, CF_BTN } from '../lib/geometry';
import { perfGetter, typing, typeEv, CFRule, Ev } from '../lib/sheetData';
import { prog, WP } from '../lib/anim';
import { INTER } from '../lib/fonts';
import { Bi } from '../lib/FormulaText';

const S0 = SCENE_BOUNDS[5];
const Q = CUES[6];
const SHEETS = ['المبيعات', 'المنتجات', 'الفروع', 'أداء الفروع'];
const COLS: [string, string, string][] = [['F', 'IF', ''], ['G', 'IFS', ''], ['H', 'IF + AND / OR', ''], ['I', 'SWITCH', '']];
const T_COL = [S0 + 0.7, S0 + 3.1, S0 + 5.5, S0 + 7.9];
const T_SEL = Q.cf - 1.6, T_RANGE = T_SEL + 0.4, T_CF = Q.cf + 0.9, T_HOVER = T_CF + 1.0, T_PICK = T_HOVER + 1.0;
const DLG_TXT = 'يحتاج خطة';
const T_TYPE = T_PICK + 0.6, T_TYPE_END = typing(T_TYPE, T_TYPE, DLG_TXT, 1.2).end, T_OK = T_TYPE_END + 0.6;
const T_R2 = Math.max(Q.cf2 + 1.0, T_OK + 0.9);
const T_A1 = T_R2 + 0.9;
const T_Z0 = T_A1 + 0.5, T_Z1 = Q.sum - 0.8;
const MENU = { x: 846, y: 204, w: 290 };
const SUB = { x: 1140, y: 204 + 30 * 0, w: 250 };
const ITEMS = ['Highlight Cells Rules', 'Top/Bottom Rules', 'Data Bars', 'Color Scales', 'Icon Sets', '—', 'New Rule...', 'Clear Rules', 'Manage Rules...'];
const SUBITEMS = ['Greater Than...', 'Less Than...', 'Between...', 'Equal To...', 'Text that Contains...', 'A Date Occurring...', 'Duplicate Values...', 'More Rules...'];
const pickPos = { x: SUB.x + 120, y: SUB.y + 4 * 30 + 15 };
const hoverPos = { x: MENU.x + 100, y: MENU.y + 15 };
const okPos = { x: 1137, y: 541 };
export const WPS6: WP[] = [
  { t: S0, x: 1000, y: 700 }, { t: T_SEL, ...cellCenter(L, 'F', 2), click: true },
  { t: T_CF, x: CF_BTN.x, y: CF_BTN.y, click: true }, { t: T_HOVER, ...hoverPos }, { t: T_PICK, ...pickPos, click: true },
  { t: T_TYPE - 0.1, x: 900, y: 470 }, { t: T_OK, ...okPos, click: true },
  { t: T_A1, ...cellCenter(L, 'A', 1), click: true }, { t: Q.sum + 1.0, x: 1000, y: 800 },
];
const ALLRULES: CFRule[] = [
  { letters: ['F', 'G', 'H', 'I'], contains: 'يحتاج خطة', fill: '#FFC7CE', color: '#9C0006' },
  { letters: ['F', 'G', 'H', 'I'], contains: 'ممتاز', fill: '#C6EFCE', color: '#006100' },
];
export const SFX6: Ev[] = [
  ...clickSfx(WPS6), typeEv(T_TYPE, DLG_TXT.length, 1.2),
  { t: T_COL[0], name: 'pop', vol: 0.12 }, { t: T_COL[1], name: 'pop', vol: 0.12 }, { t: T_COL[2], name: 'pop', vol: 0.12 }, { t: T_COL[3], name: 'pop', vol: 0.12 },
  { t: T_OK + 0.1, name: 'chime', vol: 0.12 }, { t: T_R2 + 0.3, name: 'chime', vol: 0.12 }, { t: T_Z0, name: 'whoosh', vol: 0.1 },
  { t: Q.sum, name: 'pop', vol: 0.12 }, { t: Q.s_if, name: 'pop', vol: 0.12 }, { t: Q.s_ifs, name: 'pop', vol: 0.12 }, { t: Q.s_and, name: 'pop', vol: 0.12 },
  { t: Q.s_or, name: 'pop', vol: 0.12 }, { t: Q.s_sw, name: 'pop', vol: 0.12 }, { t: Q.s_eye, name: 'chime', vol: 0.12 },
];
const MenuBox: React.FC<{ x: number; y: number; w: number; items: string[]; hot: number; arrow?: boolean }> = ({ x, y, w, items, hot, arrow }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, background: '#fff', border: '1px solid #A8A8A8', boxShadow: '0 3px 8px rgba(0,0,0,0.3)', zIndex: 60, fontFamily: INTER, fontSize: 15, direction: 'ltr' }}>
    {items.map((it, i) => it === '—'
      ? <div key={i} style={{ height: 1, background: '#D0D0D0', margin: '4px 0' }} />
      : <div key={i} style={{ height: 30, lineHeight: '30px', padding: '0 12px', background: i === hot ? '#CDE6F7' : '#fff', display: 'flex', justifyContent: 'space-between' }}><span>{it}</span>{arrow && i < 5 ? <span>▸</span> : null}</div>)}
  </div>
);
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const t = S0 + frame / FPS;
  const rules: CFRule[] = t >= T_R2 + 0.3 ? ALLRULES : t >= T_OK + 0.1 ? [ALLRULES[0]] : [];
  const getCell = perfGetter({ hdr: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'], filled: { F: 48, G: 48, H: 48, I: 48 }, hOr: 48, cf: rules });
  let selection: { from: [string, number]; to: [string, number] } = { from: ['A', 1], to: ['A', 1] };
  if (t >= T_SEL) selection = { from: ['F', 2], to: ['F', 2] };
  if (t >= T_RANGE) selection = { from: ['F', 2], to: ['I', 49] };
  if (t >= T_A1) selection = { from: ['A', 1], to: ['A', 1] };
  const zp = prog(t, T_Z0, T_Z0 + 0.6) * (1 - prog(t, T_Z1 - 0.5, T_Z1));
  const zoom = zp > 0.01 ? { s: 1 + 0.4 * zp, ox: 776, oy: 270 } : null;
  const boxes = COLS.flatMap(([l], i) => (t >= T_COL[i] && t < (i < 3 ? T_COL[i + 1] : T_COL[3] + 2.0) ? [{ from: [l, 1] as [string, number], to: [l, 49] as [string, number], color: C.teal }] : []));
  const dlgOpen = t >= T_PICK + 0.1 && t < T_OK + 0.05;
  const menuOpen = t >= T_CF + 0.05 && t < T_PICK + 0.05;
  const x0 = 1440;
  const typed = typing(t, T_TYPE, DLG_TXT, 1.2).shown;
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <ExcelApp layout={L} topRow={1} getCell={getCell} selection={selection} frame={frame} sheets={SHEETS} activeSheet={3} hoverRibbon={t >= T_CF - 0.3 && t < T_PICK ? 'cf' : undefined} zoom={zoom} boxes={boxes} />
      <Badge />
      {COLS.map(([l, label], i) => (t >= T_COL[i] && t < (i < 3 ? T_COL[i + 1] : T_COL[3] + 2.0)) ? <Chip key={l} x={colX(L, l) + colW(L, l) / 2 - 90} y={204} w={180} t={t} at={T_COL[i]} text={label} tone="teal" size={20} /> : null)}
      <Key x={850} y={880} t={t} at={T_RANGE} until={T_RANGE + 1.4} text="Ctrl + Shift + ↓ →" />
      {menuOpen && <MenuBox x={MENU.x} y={MENU.y} w={MENU.w} items={ITEMS} hot={t >= T_HOVER ? 0 : -1} arrow />}
      {menuOpen && t >= T_HOVER && <MenuBox x={SUB.x} y={SUB.y} w={SUB.w} items={SUBITEMS} hot={t >= T_PICK - 0.4 ? 4 : -1} />}
      {dlgOpen && (
        <div style={{ position: 'absolute', left: 620, top: 340, width: 680, height: 230, background: '#fff', border: '1px solid #777', boxShadow: '0 6px 20px rgba(0,0,0,0.4)', zIndex: 70, fontFamily: INTER, direction: 'ltr' }}>
          <div style={{ height: 34, background: '#F0F0F0', borderBottom: '1px solid #CCC', padding: '6px 12px', fontSize: 15, fontWeight: 600 }}>Text That Contains</div>
          <div style={{ padding: '14px 18px', fontSize: 15 }}>Format cells that contain the text:</div>
          <div style={{ margin: '0 18px', height: 30, border: '1px solid #217346', padding: '3px 8px', fontSize: 16, background: '#fff' }}><Bi text={typed} /></div>
          <div style={{ padding: '14px 18px', fontSize: 15, display: 'flex', alignItems: 'center', gap: 12 }}>with <div style={{ width: 330, height: 28, border: '1px solid #999', padding: '3px 8px', background: '#fff' }}>Light Red Fill with Dark Red Text ▾</div></div>
          <div style={{ position: 'absolute', right: 18, bottom: 14, display: 'flex', gap: 10 }}>
            <div style={{ width: 90, height: 30, background: '#E6E6E6', border: '1px solid #8A8A8A', textAlign: 'center', lineHeight: '28px', fontSize: 15 }}>OK</div>
            <div style={{ width: 90, height: 30, background: '#F5F5F5', border: '1px solid #BBB', textAlign: 'center', lineHeight: '28px', fontSize: 15 }}>Cancel</div>
          </div>
        </div>
      )}
      <Chip x={x0} y={300} w={460} t={t} at={T_R2} text="قاعدة ثانية: «ممتاز» ← Green Fill" tone="green" size={20} />
      <Card x={x0} y={400} w={460} t={t} at={Q.sum} title="الخلاصة" tone="navy">
        <Line t={t} at={Q.s_if}><b dir="ltr" style={{ unicodeBidi: 'isolate' }}>IF</b> ← قرارين</Line>
        <Line t={t} at={Q.s_ifs}><b dir="ltr" style={{ unicodeBidi: 'isolate' }}>IFS</b> ← درجات من الكبير للصغير</Line>
        <Line t={t} at={Q.s_and}><b dir="ltr" style={{ unicodeBidi: 'isolate' }}>AND</b> ← كل الشروط لازمة</Line>
        <Line t={t} at={Q.s_or}><b dir="ltr" style={{ unicodeBidi: 'isolate' }}>OR</b> ← يكفي شرط واحد</Line>
        <Line t={t} at={Q.s_sw}><b dir="ltr" style={{ unicodeBidi: 'isolate' }}>SWITCH</b> ← القوائم المقفولة</Line>
        <Line t={t} at={Q.s_eye} color="#C0392B">عينك على: التنصيص · الترتيب · القيم الافتراضية</Line>
      </Card>
      <Cursor t={t} wps={WPS6} />
    </div>
  );
};
