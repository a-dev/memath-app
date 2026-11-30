## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## CSS Modules

These rules adapt `.agents/skills/css-modules` to Astro.
They take precedence over the React reference adapter. Do not generate a
`vite-react@1` setup profile for this Astro application.

- Keep existing design tokens in `src/styles/vars/`; do not invent new scales.
- Use one co-located `*.module.css` per component, layout, or page boundary.
  Prefix page styles with `_` (for example `_help.module.css`) so generated
  declarations inside `src/pages` cannot become Astro endpoint routes.
- Write kebab-case classes and consume their camelCase keys: `.skip-link` becomes
  `styles.skipLink`. `css-modules.config.mjs` configures both Astro and generation.
- Use `class={styles.root}` for one class and `class:list` for composition. Do not
  construct class keys from strings; use exhaustive typed maps for closed variants.
- Use native attributes and ARIA for their corresponding states. Use presence-only
  `data-*` attributes for private boolean state and private `--_` custom properties
  for continuous runtime values, through Astro `define:vars` or a style object.
- Import shared styles through `#styles` or `#styles/*`. Admit shared classes only
  after project review; use classes on owned elements and explicit component props
  instead of reaching into another component's private selectors.
- Compose classes in markup. Keep document defaults in global CSS and rendered
  Markdown styles in `src/styles/prose.module.css`. Its root and LegalLayout's
  legal-content boundary may target injected Markdown elements; other component
  selectors use owned classes.
- `src/styles/layers.css` owns the order `reset, base, atoms, ui`. Import it at the
  start of every CSS Module so development and production import order cannot
  change layer precedence. Global resets use `reset`, document defaults and tokens
  use `base`, shared prose/utilities use `atoms`, and local modules use `ui`.
- Run `bun run css:check` to generate exact declarations, check Astro class access,
  lint CSS, and check the Astro layer/composition contract. Declarations and source
  maps are generated and ignored by Git.
- Run `bun run css:verify` for an isolated production-build and TypeScript fixture.
  It proves both aliases and that declarations reject missing and kebab-case keys;
  it removes its temporary files afterward. Browser states and layer precedence
  require separate runtime verification.
