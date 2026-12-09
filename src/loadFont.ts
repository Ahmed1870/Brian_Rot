import { continueRender, delayRender, staticFile } from 'remotion';

// Cairo is bundled locally in public/fonts — no web fonts at render time.
const handle = delayRender('Loading local Cairo font');

const cairo = new FontFace(
  'CairoLocal',
  `url(${staticFile('fonts/Cairo-Bold.ttf')}) format('truetype')`,
  { weight: '100 1000', style: 'normal' },
);

cairo
  .load()
  .then((loaded) => {
    document.fonts.add(loaded);
    continueRender(handle);
  })
  .catch((err) => {
    console.error('Cairo font failed to load, using fallback', err);
    continueRender(handle);
  });
