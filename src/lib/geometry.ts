export const TITLE_H = 44, TABS_H = 38, RIBBON_Y = 82, RIBBON_H = 120, FBAR_Y = 202, FBAR_H = 40;
export const HDR_Y = 242, HDR_H = 28, ROW_H = 28, ROWHDR_W = 56;
export const GRID_Y = HDR_Y + HDR_H; // 270
export const VISIBLE_ROWS = 26;
export const SHEETTABS_Y = 1016, STATUS_Y = 1052;
export type Layout = { letters: string[]; widths: number[] };
export const PERF_LAYOUT: Layout = {
  letters: 'ABCDEFGHIJKLM'.split(''),
  widths: [250, 150, 100, 110, 110, 170, 160, 150, 160, 120, 150, 120, 120],
};
export const SALES_LAYOUT: Layout = {
  letters: 'ABCDEFGHIJK'.split(''),
  widths: [110, 120, 230, 120, 120, 120, 90, 130, 90, 140, 140],
};
export const colIdx = (L: Layout, letter: string) => L.letters.indexOf(letter);
export const colX = (L: Layout, letter: string) => ROWHDR_W + L.widths.slice(0, colIdx(L, letter)).reduce((a, c) => a + c, 0);
export const colW = (L: Layout, letter: string) => L.widths[colIdx(L, letter)];
export const rowY = (row: number, topRow: number) => GRID_Y + (row - topRow) * ROW_H;
export function cellRect(L: Layout, letter: string, row: number, topRow = 1) {
  return { x: colX(L, letter), y: rowY(row, topRow), w: colW(L, letter), h: ROW_H };
}
export const cellCenter = (L: Layout, letter: string, row: number, topRow = 1, dx = 0) => {
  const r = cellRect(L, letter, row, topRow);
  return { x: r.x + r.w / 2 + dx, y: r.y + r.h / 2 };
};
// مواضع ثابتة في الـ Ribbon (Home)
export const CF_BTN = { x: 912, y: 126 };
export const SHEET_TAB_X = [120, 240, 340, 440]; // مراكز تبويبات الأوراق التقريبية
