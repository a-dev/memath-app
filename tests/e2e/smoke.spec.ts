import { expect, test } from '@playwright/test';

import { PAGES } from './pages';

for (const path of PAGES) {
  test(`${path} loads with one h1`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
  });
}

test('an unknown path shows the 404 page', async ({ page }) => {
  const response = await page.goto('/no-such-page');
  expect(response?.status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Wrong answer.');
});

const SCRIPT_PAGES: Partial<Record<(typeof PAGES)[number], { count: number; label: string }>> = {
  '/': { count: 2, label: 'the wordmark and demo scripts' },
  '/support': { count: 2, label: 'the wordmark and form scripts' },
};

for (const path of PAGES) {
  const expected = SCRIPT_PAGES[path] ?? { count: 1, label: 'only the wordmark script' };
  test(`${path} ships ${expected.label}`, async ({ page }) => {
    await page.goto(path);
    const scripts = page.locator('script:not([type="application/ld+json"])');
    await expect(scripts).toHaveCount(expected.count);
    for (const script of await scripts.all()) {
      await expect(script).toHaveAttribute('type', 'module');
    }
  });
}

test('every page shares the default Open Graph image', async ({ page, request }) => {
  for (const path of PAGES) {
    await page.goto(path);
    const image = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(image).toMatch(/\/og\.png$/);
  }
  const response = await request.get('/og.png');
  expect(response.headers()['content-type']).toBe('image/png');
});
