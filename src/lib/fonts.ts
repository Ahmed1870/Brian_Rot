import { loadFont as loadCairo } from '@remotion/google-fonts/Cairo';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
const cairo = loadCairo('normal', { weights: ['400', '600', '700'], subsets: ['arabic', 'latin'] });
const inter = loadInter('normal', { weights: ['400', '500', '600', '700'], subsets: ['latin'] });
export const CAIRO = `${cairo.fontFamily}, 'Segoe UI', Tahoma, sans-serif`;
export const INTER = `${inter.fontFamily}, ${cairo.fontFamily}, 'Segoe UI', Arial, sans-serif`;
export const CELL_FONT = `${inter.fontFamily}, ${cairo.fontFamily}, Calibri, 'Segoe UI', sans-serif`;
