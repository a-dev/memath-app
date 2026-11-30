import { readdir, readFile, writeFile } from 'node:fs/promises';

import { load } from 'cheerio';
import TurndownService from 'turndown';

const converter = new TurndownService({ headingStyle: 'atx', codeBlockStyle: 'fenced' });
converter.keep(['table']);
converter.addRule('anchor', {
  filter: (node) => node.nodeName === 'SPAN' && node.hasAttribute('data-md-anchor'),
  replacement: (_, node) => `\n\n<a id="${node.getAttribute('data-md-anchor')}"></a>\n\n`,
});
converter.addRule('faqQuestion', {
  filter: 'summary',
  replacement: (question) => `\n\n### ${question}\n\n`,
});

export default function markdownPages() {
  return {
    name: 'markdown-pages',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const pages = new Map();
        for (const file of await readdir(dir, { recursive: true })) {
          if (!file.endsWith('.html')) continue;
          const $ = load(await readFile(new URL(file, dir), 'utf8'));
          const alternate = $('link[rel="alternate"][type="text/markdown"]').attr('href');
          if (!alternate) continue;
          const canonical = new URL($('link[rel="canonical"]').attr('href'));
          const markdown = new URL(alternate, canonical);
          pages.set(canonical.href, {
            $,
            canonical,
            markdown,
            file: file.replace(/\.html$/, '.md'),
          });
        }

        const headers = [];
        const indexLinks = [];
        const index = [
          '# Memath',
          '',
          '> Memath is a speed math game. Numbers and operators appear one at a time. Keep a running total and enter your answer before time runs out.',
          '',
          '## Landing and help',
          '',
        ];
        for (const { $, canonical, markdown, file } of pages.values()) {
          const main = $('main');
          main.find('form').each((_, form) => {
            const section = $(form).closest('section');
            const heading = section.children('h2').first();
            if (!heading.length) return;
            const destination = new URL(canonical);
            destination.hash = section.attr('aria-labelledby');
            const link = $('<a>').attr('href', destination.href).text(heading.text());
            $(form).replaceWith($('<p>').append(link));
            link.attr('data-html-only', '');
          });
          main
            .find('script, style, template, svg, form, button, [hidden], [aria-hidden="true"]')
            .remove();
          main
            .find('[id]')
            .addBack('[id]')
            .each((_, element) => {
              const id = $(element).attr('id');
              const anchor = $('<span data-md-anchor>anchor</span>').attr('data-md-anchor', id);
              if (element === main[0]) main.prepend(anchor);
              else $(element).before(anchor);
            });
          main.find('a[href], img[src]').each((_, element) => {
            const attr = element.name === 'a' ? 'href' : 'src';
            const target = new URL($(element).attr(attr), canonical);
            const lookup = new URL(target);
            lookup.hash = '';
            lookup.search = '';
            if (attr === 'href' && !$(element).is('[data-html-only]') && pages.has(lookup.href)) {
              target.pathname = pages.get(lookup.href).markdown.pathname;
            }
            $(element).attr(attr, target.href);
          });
          const body = converter.turndown(main.html() ?? '');
          if (!/^# \S/m.test(body))
            throw new Error(`Missing Markdown content for ${canonical.href}`);
          await writeFile(new URL(file, dir), body + '\n');
          headers.push(
            `${canonical.pathname}\n  Link: <${markdown.pathname}>; rel="alternate"; type="text/markdown"`,
          );
          headers.push(
            `${markdown.pathname}\n  Link: <${canonical.href}>; rel="canonical", <${canonical.pathname}>; rel="alternate"; type="text/html"`,
          );
          const lang = $('html').attr('lang');
          if (
            file === 'index.md' ||
            file === `${lang}.md` ||
            file.split('/').at(-1) === 'help.md'
          ) {
            indexLinks.push(`- [${main.find('h1').text()} (${lang})](${markdown.href})`);
          }
        }
        await writeFile(
          new URL('llms.txt', dir),
          [...index, ...indexLinks.toSorted()].join('\n') + '\n',
        );
        await writeFile(new URL('_headers', dir), headers.join('\n\n') + '\n');
      },
    },
  };
}
