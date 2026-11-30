import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';

import postcss from 'postcss';

const root = resolve(process.argv[2] ?? resolve(import.meta.dirname, '..'));
const source = resolve(root, 'src');
const files = await readdir(source, { recursive: true });
const modules = files.filter((file) => file.endsWith('.module.css'));
const moduleSet = new Set(modules);
for (const dts of files.filter((file) => file.endsWith('.module.css.d.ts'))) {
  const cssFile = dts.slice(0, -'.d.ts'.length);
  assert(moduleSet.has(cssFile), `${dts}: orphaned declaration with no matching ${cssFile}`);
}
const layerOrder = postcss.parse(await readFile(resolve(source, 'styles/layers.css'), 'utf8'));
assert.equal(layerOrder.nodes.length, 1, 'layers.css must contain only the layer order');
assert.equal(layerOrder.first.type, 'atrule');
assert.equal(layerOrder.first.name, 'layer');
assert.equal(layerOrder.first.params, 'reset, base, atoms, ui');

for (const file of modules) {
  const css = postcss.parse(await readFile(resolve(source, file), 'utf8'), { from: file });
  assert.equal(css.first?.type, 'atrule', `${file}: import the layer order first`);
  assert.equal(css.first.name, 'import', `${file}: import the layer order first`);
  assert.equal(
    css.first.params,
    "'#styles/layers.css'",
    `${file}: import #styles/layers.css first`,
  );
  const expectedLayer = file.startsWith('styles/') ? 'atoms' : 'ui';
  const checkOwner = (node) => {
    const layers = [];
    for (let parent = node.parent; parent; parent = parent.parent) {
      if (parent.type === 'atrule' && parent.name === 'layer') layers.unshift(parent.params);
    }
    assert.deepEqual(
      layers,
      [expectedLayer],
      `${file}: put styles and keyframes in ${expectedLayer}`,
    );
  };
  css.walkRules(checkOwner);
  css.walkAtRules(/^(?:keyframes|property|font-face)$/, checkOwner);
  css.walkDecls('composes', () => assert.fail(`${file}: compose classes in Astro markup`));
  if (file.startsWith('pages/')) {
    assert(
      file.split('/').at(-1).startsWith('_'),
      `${file}: prefix page styles with _ to exclude generated routes`,
    );
  }
}

for (const file of files.filter((name) => name.endsWith('.astro'))) {
  const content = await readFile(resolve(source, file), 'utf8');
  assert(
    !/<style(?:\s|>)/i.test(content),
    `${file}: move component styles to a co-located CSS Module`,
  );
}
console.log(
  `CSS contract verified: ${modules.length} modules, layer order/ownership, markup composition, no embedded styles, safe page filenames.`,
);
