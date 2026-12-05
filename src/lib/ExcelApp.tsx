import React from 'react';
import { C } from '../theme';
import { CELL_FONT, INTER, CAIRO } from './fonts';
import { Ico, IconKind } from './Icons';
import { FormulaText, Bi, hasAr, refList, refColor } from './FormulaText';
import { Layout, colX, colW, colIdx, cellRect, GRID_Y, HDR_Y, HDR_H, ROW_H, ROWHDR_W, VISIBLE_ROWS, TITLE_H, TABS_H, RIBBON_Y, RIBBON_H, FBAR_Y, FBAR_H, SHEETTABS_Y, STATUS_Y } from './geometry';

export type CellView = { f?: string; text: string; align?: 'l' | 'r' | 'c'; bold?: boolean; color?: string; fill?: string };
export type Sel = { from: [string, number]; to: [string, number] };
export type Box = { from: [string, number]; to: [string, number]; color: string; dash?: boolean };
export type Edit = { letter: string; row: number; text: string };
export type Props = {
  layout: Layout; topRow: number; getCell: (l: string, r: number) => CellView | null;
  selection: Sel; edit?: Edit | null; frame: number; fxText?: string; sheets: string[]; activeSheet: number;
  boxes?: Box[]; hoverRibbon?: string; statusExtra?: string; zoom?: { s: number; ox: number; oy: number } | null;
  autoFillIcon?: [string, number] | null; hiLight?: [number, number] | null; parenRainbow?: boolean; children?: React.ReactNode;
};

const FUNCS: [string, string][] = [
  ['ABS', 'Returns the absolute value of a number'], ['AND', 'Checks whether all arguments are TRUE, and returns TRUE if all arguments are TRUE'],
  ['AVERAGE', 'Returns the average (arithmetic mean) of its arguments'], ['CONCAT', 'Combines the text from multiple ranges and/or strings'],
  ['COUNT', 'Counts the number of cells in a range that contain numbers'], ['COUNTIF', 'Counts the number of cells within a range that meet the given condition'],
  ['IF', 'Checks whether a condition is met, and returns one value if TRUE, and another value if FALSE'], ['IFERROR', 'Returns a value you specify if a formula evaluates to an error; otherwise, returns the result of the formula'],
  ['IFNA', 'Returns the value you specify if the expression resolves to #N/A, otherwise returns the result of the expression'],
  ['IFS', 'Checks whether one or more conditions are met and returns a value that corresponds to the first TRUE condition'],
  ['INDEX', 'Returns a value or reference of the cell at the intersection of a particular row and column, in a given range'], ['INT', 'Rounds a number down to the nearest integer'],
  ['LEN', 'Returns the number of characters in a text string'], ['MAX', 'Returns the largest value in a set of values'], ['MIN', 'Returns the smallest number in a set of values'],
  ['NOT', 'Changes FALSE to TRUE, or TRUE to FALSE'], ['OR', 'Checks whether any of the arguments are TRUE, and returns TRUE or FALSE. Returns FALSE only if all arguments are FALSE'],
  ['ROUND', 'Rounds a number to a specified number of digits'], ['SUM', 'Adds all the numbers in a range of cells'], ['SUMIF', 'Adds the cells specified by a given condition or criteria'],
  ['SWITCH', 'Evaluates an expression against a list of values and returns the result corresponding to the first matching value. If there is no match, an optional default value may be returned'],
  ['TEXT', 'Converts a value to text in a specific number format'], ['VLOOKUP', 'Looks for a value in the leftmost column of a table, and then returns a value in the same row from a column you specify'],
];
const SIGS: Record<string, { items: string[]; map: (i: number) => number }> = {
  IF: { items: ['logical_test', '[value_if_true]', '[value_if_false]'], map: (i) => Math.min(i, 2) },
  IFS: { items: ['logical_test1', 'value_if_true1', '[logical_test2', 'value_if_true2]', '…'], map: (i) => (i < 2 ? i : 2 + (i % 2)) },
  AND: { items: ['logical1', '[logical2]', '…'], map: (i) => Math.min(i, 1) },
  OR: { items: ['logical1', '[logical2]', '…'], map: (i) => Math.min(i, 1) },
  NOT: { items: ['logical'], map: () => 0 },
  SWITCH: { items: ['expression', 'value1', 'result1', '[default or value2', 'result2]', '…'], map: (i) => (i < 3 ? i : 3 + ((i - 3) % 2)) },
};
function callContext(text: string): { fn: string; arg: number } | null {
  const stack: { fn: string; arg: number }[] = [];
  let inStr = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '"') { inStr = !inStr; continue; }
    if (inStr) continue;
    if (ch === '(') { const m = /([A-Za-z]+)$/.exec(text.slice(0, i)); stack.push({ fn: (m ? m[1] : '').toUpperCase(), arg: 0 }); }
    else if (ch === ')') stack.pop();
    else if (ch === ',' && stack.length) stack[stack.length - 1].arg++;
  }
  return stack.length ? stack[stack.length - 1] : null;
}

