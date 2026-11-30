import { expect, test } from '@playwright/test';

import { PAGES } from './pages';

const LOCALES = ['es', 'de', 'ja'] as const;
const localized = (lang: string, path: string) => `/${lang}${path === '/' ? '' : path}`;

for (const lang of LOCALES) {
  for (const path of PAGES) {
    test(`${localized(lang, path)} loads in ${lang}`, async ({ page }) => {
      const response = await page.goto(localized(lang, path));
      expect(response?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('h1')).toHaveCount(1);
    });
  }
}

test('/de shows German UI strings', async ({ page }) => {
  await page.goto('/de');
  await expect(
    page.getByRole('navigation', { name: 'Hauptmenü' }).getByRole('link', { name: 'Hilfe' }),
  ).toBeVisible();
});

test('every page links to its other languages', async ({ page }) => {
  for (const path of PAGES.filter((p) => p !== '/support/thanks')) {
    await page.goto(localized('de', path));
    const links = page.locator('link[rel="alternate"][hreflang]');
    await expect(links).toHaveCount(5);
    const ja = await links.and(page.locator('[hreflang="ja"]')).getAttribute('href');
    expect(new URL(ja ?? '').pathname).toBe(localized('ja', path));
    const fallback = await links.and(page.locator('[hreflang="x-default"]')).getAttribute('href');
    expect(new URL(fallback ?? '').pathname).toBe(path);
  }
});

test('the language switcher keeps the current page', async ({ page }) => {
  await page.goto('/help');
  const switcher = page.getByRole('navigation', { name: 'Language' });
  await expect(switcher.getByRole('link', { name: 'English' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await switcher.getByRole('link', { name: 'Deutsch' }).click();
  await expect(page).toHaveURL(/\/de\/help$/);
  await page
    .getByRole('navigation', { name: 'Sprache' })
    .getByRole('link', { name: '日本語' })
    .click();
  await expect(page).toHaveURL(/\/ja\/help$/);
  await page
    .getByRole('navigation', { name: '言語' })
    .getByRole('link', { name: 'English' })
    .click();
  await expect(page).toHaveURL(/\/help$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
