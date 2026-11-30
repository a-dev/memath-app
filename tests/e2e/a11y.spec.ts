import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { DEFAULT_LANG, LOCALES } from '../../src/i18n/ui';
import { PAGES } from './pages';

const localized = (path: string, lang: string) =>
  lang === DEFAULT_LANG ? path : `/${lang}${path === '/' ? '' : path}`;

for (const lang of LOCALES) {
  for (const path of PAGES) {
    for (const colorScheme of ['light', 'dark'] as const) {
      test(`axe: ${localized(path, lang)} (${colorScheme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
        await page.goto(localized(path, lang));
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(
          violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`),
        ).toEqual([]);
      });
    }
  }
}

// WCAG 1.4.10: at 320 CSS px (1280 px at 400% zoom, or a small phone) nothing scrolls sideways.
const reflowRoutes = [
  ...PAGES,
  ...LOCALES.filter((lang) => lang !== DEFAULT_LANG).flatMap((lang) =>
    ['/help', '/support'].map((path) => localized(path, lang)),
  ),
];

for (const route of reflowRoutes) {
  test(`reflow: ${route} has no horizontal scroll at 320 px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto(route);
    await page.evaluate(async () => {
      await document.fonts.ready;
    });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, route).toBeLessThanOrEqual(0);
  });
}
