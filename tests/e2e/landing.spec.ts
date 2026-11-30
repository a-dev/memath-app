import { expect, test } from '@playwright/test';

test('/ shows the headline, App Store download links, and Google Play coming soon', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Race the Numbers');
  for (const store of ['app-store', 'google-play']) {
    await expect(page.locator(`[data-store="${store}"]`)).toHaveCount(2);
  }
  const appStoreLinks = page.locator('a[data-store="app-store"]');
  const appStoreUrl = 'https://apps.apple.com/app/memath-speed-math-game/id6834571955';
  await expect(appStoreLinks).toHaveCount(2);
  await expect(appStoreLinks.first()).toHaveAttribute('href', appStoreUrl);
  await expect(appStoreLinks.last()).toHaveAttribute('href', appStoreUrl);
  await expect(page.locator('[data-store="google-play"][aria-disabled="true"]')).toHaveCount(2);
  await expect(page.getByText('Coming soon')).toHaveCount(2);
});

test('/ headings go h1, then h2, then h3', async ({ page }) => {
  await page.goto('/');
  const levels = await page
    .locator('main :is(h1, h2, h3)')
    .evaluateAll((els) => els.map((el) => Number(el.tagName[1])));
  expect(levels[0]).toBe(1);
  levels.slice(1).forEach((level, i) => expect(level - levels[i]).toBeLessThanOrEqual(1));
});

test('every landing-page FAQ answer links to Help, and a disclosure link opens its section', async ({
  page,
}) => {
  await page.goto('/');
  const answers = page.locator('section[aria-labelledby="faq-title"] details');
  const answerCount = await answers.count();
  expect(answerCount).toBeGreaterThan(0);

  for (const answer of await answers.all()) {
    const link = answer.locator('a[href^="/help#"]');
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute('href', /^\/help#[a-z-]+$/);
  }

  const firstAnswer = answers.first();
  await firstAnswer.locator('summary').click();
  const helpLink = firstAnswer.getByRole('link', { name: 'Read more in the Help' });
  await expect(helpLink).toBeVisible();
  await helpLink.click();

  await expect(page).toHaveURL(/\/help#unlock$/);
  await expect(page.locator('#unlock')).toBeInViewport();
});

test('reduced motion shows the bracketed result without animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const result = page.getByText('(7 + 4 − 2) × 3', { exact: true }).locator('..');
  await expect(result).toHaveText(/\(7 \+ 4 − 2\) × 3\s*= 27/);
  await expect(result).toHaveCSS('opacity', '1');
  const animations = await page.evaluate(
    () => document.getAnimations().filter((a) => a instanceof CSSAnimation).length,
  );
  expect(animations).toBe(0);
});

test('story decorations animate with scrolling and respect reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  const symbols = page.locator(
    'section[aria-labelledby="play-story-title"] span[aria-hidden="true"]',
  );
  const representative = symbols.first();
  await expect(representative).toBeAttached();
  await representative.scrollIntoViewIfNeeded();
  await expect(representative).toBeVisible();

  await representative.evaluate((element) => {
    window.scrollTo(
      0,
      element.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.8,
    );
  });
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      }),
  );
  const initialTransform = await representative.evaluate(
    (element) => getComputedStyle(element).transform,
  );
  await page.evaluate(() => window.scrollBy(0, 240));
  await expect
    .poll(() => representative.evaluate((element) => getComputedStyle(element).transform))
    .not.toBe(initialTransform);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect
    .poll(() =>
      symbols.evaluateAll(
        (elements) =>
          elements.length > 0 && elements.every((element) => element.getAnimations().length === 0),
      ),
    )
    .toBe(true);
});
