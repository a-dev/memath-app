// @ts-check
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import cssModules from './css-modules.config.mjs';
import markdownPages from './scripts/markdown-pages.mjs';
import wrapTables from './scripts/rehype-wrap-tables.mjs';
import { DEFAULT_LANG, LOCALES } from './src/i18n/ui.ts';

export default defineConfig({
  vite: cssModules,
  markdown: { processor: satteri({ hastPlugins: [wrapTables] }) },
  site: 'https://memath.app',
  base: '/',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    markdownPages(),
    sitemap({
      filter: (page) => !/\/(404|support\/thanks)\/?$/.test(page),
      i18n: {
        defaultLocale: DEFAULT_LANG,
        locales: Object.fromEntries(LOCALES.map((locale) => [locale, locale])),
      },
    }),
  ],
  i18n: {
    defaultLocale: DEFAULT_LANG,
    locales: [...LOCALES],
    routing: { prefixDefaultLocale: false },
  },
});
