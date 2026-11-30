import { expect, test } from '@playwright/test';

test('keyboard reaches skip link, header and footer links in order', async ({ page }) => {
  await page.goto('/help');
  const order: string[] = [];
  for (let i = 0; i < 200; i++) {
    await page.keyboard.press('Tab');
    const href = await page.evaluate(() =>
      document.activeElement === document.body
        ? null
        : (document.activeElement?.getAttribute('href') ?? ''),
    );
    if (href === null || (order.length > 0 && href === order[0])) break;
    order.push(href);
  }
  expect(order.slice(0, 4)).toEqual(['#main', '/', '/help', '/support']);
  expect(order.slice(-8)).toEqual([
    '/privacy',
    '/support',
    '/terms',
    '/llms.txt',
    '/help',
    '/es/help',
    '/de/help',
    '/ja/help',
  ]);
});

test('active nav link has aria-current', async ({ page }) => {
  await page.goto('/support');
  await expect(page.locator('header a[aria-current="page"]')).toHaveText('Support');
  await expect(page.locator('header a[aria-current]')).toHaveCount(1);
});
