// بيانات توضيحية حتمية (seeded) — تُحسب مرة واحدة عند تحميل الموديول.
import { evaluate, Val, isErr } from './engine';

function mulberry32(a: number) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export const FIRST_ROW = 2;
export const BRANCHES = [
  { name: 'القاهرة', code: 'N', annual: 15_300_000 },
  { name: 'الجيزة', code: 'N', annual: 12_400_000 },
  { name: 'المنصورة', code: 'D', annual: 11_100_000 },
  { name: 'أسيوط', code: 'S', annual: 9_800_000 },
];
export const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const SEASON = [0.84, 0.82, 0.9, 0.92, 0.95, 0.98, 1.0, 1.02, 1.0, 1.06, 1.22, 1.31];

export type PerfRow = { label: string; sales: number; margin: number; code: string; isNew: 'نعم' | 'لا' };
export const PERF: PerfRow[] = [];
(() => {
  const rnd = mulberry32(2025);
  BRANCHES.forEach((b, bi) => {
    const raw = SEASON.map((s) => s * (1 + (rnd() - 0.5) * 0.12));
    const sum = raw.reduce((a, c) => a + c, 0);
    const vals = raw.map((r) => Math.round(((r / sum) * b.annual) / 1000) * 1000);
    vals[11] += b.annual - vals.reduce((a, c) => a + c, 0); // المجموع السنوي = الرقم المرجعي بالضبط
    vals.forEach((v, mi) => {
      const margin = Math.round((0.2 + (rnd() - 0.5) * 0.1 + (bi === 0 ? 0.01 : bi === 3 ? -0.015 : 0)) * 1000) / 1000;
      PERF.push({ label: `${b.name} — ${MONTHS[mi]}`, sales: v, margin, code: b.code, isNew: bi === 1 && mi < 2 ? 'نعم' : 'لا' });
    });
  });
})();
// ضبط الهوامش ليطابق إجمالي الربح الرقم المرجعي 9.72 مليون (هامش 20%) ثم تثبيت آخر صف
(() => {
  const target = 9_720_000;
  const tot = PERF.reduce((a, r) => a + r.sales, 0);
  const delta = (target - PERF.reduce((a, r) => a + r.sales * r.margin, 0)) / tot;
  PERF.forEach((r) => { r.margin = Math.round((r.margin + delta) * 10000) / 10000; });
  const last = PERF[PERF.length - 1];
  const rest = PERF.slice(0, -1).reduce((a, r) => a + r.sales * r.margin, 0);
  last.margin = Math.round(((target - rest) / last.sales) * 10000) / 10000;
})();
export const LAST_ROW = FIRST_ROW + PERF.length - 1; // 49

export const FORMULAS = {
  F: (r: number) => `=IF(B${r}>=1200000,"حقق الهدف","يحتاج متابعة")`,
  G_NESTED: (r: number) => `=IF(B${r}>=1500000,"ممتاز",IF(B${r}>=1200000,"جيد",IF(B${r}>=900000,"مقبول","يحتاج خطة")))`,
  G: (r: number) => `=IFS(B${r}>=1500000,"ممتاز",B${r}>=1200000,"جيد",B${r}>=900000,"مقبول",TRUE,"يحتاج خطة")`,
  H_AND: (r: number) => `=IF(AND(B${r}>=1200000,C${r}>=0.2),"يستحق","لا يستحق")`,
  H: (r: number) => `=IF(OR(AND(B${r}>=1200000,C${r}>=0.2),E${r}="نعم"),"يستحق","لا يستحق")`,
  I: (r: number) => `=SWITCH(D${r},"N","القاهرة الكبرى","S","الصعيد","D","الدلتا","غير معروف")`,
};
export type FCol = 'F' | 'G' | 'H' | 'I';
export const HEADERS: Record<string, string> = { A: 'الفرع — الشهر', B: 'مبيعات الشهر', C: 'هامش الربح', D: 'كود المنطقة', E: 'فرع جديد؟', F: 'الحالة', G: 'تصنيف الأداء', H: 'مكافأة؟', I: 'المنطقة' };

