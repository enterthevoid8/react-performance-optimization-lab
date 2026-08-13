import { readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const assetsDirectory = path.resolve('dist/assets');
const limits = { totalJs: 420 * 1024, singleJs: 190 * 1024, totalCss: 90 * 1024 };
const files = await readdir(assetsDirectory);
let totalJs = 0;
let totalCss = 0;
let failed = false;
for (const file of files) {
  const size = (await stat(path.join(assetsDirectory, file))).size;
  if (file.endsWith('.js')) {
    totalJs += size;
    if (size > limits.singleJs) { console.error(`Chunk ${file} is ${(size / 1024).toFixed(1)} KiB; budget is ${limits.singleJs / 1024} KiB.`); failed = true; }
  }
  if (file.endsWith('.css')) totalCss += size;
}
console.log(`Total JS: ${(totalJs / 1024).toFixed(1)} KiB (raw)`);
console.log(`Total CSS: ${(totalCss / 1024).toFixed(1)} KiB (raw)`);
if (totalJs > limits.totalJs) { console.error('Total JavaScript budget exceeded.'); failed = true; }
if (totalCss > limits.totalCss) { console.error('Total CSS budget exceeded.'); failed = true; }
if (failed) process.exit(1);
console.log('Bundle budgets passed.');
