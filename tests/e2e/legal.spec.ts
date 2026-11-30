import { expect, test } from '@playwright/test';

for (const path of ['/privacy', '/terms']) {
  test(`${path} renders from the legal collection with a contents list`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByText('Last updated:')).toBeVisible();
    const toc = page.getByRole('navigation', { name: 'Contents' });
    const first = toc.getByRole('link').first();
    const target = (await first.getAttribute('href')) ?? '';
    await expect(page.locator(target)).toHaveCount(1);
  });
}

for (const locale of ['', '/es', '/de', '/ja']) {
  for (const path of ['/privacy', '/terms']) {
    test(`${locale}${path} has no internal publication notes`, async ({ page }) => {
      await page.goto(`${locale}${path}`);
      await expect(page.locator('main')).not.toContainText(/\b(?:TODO|FIXME|TBD)\b|app phase \d+/i);
      await expect(page.locator('mark.todo')).toHaveCount(0);
    });
  }
}

test('the privacy policy describes the website', async ({ page }) => {
  await page.goto('/privacy');
  await expect(
    page.getByRole('heading', { name: 'The website and the Support form' }),
  ).toBeVisible();
});
