import { resolve } from 'node:path';

import { $ } from 'bun';
import Color from 'colorjs.io';

const app = resolve(process.argv[2] ?? '../memath');
const { colors, spacing, radius, themes } = await import(`${app}/src/theme/tokens.ts`);
const commit = (await $`git -C ${app} rev-parse --short HEAD`.text()).trim();

const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const family = (f: string) => (f.startsWith('Fredoka') ? 'var(--font-digits)' : 'var(--font-text)');
const weight = (f: string) => Number(f.match(/_(\d+)/)?.[1] ?? 400);
const block = (vars: [string, string][], indent = '  ') =>
  vars.map(([k, v]) => `${indent}${k}: ${v};`).join('\n');

const { palette } = await import(`${app}/src/theme/palette.ts`);
const paletteNames = new Map<string, string>();
const paletteGroups: { title: string; entries: [string, string][] }[] = [];
const groupTitles: Record<string, string> = {
  brand: 'Brand anchors',
  gray: 'Neutrals — backgrounds, text and borders',
  blue: 'Blue — primary actions and accents',
  red: 'Red — emphasis, errors and danger',
  green: 'Green — success and rewards',
};
const bases: [string, string][] = [];
for (const [group, value] of Object.entries(palette)) {
  if (typeof value !== 'string' && (typeof value !== 'object' || value === null)) {
    throw new Error(`Invalid palette group: ${group}`);
  }
  const entries: [string, string][] = [];
  for (const [name, original] of typeof value === 'string'
    ? [[group, value]]
    : Object.entries(value)) {
    if (typeof original !== 'string') throw new Error(`Invalid palette color: ${group}.${name}`);
    const color = new Color(original);
    const hex = color.toString({ format: 'hex', alpha: false, collapse: false }).toLowerCase();
    const token = `--palette-${typeof value === 'string' ? name : `${group}-${name}`}`;
    if (!paletteNames.has(hex)) paletteNames.set(hex, token);
    entries.push([token, original]);
  }
  if (typeof value === 'string') bases.push(...entries);
  else paletteGroups.push({ title: groupTitles[group] ?? group, entries });
}
paletteGroups.unshift({ title: 'Base colors and overlay', entries: bases });
const alphaPalette = new Map<string, string>();
const colorValue = (original: string) => {
  const color = new Color(original);
  const hex = color.toString({ format: 'hex', alpha: false, collapse: false }).toLowerCase();
  const name = paletteNames.get(hex);
  if (!name) throw new Error(`Missing palette entry for ${original}`);
  const token =
    color.alpha === 1 || original === palette.scrim
      ? name
      : `${name}-alpha-${Math.round(color.alpha * 255)}`;
  if (token !== name) alphaPalette.set(token, original);
  return token;
};
const semanticGroups = [
  ['Canvas and surfaces', ['background', 'backgroundClear', 'surface', 'border']],
  ['Text hierarchy', ['text', 'textSecondary', 'textTertiary']],
  ['Form fields', ['fieldBorder', 'fieldFill']],
  ['Primary actions and accents', ['accent', 'accentFill', 'accentText']],
  ['Secondary emphasis', ['emphasis', 'emphasisFill']],
  ['Success feedback', ['success', 'successFill', 'successText', 'successBorder']],
  ['Error feedback', ['error', 'errorFill']],
  ['Danger and destructive controls', ['dangerFill', 'dangerText', 'dangerBorder', 'eraseFill']],
  ['Disabled controls', ['disabled']],
  ['Cards', ['cardIcon', 'cardBorder']],
  ['Game lives, rewards and answers', ['life', 'star', 'resultAnswer']],
  ['Readiness indicator', ['readyEmpty', 'readyFill']],
  ['Logo animation', ['logoSlashFirst', 'logoSlashSecond', 'logoSlashThird']],
  ['Overlay', ['scrim']],
] satisfies [string, string[]][];
const usedPalette = new Set<string>();
const colorBlock = (indent = '  ') => {
  const remainingLight = new Map<string, string>(Object.entries(colors.light));
  const remainingDark = new Map<string, string>(Object.entries(colors.dark));
  const sections = semanticGroups.map(([title, names]) => {
    const declarations = names.map((name) => {
      const lightOriginal = remainingLight.get(name);
      const darkOriginal = remainingDark.get(name);
      if (lightOriginal === undefined) throw new Error(`Missing light color: ${name}`);
      if (darkOriginal === undefined) throw new Error(`Missing dark color: ${name}`);
      remainingLight.delete(name);
      remainingDark.delete(name);
      const lightToken = colorValue(lightOriginal);
      const darkToken = colorValue(darkOriginal);
      usedPalette.add(lightToken);
      usedPalette.add(darkToken);
      const value =
        lightToken === darkToken
          ? `var(${lightToken}); /* ${lightOriginal} */`
          : `light-dark(var(${lightToken}), var(${darkToken})); /* ${lightOriginal} / ${darkOriginal} */`;
      return `${indent}--color-${kebab(name)}: ${value}`;
    });
    return `${indent}/* ${title} */\n${declarations.join('\n')}`;
  });
  if (remainingLight.size)
    throw new Error(`Unclassified light colors: ${[...remainingLight.keys()].join(', ')}`);
  if (remainingDark.size)
    throw new Error(`Unclassified dark colors: ${[...remainingDark.keys()].join(', ')}`);
  return sections.join('\n\n');
};
const colorsCss = colorBlock();
const paletteBlock = () =>
  [
    ...paletteGroups,
    { title: 'Transparent variants used by semantic roles', entries: [...alphaPalette] },
  ]
    .map(({ title, entries }) => ({
      title,
      entries: entries.filter(([name]) => usedPalette.has(name)),
    }))
    .filter(({ entries }) => entries.length > 0)
    .map(
      ({ title, entries }) =>
        `  /* ${title} */\n${entries
          .map(
            ([name, original]) =>
              `  ${name}: ${new Color(original).to('oklch').toString({ precision: 12 })}; /* ${original} */`,
          )
          .join('\n')}`,
    )
    .join('\n\n');

