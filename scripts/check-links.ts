import { existsSync, readFileSync, statSync } from 'node:fs';
import { join, posix, relative } from 'node:path';

const DIST = join(import.meta.dirname, '..', 'dist');
const BASE = (process.env.BASE_PATH || '/').replace(/\/$/, '');

const ATTR = /\s(?:href|src|srcset)="([^"]*)"/g;
const ID = /\sid="([^"]*)"/g;

function htmlFiles(): string[] {
  return [...new Bun.Glob('**/*.html').scanSync({ cwd: DIST })];
}

function resolve(pathname: string): string | null {
  const decoded = decodeURIComponent(pathname);
  const candidates = decoded.endsWith('/')
    ? [join(decoded, 'index.html')]
    : [decoded, `${decoded}.html`, join(decoded, 'index.html')];
  for (const candidate of candidates) {
    const file = join(DIST, candidate);
    if (existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

const idCache = new Map<string, Set<string>>();
function idsOf(file: string): Set<string> {
  let ids = idCache.get(file);
  if (!ids) {
    ids = new Set([...readFileSync(file, 'utf8').matchAll(ID)].map((m) => m[1]));
    idCache.set(file, ids);
  }
  return ids;
}

function urlsIn(html: string): string[] {
  const urls: string[] = [];
  for (const [, value] of html.matchAll(ATTR)) {
    // srcset holds "url 1x, url 2x"; href and src hold one URL.
    for (const part of value.split(',')) {
      const candidate = part.trim().split(/\s+/)[0];
      if (candidate) urls.push(candidate.replaceAll('&amp;', '&'));
    }
  }
  return urls;
}

const problems: string[] = [];
const pages = htmlFiles();

for (const page of pages) {
  const pageFile = join(DIST, page);
  const html = readFileSync(pageFile, 'utf8');
  const pagePath = `/${page}`;

  for (const raw of urlsIn(html)) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(raw) || raw.startsWith('//')) continue;

    const [beforeHash, fragment] = raw.split('#', 2);
    const pathOnly = beforeHash.split('?')[0];

    let target: string | null;
    if (pathOnly === '') {
      target = pageFile;
    } else {
      const absolute = pathOnly.startsWith('/')
        ? pathOnly
        : posix.join(posix.dirname(pagePath), pathOnly);
      if (BASE && !(absolute === BASE || absolute.startsWith(`${BASE}/`))) {
        problems.push(`${page}: ${raw} (outside the base path ${BASE})`);
        continue;
      }
      target = resolve(absolute.slice(BASE.length) || '/');
    }

    if (!target) {
      problems.push(`${page}: ${raw} (no such file)`);
    } else if (fragment && target.endsWith('.html') && !idsOf(target).has(fragment)) {
      problems.push(`${page}: ${raw} (no id="${fragment}" in ${relative(DIST, target)})`);
    }
  }
}

if (problems.length > 0) {
  console.error(`Broken internal links (${problems.length}):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`Internal links OK: ${pages.length} pages checked.`);