// قيم الأعمدة المحسوبة (تُحسب فعلًا بالمحرك)
const base = (ref: string): Val => {
  const m = /^([A-E])(\d+)$/.exec(ref);
  if (!m) return null;
  const row = PERF[parseInt(m[2], 10) - FIRST_ROW];
  if (!row) return null;
  return { A: row.label, B: row.sales, C: row.margin, D: row.code, E: row.isNew }[m[1] as 'A'] as Val;
};
function col(fn: (r: number) => string): Val[] {
  return PERF.map((_, i) => evaluate(fn(i + FIRST_ROW), base));
}
export const VALUES: Record<'F' | 'G' | 'G_NESTED' | 'H_AND' | 'H' | 'I', Val[]> = {
  F: col(FORMULAS.F), G: col(FORMULAS.G), G_NESTED: col(FORMULAS.G_NESTED), H_AND: col(FORMULAS.H_AND), H: col(FORMULAS.H), I: col(FORMULAS.I),
};
export const TOTAL_SALES = PERF.reduce((a, r) => a + r.sales, 0);
export const TOTAL_PROFIT = PERF.reduce((a, r) => a + r.sales * r.margin, 0);

export function fmt(v: Val, colLetter: string): string {
  if (v === null) return '';
  if (isErr(v)) return v.err;
  if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
  if (typeof v === 'number') {
    if (colLetter === 'C') return (v * 100).toFixed(1) + '%';
    return v.toLocaleString('en-US');
  }
  return v;
}
export function baseValue(ref: string): Val { return base(ref); }

// ---- ورقة المبيعات (درس 8: مشهد 1 فقط): صفوف طلبات توضيحية تُولَّد عند الطلب لكل صف مرئي ----
const PRODUCTS: [string, string, number][] = [
  ['تكييف سبليت 2.25 حصان', 'تكييفات', 27500], ['غسالة أوتوماتيك 9 كجم', 'غسالات', 16500], ['ثلاجة 400 لتر', 'ثلاجات', 21000],
  ['موبايل 256 جيجا', 'موبايلات', 14000], ['شاشة 55 بوصة', 'شاشات', 18000], ['لابتوب 15.6 بوصة', 'لابتوبات', 23000],
];
const SB = ['القاهرة', 'الجيزة', 'المنصورة', 'أسيوط'];
const SG = ['القاهرة', 'الجيزة', 'الدقهلية', 'أسيوط'];
export const SALES_ROWS = 18400;
export const SALES_HEADERS = ['رقم الطلب', 'التاريخ', 'المنتج', 'الفئة', 'الفرع', 'المحافظة', 'الكمية', 'سعر الوحدة', 'الخصم', 'الإجمالي', 'التكلفة'];
export function salesRow(i: number): string[] {
  const r = mulberry32(i * 7919 + 13);
  const p = PRODUCTS[Math.floor(r() * PRODUCTS.length)];
  const bi = Math.floor(r() * 4);
  const qty = 1 + Math.floor(r() * 3);
  const disc = [0, 0, 0.05, 0.1][Math.floor(r() * 4)];
  const day = 1 + Math.floor(r() * 28);
  const mon = 1 + Math.floor(r() * 12);
  const total = Math.round(qty * p[2] * (1 - disc));
  const cost = Math.round(total * 0.8);
  return [
    String(100000 + i), `2025-${String(mon).padStart(2, '0')}-${String(day).padStart(2, '0')}`, p[0], p[1], SB[bi], SG[bi],
    String(qty), p[2].toLocaleString('en-US'), Math.round(disc * 100) + '%', total.toLocaleString('en-US'), cost.toLocaleString('en-US'),
  ];
}