const typeVars = Object.entries<unknown>(themes.light.typography).flatMap(
  ([name, style]): [string, string][] => {
    if (
      typeof style !== 'object' ||
      style === null ||
      !('fontSize' in style) ||
      typeof style.fontSize !== 'number' ||
      !('lineHeight' in style) ||
      typeof style.lineHeight !== 'number' ||
      !('fontFamily' in style) ||
      typeof style.fontFamily !== 'string'
    ) {
      throw new Error(`Invalid typography token: ${name}`);
    }

    const token = `--type-${kebab(name)}`;
    return [
      [`${token}-size`, `${style.fontSize / 16}rem`],
      [`${token}-line`, (style.lineHeight / style.fontSize).toFixed(3)],
      [`${token}-family`, family(style.fontFamily)],
      [`${token}-weight`, String(weight(style.fontFamily))],
    ];
  },
);

const pixelVars = (group: string, prefix: string, values: unknown): [string, string][] => {
  if (typeof values !== 'object' || values === null) {
    throw new Error(`Invalid ${group} tokens`);
  }
  return Object.entries(values).map(([name, value]: [string, unknown]) => {
    if (typeof value !== 'number') throw new Error(`Invalid ${group} token: ${name}`);
    return [`--${prefix}-${name}`, `${value}px`];
  });
};

const radiusVars = (values: unknown): [string, string][] => {
  if (typeof values !== 'object' || values === null) {
    throw new Error('Invalid radius tokens');
  }
  return Object.entries(values).map(([name, value]: [string, unknown]) => {
    if (typeof value !== 'number') throw new Error(`Invalid radius token: ${name}`);
    return [
      `--radius-${name}`,
      name === 'pill' ? `${value}px` : `calc(${value}px * var(--site-radius-scale, 1))`,
    ];
  });
};

const header = `/* Generated by scripts/sync-tokens.ts from memath@${commit} (src/theme/palette.ts and src/theme/tokens.ts).
 * Do not edit: re-run the script. Site-only tokens live in global.css (--site-*). */`;
const root = (vars: [string, string][]) => `:root {\n${block(vars)}\n}\n`;
const files = {
  'colors.css': `@import './palette.css';

:root {
${colorsCss}
}
`,
  'spacing.css': root(pixelVars('spacing', 'space', spacing)),
  'shape.css': root(radiusVars(radius)),
  'size.css': root([
    ['--max-content-width', `${themes.light.maxContentWidth}px`],
    ['--touch-min', '44px'],
  ]),
  'fonts.css': root(typeVars),
  'palette.css': `:root {\n${paletteBlock()}\n}\n`,
};
for (const [name, css] of Object.entries(files)) {
  await Bun.write(`src/styles/vars/${name}`, `${header}\n\n${css}`);
}
console.log(`vars/*.css written from memath@${commit}`);
