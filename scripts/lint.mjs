import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const out = [];
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await files(path));
    if (entry.isFile() && /\.(js|css|html)$/.test(entry.name)) out.push(path);
  }
  return out;
}

let failed = false;
for (const file of ['index.html', ...await files('src'), ...await files('scripts')]) {
  const text = await readFile(file, 'utf8');
  if (text.includes('\t')) {
    console.error(`Tabs are not allowed: ${file}`);
    failed = true;
  }
}
if (failed) process.exit(1);
console.log('Lint passed: no tab indentation in source files.');
