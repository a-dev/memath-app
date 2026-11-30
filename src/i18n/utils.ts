import { BASE, url } from '../lib/url';
import { DEFAULT_LANG, LOCALES, type Lang, type UiKey, ui } from './ui';

function isLang(value: string | undefined): value is Lang {
  return (LOCALES as readonly string[]).includes(value ?? '');
}

/** The locale of a page URL: its first path segment after the base, or English. */
export function getLang(pageUrl: URL): Lang {
  const [first] = pageUrl.pathname
    .slice(BASE.length)
    .replace(/\.html$/, '')
    .split('/')
    .filter(Boolean);
  return isLang(first) ? first : DEFAULT_LANG;
}

/** The page's path without base, locale or `.html`: `/de/help.html` → `/help`, `/de.html` → `/`. */
export function pagePath(pageUrl: URL): string {
  const path = pageUrl.pathname.slice(BASE.length).replace(/(\/index)?\.html$/, '');
  return path.replace(new RegExp(`^/(${LOCALES.join('|')})(?=/|$)`), '') || '/';
}

/** `t(lang)('nav.help')`. Falls back to English when a locale lacks a key. */
export function t(lang: Lang) {
  return (key: UiKey): string =>
    (ui[lang] as Partial<Record<UiKey, string>>)[key] ?? ui[DEFAULT_LANG][key];
}

/** A site path in a locale, with the base path: English has no prefix (`/help`, `/de/help`). */
export function localizedPath(path: string, lang: Lang): string {
  const clean = path === '/' ? '' : path.replace(/\/$/, '');
  return url(lang === DEFAULT_LANG ? clean || '/' : `/${lang}${clean}`);
}

/** `getStaticPaths` for pages under `src/pages/[...lang]/`: English at the root. */
export function langPaths() {
  return LOCALES.map((lang) => ({
    params: { lang: lang === DEFAULT_LANG ? undefined : lang },
    props: { lang },
  }));
}

/**
 * For each English entry, the locale's own entry if `isSame` finds one, else the English one.
 * Help and legal pages use it to fall back section by section.
 */
export function localizedEntries<T extends { data: { lang: string } }>(
  entries: T[],
  lang: Lang,
  isSame: (entry: T, english: T) => boolean,
): T[] {
  return entries
    .filter((entry) => entry.data.lang === DEFAULT_LANG)
    .map((english) => entries.find((e) => e.data.lang === lang && isSame(e, english)) ?? english);
}
