import React from 'react';
import { Img, staticFile } from 'remotion';
import { C } from '../theme';
import { CAIRO, INTER } from './fonts';

const Logo: React.FC<{ s: number }> = ({ s }) => (
  <div style={{ width: s, height: s, background: '#fff', borderRadius: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Img src={staticFile('logo.svg')} style={{ width: s * 0.86, height: s * 0.86 }} />
  </div>
);
export const TitleCard: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, background: C.navy, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 28, zIndex: 100 }}>
    <Logo s={230} />
    <div dir="rtl" style={{ fontFamily: CAIRO, fontWeight: 700, fontSize: 64, color: C.accent }}>الدرس 8</div>
    <div dir="rtl" style={{ fontFamily: CAIRO, fontWeight: 700, fontSize: 84, color: C.accent }}>المنطق الشرطي والتحكم في القرارات</div>
    <div dir="rtl" style={{ fontFamily: CAIRO, fontWeight: 600, fontSize: 36, color: '#fff' }}>كورس Excel · منظومة</div>
  </div>
);
export const OutroCard: React.FC = () => (
  <div style={{ position: 'absolute', inset: 0, background: C.navy, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 34 }}>
    <Logo s={230} />
    <div dir="rtl" style={{ fontFamily: CAIRO, fontWeight: 700, fontSize: 70, color: C.accent }}>نكمل في الدرس القادم</div>
    <div dir="ltr" style={{ fontFamily: CAIRO, fontWeight: 600, fontSize: 40, color: '#fff' }}>
      <span dir="rtl" style={{ unicodeBidi: 'isolate' }}>منظومة</span> — <span style={{ fontFamily: INTER }}>Monzoma Digital</span>
    </div>
  </div>
);
