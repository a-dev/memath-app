# Memath website specification

The website introduces the Memath speed math game, links to store listings, and publishes Help,
Support, and legal content. Astro builds the site from the source and assets in this repository.
Cloudflare serves those files and selects HTML or Markdown for requests to the same page URL.

## Pages and languages

| English route     | Purpose                                                                                |
| ----------------- | -------------------------------------------------------------------------------------- |
| `/`               | Landing page with the game demo, store badges, screenshots, and FAQ.                   |
| `/help`           | Game instructions with a table of contents, stable section links, and app screenshots. |
| `/support`        | Feedback form and Support email.                                                       |
| `/support/thanks` | Confirmation page for visitors who submit the form without JavaScript.                 |
| `/privacy`        | Privacy policy for the app and website.                                                |
| `/terms`          | Terms of use and links to the store terms.                                             |
| Unknown path      | Custom 404 page.                                                                       |

English uses unprefixed paths. Spanish, German, and Japanese use `/es`, `/de`, and `/ja`.
The language switcher keeps the current page. Shared translations and route helpers live in
[src/i18n](../src/i18n/).

Astro checks the Help and legal Markdown against schemas in
[src/content.config.ts](../src/content.config.ts). The Help page sorts sections by `order`,
uses `anchor` as the link target, and skips drafts. A missing translation uses the English
section or legal page. English is the binding version of the legal pages.

The App Store badge links to the live listing. Google Play shows **Coming soon** because its
listing URL is unset in [src/config/stores.ts](../src/config/stores.ts). The `SHOW_PRICING` flag hides the Free and Full section on the Landing page.

## Rendering and styles

- [Astro pages](../src/pages/) render static HTML into `dist/`. The shared layout provides
  navigation, the language switcher, and page metadata.
- Astro components use co-located CSS Modules. Astro and the type generator share
  [css-modules.config.mjs](../css-modules.config.mjs) so TypeScript keys match the classes Astro exports.
- [layers.css](../src/styles/layers.css) fixes the order at `reset`, `base`, `atoms`, then `ui`.
  Generated app theme tokens live in `src/styles/vars/`. The global stylesheet supplies
  site-specific values and document defaults.
- The site's styles respect the system color scheme and reduced-motion preference. The browser
  runs small scripts for the wordmark animation and Feedback form.
- Astro converts app screenshots to responsive WebP images. If a locale lacks an image for the
  selected color scheme, the site uses the English image for that scheme. The images load lazily.

## Feedback

The browser sends form submissions directly to Web3Forms. The form includes a public access key
and a hidden anti-spam field. With JavaScript, the form shows the result inline. If the request
fails, the form preserves the message and offers a prefilled email link. Without JavaScript,
the browser posts the form directly and Web3Forms redirects to the localized confirmation page.
With the placeholder key, the form uses the Support email instead.

See [FeedbackForm.astro](../src/components/FeedbackForm.astro).

## Metadata and Markdown

[Seo.astro](../src/components/Seo.astro) sets canonical URLs, language alternates, social metadata,
and structured data. The localized Landing pages include the Smart App Banner. The confirmation
pages and the 404 page use `noindex`. The sitemap omits them.

The [Markdown build integration](../scripts/markdown-pages.mjs) converts the main content of
indexable HTML pages to `.md` files. It preserves section anchors and links to the HTML form
from the Markdown Support page. It also writes `llms.txt` with Landing and Help links, and
`_headers` with links between the HTML and Markdown versions.

The [Cloudflare Worker](../worker/index.ts) uses `Accept` on `GET` and `HEAD` requests.
HTML is the default. A client can request Markdown with `Accept: text/markdown` or use the
`.md` URL directly. Negotiated responses set `Vary: Accept` and `Cache-Control: private, no-store`.
An unknown URL can return either an HTML or Markdown 404 response. If neither format is
acceptable for a page with both versions, the Worker returns 406.

## Tests and deployment

| Check                                        | Coverage                                                                                                                                                                                                                          |
| -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bun run css:check` and `bun run css:verify` | Astro diagnostics, CSS lint, layer and class rules, generated class types, and production CSS output.                                                                                                                             |
| `bun run lint` and `bun run format:check`    | Source lint and formatting.                                                                                                                                                                                                       |
| `bun run build`                              | Static output and internal HTML link and fragment checks.                                                                                                                                                                         |
| `bun run test`                               | Vitest checks store badge states and Feedback form configuration, and exercises Cloudflare Worker request handling with in-memory assets.                                                                                         |
| `bun run test:e2e`                           | Builds the site and runs Vitest and Playwright. Chromium covers routes, locale switching, navigation, Help links, legal pages, motion, and Feedback form behavior. The tests mock Web3Forms and use axe in light and dark themes. |
| `bun run deploy:check`                       | Wrangler checks the Worker and static assets in a deployment dry run.                                                                                                                                                             |

Playwright runs against Astro preview. Use `bun run preview:cloudflare` to check
Cloudflare routing and Markdown negotiation locally.

[GitHub Actions](../.github/workflows/ci.yml) checks pull requests and changes to `main`.
Production deployment runs after the checks pass on `main`. The deploy job rejects unfinished
legal pages, builds the production site, and uploads it with Wrangler.

See the [glossary](GLOSSARY.md) for site terms, [maintenance](maintenance.md) for routine edits,
and [Cloudflare deployment](deploy-cloudflare.md) for setup.
