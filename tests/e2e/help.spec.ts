import { expect, test } from '@playwright/test';

const LINKED_ANCHORS = [
  'left-to-right',
  'unlock',
  'reset-progress',
  'language',
  'privacy',
  'troubleshooting',
];

test.describe('help page with JS off', () => {
  test.use({ javaScriptEnabled: false });

  test('every TOC link has a matching section', async ({ page }) => {
    await page.goto('/help');
    const hrefs = await page
      .locator('nav[aria-labelledby="help-toc-heading"] a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(hrefs.length).toBeGreaterThanOrEqual(13);
    for (const href of hrefs) {
      expect(href).toMatch(/^#[a-z0-9-]+$/);
      await expect(page.locator(`section${href}`)).toHaveCount(1);
    }
  });

  test('linked anchors exist and a TOC link scrolls to its section', async ({ page }) => {
    await page.goto('/help');
    for (const anchor of LINKED_ANCHORS) {
      await expect(page.locator(`section#${anchor}`)).toHaveCount(1);
    }
    await page.getByRole('link', { name: 'Troubleshooting' }).first().click();
    await expect(page).toHaveURL(/#troubleshooting$/);
    await expect(page.locator('#troubleshooting h2')).toBeInViewport();
  });

  test('ends with a link to Support', async ({ page }) => {
    await page.goto('/help');
    await expect(page.getByRole('link', { name: 'Contact support' })).toHaveAttribute(
      'href',
      '/support',
    );
  });
});
