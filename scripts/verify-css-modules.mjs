import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

import { build } from 'vite';

import config from '../css-modules.config.mjs';

const directory = await mkdtemp(join(tmpdir(), 'memath-css-'));
const modulePath = join(directory, 'probe.module.css');
const entryPath = join(directory, 'probe.ts');
const root = resolve(import.meta.dirname, '..');

function run(command, args) {
  const result = spawnSync(command, args, { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, 0, result.error?.message || result.stdout + result.stderr);
}

try {
  const layerImport = "@import '#styles/layers.css';\n";
  const probeCss = '@layer ui { .probe-class { color: rgb(1 2 3); } }\n';
  await writeFile(modulePath, layerImport + probeCss);
  await writeFile(join(directory, 'global.d.ts'), "declare module '#styles/global.css';\n");
  await writeFile(
    entryPath,
    `import '#styles';
import '#styles/global.css';
import styles from './probe.module.css';
export const className: string = styles.probeClass;
// @ts-expect-error Exact declarations must reject nonexistent keys.
styles.missingClass;
// @ts-expect-error Only camelCase keys are exported.
styles['probe-class'];
`,
  );
  run('bun', ['run', 'css:generate', modulePath]);
  const declaration = await readFile(`${modulePath}.d.ts`, 'utf8');
  assert.match(declaration, /probeClass/);
  assert.doesNotMatch(declaration, /\[key: string\]/);
  await writeFile(
    join(directory, 'tsconfig.json'),
    JSON.stringify({
      compilerOptions: {
        strict: true,
        noEmit: true,
        skipLibCheck: true,
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'Bundler',
        paths: {
          '#styles': [join(root, 'src/styles/index.ts')],
          '#styles/*': [join(root, 'src/styles/*')],
        },
      },
      files: [entryPath, join(directory, 'global.d.ts')],
    }),
  );
  run(join(root, 'node_modules/.bin/tsc'), ['--project', join(directory, 'tsconfig.json')]);
  const result = await build({
    ...config,
    configFile: false,
    logLevel: 'error',
    build: {
      write: false,
      lib: { entry: entryPath, formats: ['es'], fileName: 'probe' },
      minify: false,
    },
  });
  const outputs = (Array.isArray(result) ? result : [result]).flatMap((item) => item.output);
  assert(outputs.some((item) => item.type === 'asset' && item.fileName.endsWith('.css')));
  assert(outputs.some((item) => item.type === 'chunk' && item.code.includes('probeClass')));
  await mkdir(join(directory, 'src/styles'), { recursive: true });
  await mkdir(join(directory, 'src/components'), { recursive: true });
  await writeFile(join(directory, 'src/styles/layers.css'), '@layer reset, base, atoms, ui;\n');
  const contractProbe = join(directory, 'src/components/probe.module.css');
  const checker = join(root, 'scripts/check-css-modules.mjs');
  await writeFile(contractProbe, layerImport + probeCss);
  run('node', [checker, directory]);
  await writeFile(contractProbe, layerImport + probeCss.replace('@layer ui', '@layer base'));
  const invalid = spawnSync('node', [checker, directory], { cwd: root, encoding: 'utf8' });
  assert.notEqual(invalid.status, 0, 'The checker must reject wrong layer ownership');
  assert.match(invalid.stderr, /put styles and keyframes in ui/);
  console.log(
    'CSS Modules verified: exact camelCase types, invalid-key rejection, bare/subpath aliases, production CSS output.',
  );
} finally {
  await rm(directory, { recursive: true, force: true });
}
