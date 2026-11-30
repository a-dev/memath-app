import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import sharp from 'sharp';

const [, , list, outDir, onlyLang, onlyTheme] = process.argv;
const TOP = 165; // status bar and Dynamic Island, in device pixels (1206 x 2622)
const GEAR = { x: 1081, y: 330, r: 118 }; // Expo dev-menu floating button
// On Home the button covers the corner of the wordmark's "h". Redraw it from the app's own path
// (src/components/ui/logo-paths.ts), placed by measuring the "m" in a capture.
const LOGO_H =
  'M290.75 70.823q-2.838 0-4.09-.842-1.253-.843-1.52-2.222a15.3 15.3 0 0 1-.269-2.93V15.22q0-1.608.31-2.943.313-1.336 1.564-2.151t4.09-.815 4.062.843 1.52 2.178q.297 1.337.297 2.973V33.3q1.595-1.713 4.11-3.235 2.516-1.523 6.045-1.523 5.237 0 9.398 2.615t6.61 7.185q2.447 4.569 2.447 10.572v16.002q0 1.55-.296 2.887-.297 1.335-1.506 2.164-1.21.828-4.104.828-2.783 0-4.062-.815-1.281-.815-1.577-2.178-.296-1.365-.296-3.027V48.828q0-2.653-.913-4.566a6.94 6.94 0 0 0-2.68-2.997q-1.77-1.084-4.367-1.084-3.455 0-5.933 2.055t-2.876 5.143v17.536a13 13 0 0 1-.31 2.915q-.312 1.364-1.535 2.179-1.224.814-4.12.814';
const LOGO = { x: 160.3, y: 282.8, scale: 2.648 };
const INK = { light: '#1A1C1E', dark: '#FAFAFB' };

const rows = readFileSync(list, 'utf8')
  .trim()
  .split('\n')
  .map((line) => line.split(' '))
  .filter(
    ([lang, theme]) => (!onlyLang || lang === onlyLang) && (!onlyTheme || theme === onlyTheme),
  );

for (const [lang, theme, screen, path] of rows) {
  const image = sharp(path);
  const { width, height } = await image.metadata();
  const sample = await sharp(path)
    .extract({ left: width - 10, top: GEAR.y - 4, width: 8, height: 8 })
    .raw()
    .toBuffer();
  const [r, g, b] = sample;
  const fill = `rgb(${r},${g},${b})`;
  const patch = Buffer.from(
    `<svg width="${width}" height="${height}"><defs><clipPath id="c"><circle cx="${GEAR.x}" cy="${GEAR.y}" r="${GEAR.r}"/></clipPath></defs><circle cx="${GEAR.x}" cy="${GEAR.y}" r="${GEAR.r}" fill="${fill}"/>${
      screen === 'home'
        ? `<g><path d="${LOGO_H}" fill="${INK[theme]}" transform="translate(${LOGO.x} ${LOGO.y}) scale(${LOGO.scale})"/></g>`
        : ''
    }</svg>`,
  );
  const dir = join(outDir, lang, theme);
  mkdirSync(dir, { recursive: true });
  const buffer = process.env.NO_DEV_BUTTON
    ? await sharp(path).png().toBuffer()
    : await sharp(path)
        .composite([{ input: patch }])
        .png()
        .toBuffer();
  await sharp(buffer)
    .extract({ left: 0, top: TOP, width, height: height - TOP })
    .resize({ width: 900 })
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(join(dir, `${screen}.png`));
  console.log(lang, theme, screen, fill);
}
