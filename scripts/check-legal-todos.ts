import { Glob } from 'bun';

const found: string[] = [];
for await (const file of new Glob('src/content/legal/**/*.md').scan('.')) {
  const lines = (await Bun.file(file).text()).split('\n');
  lines.forEach((line, i) => {
    if (line.includes('[TODO')) found.push(`${file}:${i + 1}: ${line.trim()}`);
  });
}

if (found.length > 0) {
  console.error(`Legal pages still have ${found.length} [TODO] marker(s):\n${found.join('\n')}`);
  process.exit(1);
}
console.log('Legal pages: no [TODO] markers.');
