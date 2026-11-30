import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { load } from 'cheerio';
import { expect, test } from 'vitest';

import type { Store } from '../config/stores';
import StoreBadges from './StoreBadges.astro';

async function render(stores: readonly Store[]) {
  const container = await AstroContainer.create();
  return container.renderToString(StoreBadges, { props: { lang: 'en', stores } });
}

const appStore: Store = {
  id: 'app-store',
  name: 'App Store',
  url: null,
};

const googlePlay: Store = {
  id: 'google-play',
  name: 'Google Play',
  url: null,
};

test('unavailable stores render disabled badges with coming-soon text', async () => {
  const $ = load(await render([appStore, googlePlay]));

  for (const storeId of ['app-store', 'google-play'] as const) {
    const badge = $(`[data-store="${storeId}"]`);

    expect(badge).toHaveLength(1);
    expect(badge.is('a')).toBe(false);
    expect(badge.attr('aria-disabled')).toBe('true');
    expect(badge.text()).toContain('Coming soon');
  }
});

test('an available store renders a link while the unavailable store stays disabled', async () => {
  const fixtureUrl = 'https://example.com/fixtures/app-store';
  const $ = load(await render([{ ...appStore, url: fixtureUrl }, googlePlay]));
  const appStoreBadge = $('[data-store="app-store"]');
  const googlePlayBadge = $('[data-store="google-play"]');

  expect(appStoreBadge).toHaveLength(1);
  expect(appStoreBadge.is('a')).toBe(true);
  expect(appStoreBadge.attr('href')).toBe(fixtureUrl);
  expect(appStoreBadge.attr('aria-disabled')).toBeUndefined();
  expect(appStoreBadge.text()).not.toContain('Coming soon');

  expect(googlePlayBadge).toHaveLength(1);
  expect(googlePlayBadge.is('a')).toBe(false);
  expect(googlePlayBadge.attr('aria-disabled')).toBe('true');
  expect(googlePlayBadge.text()).toContain('Coming soon');
});
