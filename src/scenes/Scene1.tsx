import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FPS } from '../theme';
import { CUES, SCENE_BOUNDS } from '../timing';
import { ExcelApp } from '../lib/ExcelApp';
import { Cursor, clickSfx } from '../lib/Cursor';
import { Card, Chip, Line, Key, Badge } from '../lib/Overlays';
import { SALES_LAYOUT, PERF_LAYOUT } from '../lib/geometry';
import { salesGetter, perfGetter, Ev } from '../lib/sheetData';
import { prog, WP } from '../lib/anim';
import { SALES_ROWS } from '../lib/model';

const S0 = SCENE_BOUNDS[0];
const Q = CUES[1];
const SHEETS = ['المبيعات', 'المنتجات', 'الفروع', 'أداء الفروع'];
const TAB_T = Q.tab + 1.0;
export const WPS1: WP[] = [
  { t: 3.0, x: 760, y: 520 }, { t: 4.4, x: 820, y: 640 }, { t: 6.6, x: 700, y: 760 },
  { t: 9.0, x: 1000, y: 560 }, { t: 14.0, x: 1200, y: 500 }, { t: Q.tab, x: 1100, y: 800 },
  { t: TAB_T, x: 414, y: 1034, click: true }, { t: TAB_T + 0.6, x: 520, y: 700 },
];
export const SFX1: Ev[] = [
  ...clickSfx(WPS1), { t: Q.ask, name: 'pop', vol: 0.12 }, { t: Q.q1, name: 'pop', vol: 0.12 }, { t: Q.q2, name: 'pop', vol: 0.12 },
  { t: Q.q3, name: 'pop', vol: 0.12 }, { t: Q.topic, name: 'chime', vol: 0.12 }, { t: Q.scroll, name: 'whoosh', vol: 0.1 },
];
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const t = S0 + frame / FPS;
  const onPerf = t >= TAB_T + 0.08;
  const maxTop = SALES_ROWS + 1 - 24;
  let top = 1;
  if (t >= Q.scroll && t < Q.ask) top = 1 + Math.floor(prog(t, Q.scroll, Q.scroll + 2.2) * (maxTop - 1));
  const getS = salesGetter();
  const getP = perfGetter({ hdr: ['A', 'B', 'C', 'D', 'E'], filled: {} });
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {onPerf ? (
        <ExcelApp layout={PERF_LAYOUT} topRow={1} getCell={getP} selection={{ from: ['A', 1], to: ['A', 1] }} frame={frame} sheets={SHEETS} activeSheet={3} />
      ) : (
        <ExcelApp layout={SALES_LAYOUT} topRow={top} getCell={getS} selection={{ from: ['A', top + 3], to: ['A', top + 3] }} frame={frame} sheets={SHEETS} activeSheet={0} hoverRibbon={undefined} />
      )}
      <Badge />
      <Key x={1560} y={880} t={t} at={Q.ask} until={Q.ask + 1.4} text="Ctrl + Home" />
      <Card x={1480} y={300} w={420} t={t} at={Q.ask} title="سؤال المدير" tone="navy">
        <Line t={t} at={Q.ask}>«مين حقق هدفه ومين لأ؟»</Line>
      </Card>
      <Chip x={1480} y={470} w={420} t={t} at={Q.q1} text="مين حقق هدفه؟" tone="teal" />
      <Chip x={1480} y={545} w={420} t={t} at={Q.q2} text="مين ياخد مكافأة؟" tone="teal" />
      <Chip x={1480} y={620} w={420} t={t} at={Q.q3} text="مين محتاج متابعة؟" tone="teal" />
      <Card x={1480} y={720} w={420} t={t} at={Q.topic} title="المنطق الشرطي" tone="accent">
        <Line t={t} at={Q.topic}><span dir="ltr" style={{ unicodeBidi: 'isolate' }}>IF · IFS · AND · OR · SWITCH</span></Line>
      </Card>
      {t >= 3.0 && <Cursor t={t} wps={WPS1} />}
    </div>
  );
};