const tabsList = ['File', 'Home', 'Insert', 'Draw', 'Page Layout', 'Formulas', 'Data', 'Review', 'View', 'Automate', 'Help'];
const Div: React.FC<{ x: number; y: number; w: number; h: number; style?: React.CSSProperties; children?: React.ReactNode }> = ({ x, y, w, h, style, children }) => (
  <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, boxSizing: 'border-box', ...style }}>{children}</div>
);
const Big: React.FC<{ k: IconKind; label: string; hot?: boolean; w?: number }> = ({ k, label, hot, w = 74 }) => (
  <div style={{ width: w, height: 92, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 6, gap: 4, borderRadius: 4, background: hot ? '#DCDCDC' : 'transparent', border: hot ? '1px solid #BDBDBD' : '1px solid transparent', boxSizing: 'border-box' }}>
    <Ico k={k} s={34} /><div style={{ fontSize: 13, color: '#333', textAlign: 'center', lineHeight: '15px' }}>{label}</div>
  </div>
);
const Small: React.FC<{ k: IconKind; label?: string; w?: number }> = ({ k, label, w }) => (
  <div style={{ height: 26, display: 'flex', alignItems: 'center', gap: 6, padding: '0 6px', width: w }}><Ico k={k} s={18} />{label && <span style={{ fontSize: 13, color: '#333', whiteSpace: 'nowrap' }}>{label}</span>}</div>
);
const Group: React.FC<{ x: number; w: number; label: string; children: React.ReactNode }> = ({ x, w, label, children }) => (
  <Div x={x} y={4} w={w} h={RIBBON_H - 8} style={{ borderRight: '1px solid #D9D9D9' }}>
    <div style={{ position: 'absolute', left: 6, top: 2, right: 6, height: 92, display: 'flex', gap: 2, alignItems: 'flex-start' }}>{children}</div>
    <div style={{ position: 'absolute', bottom: 2, left: 0, right: 0, textAlign: 'center', fontSize: 12, color: '#666' }}>{label}</div>
  </Div>
);
const Col: React.FC<{ children: React.ReactNode; gap?: number }> = ({ children, gap = 2 }) => <div style={{ display: 'flex', flexDirection: 'column', gap, paddingTop: 4 }}>{children}</div>;
const Row: React.FC<{ children: React.ReactNode }> = ({ children }) => <div style={{ display: 'flex', alignItems: 'center' }}>{children}</div>;
const Drop: React.FC<{ text: string; w: number }> = ({ text, w }) => (
  <div style={{ width: w, height: 24, border: '1px solid #BDBDBD', background: '#fff', borderRadius: 3, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 6px', boxSizing: 'border-box', color: '#222' }}><span>{text}</span><span style={{ fontSize: 9 }}>▾</span></div>
);

const HomeRibbon: React.FC<{ hot?: string }> = ({ hot }) => (
  <>
    <Group x={4} w={150} label="Clipboard"><Big k="paste" label="Paste" w={56} /><Col><Small k="cut" label="Cut" /><Small k="copy" label="Copy" /><Small k="brush" label="Format Painter" /></Col></Group>
    <Group x={154} w={270} label="Font"><Col gap={6}><Row><Drop text="Aptos Narrow" w={140} /><div style={{ width: 6 }} /><Drop text="11" w={50} /></Row><Row><Small k="border" /><Small k="fillc" /><Small k="fontc" /><b style={{ fontSize: 15, padding: '0 8px' }}>B</b><i style={{ fontSize: 15, padding: '0 8px', fontFamily: 'serif' }}>I</i><u style={{ fontSize: 15, padding: '0 8px' }}>U</u></Row></Col></Group>
    <Group x={424} w={230} label="Alignment"><Col gap={4}><Row><Small k="al" /><Small k="ac" /><Small k="ar" /></Row><Row><Small k="wrap" label="Wrap Text" /><Small k="merge" label="Merge & Center" /></Row></Col></Group>
    <Group x={654} w={190} label="Number"><Col gap={6}><Drop text="General" w={170} /><Row><Small k="dollar" /><Small k="pct" /><Small k="comma" /></Row></Col></Group>
    <Group x={844} w={290} label="Styles"><Big k="cf" label={'Conditional Formatting'} hot={hot === 'cf'} w={110} /><Col gap={4}><Small k="table" label="Format as Table" /><Small k="styles" label="Cell Styles" /></Col></Group>
    <Group x={1134} w={170} label="Cells"><Col><Small k="insert" label="Insert" /><Small k="delete" label="Delete" /><Small k="format" label="Format" /></Col></Group>
    <Group x={1304} w={220} label="Editing"><Col><Small k="sum" label="AutoSum" /><Small k="fill" label="Fill" /><Small k="clear" label="Clear" /></Col><Col><Small k="sort" label="Sort & Filter" /><Small k="find" label="Find & Select" /></Col></Group>
  </>
);

const norm = (L: Layout, s: Sel) => {
  const c1 = Math.min(colIdx(L, s.from[0]), colIdx(L, s.to[0])), c2 = Math.max(colIdx(L, s.from[0]), colIdx(L, s.to[0]));
  const r1 = Math.min(s.from[1], s.to[1]), r2 = Math.max(s.from[1], s.to[1]);
  return { c1, c2, r1, r2 };
};
export const ExcelApp: React.FC<Props> = (p) => {
  const { layout: L, topRow } = p;
  const n = norm(L, p.selection);
  const single = n.c1 === n.c2 && n.r1 === n.r2;
  const activeL = L.letters[n.c1];
  const rows = Array.from({ length: VISIBLE_ROWS + 1 }, (_, i) => topRow + i);
  const rowsDraw = rows.filter((r) => rowYpos(r) < SHEETTABS_Y);
  function rowYpos(r: number) { return GRID_Y + (r - topRow) * ROW_H; }
  const gridW = ROWHDR_W + L.widths.reduce((a, c) => a + c, 0);
  const rectOf = (a: [string, number], b: [string, number]) => {
    const x1 = Math.min(colIdx(L, a[0]), colIdx(L, b[0])), x2 = Math.max(colIdx(L, a[0]), colIdx(L, b[0]));
    const r1 = Math.min(a[1], b[1]), r2 = Math.max(a[1], b[1]);
    const x = colX(L, L.letters[x1]);
    return { x, y: rowYpos(r1), w: colX(L, L.letters[x2]) + colW(L, L.letters[x2]) - x, h: (r2 - r1 + 1) * ROW_H };
  };
  const clipBottom = (r: { x: number; y: number; w: number; h: number }) => ({ ...r, h: Math.max(0, Math.min(r.h, SHEETTABS_Y - r.y)) });
  const act = p.getCell(activeL, n.r1);
  const caret = Math.floor(p.frame / 15) % 2 === 0;
  const fxContent = p.edit ? p.edit.text : p.fxText ?? act?.f ?? act?.text ?? '';
  const isFormula = fxContent.startsWith('=');
  // إحصاءات شريط الحالة
  let count = 0, sum = 0, nums = 0;
  if (!single) for (let c = n.c1; c <= n.c2; c++) for (let r = n.r1; r <= n.r2; r++) { const v = p.getCell(L.letters[c], r); if (v && v.text !== '') { count++; const x = Number(v.text.replace(/,/g, '')); if (!isNaN(x) && !v.text.endsWith('%')) { sum += x; nums++; } } }
  const edit = p.edit;
  const editRect = edit ? cellRect(L, edit.letter, edit.row, topRow) : null;
  const editW = edit && editRect ? Math.max(editRect.w, edit.text.length * 8.4 + 22) : 0;
  const ac = edit ? /^=([A-Za-z]{1,10})$/.exec(edit.text) : null;
  const matches = ac ? FUNCS.filter((f) => f[0].startsWith(ac[1].toUpperCase())).slice(0, 6) : [];
  const ctx = edit && !ac ? callContext(edit.text) : null;
  const sig = ctx && SIGS[ctx.fn] ? SIGS[ctx.fn] : null;
  const wrapStyle: React.CSSProperties = { position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'hidden', background: '#fff', fontFamily: INTER, transformOrigin: p.zoom ? `${p.zoom.ox}px ${p.zoom.oy}px` : '0 0', transform: p.zoom ? `scale(${p.zoom.s})` : undefined };
  const colorOf = (txt: string, ref: string) => refColor(txt, ref);
  return (
    <div style={wrapStyle}>
      {/* شريط العنوان */}
      <Div x={0} y={0} w={1920} h={TITLE_H} style={{ background: C.xlGreen, color: '#fff' }}>
        <div style={{ position: 'absolute', left: 14, top: 9, width: 26, height: 26, borderRadius: 4, background: '#fff', color: C.xlGreen, fontWeight: 800, fontSize: 18, textAlign: 'center', lineHeight: '26px' }}>X</div>
        <div style={{ position: 'absolute', left: 56, top: 13, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>AutoSave <span style={{ width: 30, height: 14, borderRadius: 7, background: '#ffffff55', display: 'inline-block' }} /> Off</div>
        <div style={{ position: 'absolute', left: 190, top: 12, display: 'flex', gap: 10, filter: 'invert(1) brightness(2)' }}><Ico k="save" s={18} /><Ico k="undo" s={18} /><Ico k="redo" s={18} /></div>
        <div style={{ position: 'absolute', left: 560, top: 11, fontSize: 15, direction: 'ltr' }}><span dir="ltr" style={{ unicodeBidi: 'isolate' }}><Bi text="مبيعات-النيل-2025" />.xlsx</span> <span style={{ opacity: 0.8 }}>• Saved</span></div>
        <div style={{ position: 'absolute', left: 960, top: 7, width: 360, height: 30, borderRadius: 6, background: '#fff', color: '#666', fontSize: 14, display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px', boxSizing: 'border-box' }}><Ico k="search" s={16} />Search</div>
        <div style={{ position: 'absolute', right: 160, top: 12, fontSize: 14, display: 'flex', gap: 24 }}><span>Comments</span><span style={{ background: '#fff', color: C.xlGreen, padding: '2px 12px', borderRadius: 4, fontWeight: 600 }}>Share</span></div>
        <div style={{ position: 'absolute', right: 20, top: 8, fontSize: 18, display: 'flex', gap: 26 }}><span>—</span><span>☐</span><span>✕</span></div>
      </Div>
      {/* تبويبات الـ Ribbon */}
      <Div x={0} y={TITLE_H} w={1920} h={TABS_H} style={{ background: '#F5F5F5' }}>
        {tabsList.map((t, i) => {
          const x = 14 + [0, 52, 118, 182, 248, 360, 456, 516, 590, 646, 750][i];
          return <div key={t} style={{ position: 'absolute', left: x, top: 8, fontSize: 15, color: t === 'Home' ? C.xlGreen : '#333', fontWeight: t === 'Home' ? 600 : 400 }}>{t}{t === 'Home' && <div style={{ position: 'absolute', left: 0, right: 0, top: 25, height: 3, background: C.xlGreen, borderRadius: 2 }} />}</div>;
        })}
      </Div>
      <Div x={0} y={RIBBON_Y} w={1920} h={RIBBON_H} style={{ background: '#F5F5F5', borderTop: '1px solid #E0E0E0', borderBottom: '1px solid #D0D0D0' }}><HomeRibbon hot={p.hoverRibbon} /></Div>
      {/* Name Box + Formula Bar */}
      <Div x={0} y={FBAR_Y} w={1920} h={FBAR_H} style={{ background: '#fff', borderBottom: '1px solid #D0D0D0' }}>
        <Div x={8} y={7} w={120} h={26} style={{ border: '1px solid #C8C8C8', fontSize: 15, padding: '2px 8px', background: '#fff' }}>{activeL}{n.r1}{single ? '' : `:${L.letters[n.c2]}${n.r2}`}</Div>
        <div style={{ position: 'absolute', left: 140, top: 9, display: 'flex', gap: 10, fontSize: 14, color: '#888' }}>⋮ <span style={{ color: '#C0392B' }}>✕</span> <span style={{ color: '#217346' }}>✓</span></div>
        <div style={{ position: 'absolute', left: 218, top: 8, width: 26, height: 24 }}><Ico k="fx" s={24} /></div>
        <Div x={252} y={6} w={1652} h={28} style={{ border: edit ? '1px solid #217346' : '1px solid #E0E0E0', background: '#fff', padding: '3px 8px', fontSize: 16, fontFamily: CELL_FONT }}>
          {isFormula ? <FormulaText text={fxContent} hiLight={p.hiLight} parenRainbow={p.parenRainbow} /> : <Bi text={fxContent} />}
          {edit && caret && <span style={{ display: 'inline-block', width: 1, height: 18, background: '#000', verticalAlign: 'middle', marginLeft: 1 }} />}
        </Div>
      </Div>
      {/* رؤوس الأعمدة */}
      <Div x={0} y={HDR_Y} w={1920} h={HDR_H} style={{ background: C.hdr, borderBottom: '1px solid #BFBFBF' }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: ROWHDR_W, height: HDR_H, borderRight: '1px solid #D0D0D0' }} />
        {L.letters.map((l, i) => {
          const sel = i >= n.c1 && i <= n.c2;
          return <div key={l} style={{ position: 'absolute', left: colX(L, l), top: 0, width: colW(L, l), height: HDR_H, borderRight: '1px solid #D0D0D0', textAlign: 'center', lineHeight: '27px', fontSize: 15, color: sel ? '#0B5B2F' : '#444', background: sel ? '#D3E8DB' : 'transparent', borderBottom: sel ? '3px solid #217346' : 'none', boxSizing: 'border-box' }}>{l}</div>;
        })}
      </Div>
      {/* الشبكة */}
      <Div x={0} y={GRID_Y} w={1920} h={SHEETTABS_Y - GRID_Y} style={{ overflow: 'hidden' }}>
        <div style={{ position: 'absolute', left: 0, top: -GRID_Y, width: 1920, height: 1080 }}>
          {rowsDraw.map((r) => {
            const y = rowYpos(r);
            const rs = r >= n.r1 && r <= n.r2;
            return (
              <div key={r} style={{ display: 'contents' }}>
                <div style={{ position: 'absolute', left: 0, top: y, width: ROWHDR_W, height: ROW_H, background: rs ? '#D3E8DB' : C.hdr, borderBottom: '1px solid #D0D0D0', borderRight: rs ? '3px solid #217346' : '1px solid #BFBFBF', textAlign: 'center', lineHeight: '27px', fontSize: 14, color: rs ? '#0B5B2F' : '#444', boxSizing: 'border-box' }}>{r}</div>
                {L.letters.map((l) => {
                  const cv = p.getCell(l, r);
                  const isEd = edit && edit.letter === l && edit.row === r;
                  const txt = cv ? cv.text : '';
                  const align = cv?.align ?? (hasAr(txt) ? 'r' : 'l');
                  return (
                    <div key={l} style={{ position: 'absolute', left: colX(L, l), top: y, width: colW(L, l), height: ROW_H, borderRight: '1px solid #E1E1E1', borderBottom: '1px solid #E1E1E1', boxSizing: 'border-box', background: cv?.fill ?? '#fff', color: cv?.color ?? '#000', fontWeight: cv?.bold ? 700 : 400, fontFamily: CELL_FONT, fontSize: 16, lineHeight: '26px', padding: '0 6px', textAlign: align === 'r' ? 'right' : align === 'c' ? 'center' : 'left', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                      {!isEd && <Bi text={txt} />}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </Div>
      {/* مراجع ملوّنة أثناء الكتابة */}
      {edit && refList(edit.text).map((ref) => {
        const m = /^([A-Z]+)(\d+)$/.exec(ref);
        if (!m || colIdx(L, m[1]) < 0) return null;
        const rc = clipBottom(rectOf([m[1], +m[2]], [m[1], +m[2]]));
        return <Div key={ref} x={rc.x} y={rc.y} w={rc.w} h={rc.h} style={{ border: `2px solid ${colorOf(edit.text, ref)}`, background: colorOf(edit.text, ref) + '14' }} />;
      })}
      {(p.boxes ?? []).map((b, i) => { const rc = clipBottom(rectOf(b.from, b.to)); return <Div key={i} x={rc.x} y={rc.y} w={rc.w} h={rc.h} style={{ border: `3px ${b.dash ? 'dashed' : 'solid'} ${b.color}`, background: b.color + '12' }} />; })}
      {/* التحديد */}
      {!edit && (() => { const rc = clipBottom(rectOf(p.selection.from, p.selection.to)); return (
        <Div x={rc.x} y={rc.y} w={rc.w} h={rc.h} style={{ border: '2px solid #217346', background: single ? 'transparent' : 'rgba(33,115,70,0.10)' }}>
          <div style={{ position: 'absolute', right: -5, bottom: -5, width: 8, height: 8, background: '#217346', border: '1px solid #fff' }} />
        </Div>); })()}
      {p.autoFillIcon && (() => { const rc = rectOf(p.autoFillIcon, p.autoFillIcon); const y = Math.min(rc.y + rc.h + 6, SHEETTABS_Y - 28); return <Div x={rc.x + rc.w - 6} y={y} w={24} h={22} style={{ background: '#fff', border: '1px solid #9A9A9A', fontSize: 12, textAlign: 'center', lineHeight: '20px' }}>▦▾</Div>; })()}
      {/* خلية قيد التحرير */}
      {edit && editRect && (
        <Div x={editRect.x} y={editRect.y} w={editW} h={ROW_H} style={{ background: '#fff', border: '2px solid #217346', fontFamily: CELL_FONT, fontSize: 16, lineHeight: '24px', padding: '0 6px', zIndex: 3, overflow: 'visible' }}>
          {edit.text.startsWith('=') ? <FormulaText text={edit.text} /> : <Bi text={edit.text} />}
          {caret && <span style={{ display: 'inline-block', width: 1, height: 18, background: '#000', verticalAlign: 'middle' }} />}
        </Div>
      )}
      {/* Autocomplete + تلميح الوسائط */}
      {editRect && matches.length > 0 && (
        <Div x={editRect.x} y={editRect.y + ROW_H + 2} w={270} h={matches.length * 24 + 6} style={{ background: '#fff', border: '1px solid #A8A8A8', boxShadow: '0 2px 6px rgba(0,0,0,0.25)', zIndex: 5, padding: 3 }}>
          {matches.map((m, i) => <div key={m[0]} style={{ height: 24, display: 'flex', alignItems: 'center', gap: 8, padding: '0 6px', fontSize: 15, background: i === 0 ? '#CDE6F7' : 'transparent' }}><Ico k="fx" s={18} />{m[0]}</div>)}
          <Div x={278} y={0} w={330} h={92} style={{ background: '#fff', border: '1px solid #A8A8A8', fontSize: 13.5, padding: 8, lineHeight: '18px', color: '#222' }}>{matches[0][1]}</Div>
        </Div>
      )}
      {editRect && sig && ctx && (
        <Div x={Math.min(editRect.x, 1900 - (sig.items.join(', ').length * 8.3 + ctx.fn.length * 8.3 + 40))} y={editRect.y + ROW_H + 4} w={sig.items.join(', ').length * 8.3 + ctx.fn.length * 8.3 + 40} h={28} style={{ background: '#fff', border: '1px solid #A8A8A8', boxShadow: '0 2px 6px rgba(0,0,0,0.25)', fontSize: 15, padding: '3px 10px', zIndex: 5, direction: 'ltr', whiteSpace: 'nowrap' }}>
          <span>{ctx.fn}(</span>
          {sig.items.map((it, i) => <span key={i}><span style={{ fontWeight: i === sig.map(ctx.arg) ? 800 : 400, textDecoration: i === sig.map(ctx.arg) ? 'underline' : 'none' }}>{it}</span>{i < sig.items.length - 1 ? ', ' : ''}</span>)}
          <span>)</span>
        </Div>
      )}
      {/* تبويبات الأوراق */}
      <Div x={0} y={SHEETTABS_Y} w={1920} h={36} style={{ background: '#F3F3F3', borderTop: '1px solid #C8C8C8' }}>
        <div style={{ position: 'absolute', left: 10, top: 6, fontSize: 14, color: '#777' }}>◀ ▶</div>
        <div style={{ position: 'absolute', left: 70, top: 0, display: 'flex', alignItems: 'flex-start' }}>
          {p.sheets.map((s, i) => (
            <div key={s} style={{ height: 33, padding: '0 16px', fontSize: 15, lineHeight: '32px', background: i === p.activeSheet ? '#fff' : 'transparent', color: i === p.activeSheet ? '#217346' : '#333', fontWeight: i === p.activeSheet ? 600 : 400, borderBottom: i === p.activeSheet ? '3px solid #217346' : 'none', borderRight: '1px solid #D8D8D8' }}><Bi text={s} /></div>
          ))}
          <div style={{ padding: '0 14px', fontSize: 20, lineHeight: '30px', color: '#555' }}>+</div>
        </div>
      </Div>
      {/* شريط الحالة */}
      <Div x={0} y={STATUS_Y} w={1920} h={28} style={{ background: '#F3F3F3', borderTop: '1px solid #D0D0D0', fontSize: 13.5, color: '#444' }}>
        <div style={{ position: 'absolute', left: 14, top: 5 }}>{edit ? (edit.text.startsWith('=') ? 'Enter' : 'Enter') : 'Ready'}</div>
        <div style={{ position: 'absolute', left: 140, top: 5 }}>♿ Accessibility: Good to go</div>
        <div style={{ position: 'absolute', right: 300, top: 5, display: 'flex', gap: 22 }}>
          {!single && !edit && (nums > 0 ? <><span>Average: {(sum / nums).toLocaleString('en-US', { maximumFractionDigits: 1 })}</span><span>Count: {count}</span><span>Sum: {sum.toLocaleString('en-US')}</span></> : count > 0 ? <span>Count: {count}</span> : null)}
          {p.statusExtra && <span>{p.statusExtra}</span>}
        </div>
        <div style={{ position: 'absolute', right: 20, top: 4, display: 'flex', gap: 16, alignItems: 'center' }}>▦ ▭ ▥ <span style={{ width: 120, height: 3, background: '#999', display: 'inline-block' }} /> 100%</div>
      </Div>
      {p.children}
    </div>
  );
};
