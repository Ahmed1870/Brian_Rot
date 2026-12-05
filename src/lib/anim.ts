import { TYPE_CUM } from '../timing';
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = (x: number) => { const t = clamp(x); return t * t * (3 - 2 * t); };
export const prog = (t: number, a: number, b: number) => ease((t - a) / Math.max(1e-6, b - a));
export const lin = (t: number, a: number, b: number) => clamp((t - a) / Math.max(1e-6, b - a));
/** عدد الحروف المكتوبة عند الزمن t (بإيقاع بشري ثابت من TYPE_CUM) */
export function typedCount(t: number, t0: number, len: number, speed = 1): number {
  const el = t - t0;
  if (el < 0) return 0;
  let k = 0;
  while (k < len && k < TYPE_CUM.length && TYPE_CUM[k] / speed <= el) k++;
  return k;
}
export const typeEnd = (t0: number, len: number, speed = 1) => t0 + TYPE_CUM[Math.max(0, Math.min(len, TYPE_CUM.length) - 1)] / speed;
export type WP = { t: number; x: number; y: number; click?: boolean; dbl?: boolean };
/** موضع المؤشر: حركة سلسة بين نقاط مع انحناء خفيف */
export function cursorAt(t: number, wps: WP[]): { x: number; y: number } {
  if (t <= wps[0].t) return { x: wps[0].x, y: wps[0].y };
  for (let i = 1; i < wps.length; i++) {
    const a = wps[i - 1], b = wps[i];
    if (t <= b.t) {
      const s = ease((t - a.t) / Math.max(1e-6, b.t - a.t));
      const dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 1;
      const bend = Math.sin(Math.PI * s) * Math.min(28, d * 0.06);
      return { x: a.x + dx * s + (-dy / d) * bend, y: a.y + dy * s + (dx / d) * bend };
    }
  }
  const l = wps[wps.length - 1];
  return { x: l.x, y: l.y };
}
export const clickTimes = (wps: WP[]) => wps.flatMap((w) => (w.dbl ? [w.t, w.t + 0.16] : w.click ? [w.t] : []));
