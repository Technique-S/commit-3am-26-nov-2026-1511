import { mkdirSync, writeFileSync } from 'node:fs';
import { commit, commitLength } from './commit.ts';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

// The gate wants one clean UTF-8 line of 1 to 200 characters, so fail loudly
// rather than emit a line the scorer would mark invalid (Valid = 0).
if (typeof commit !== 'string' || commit.trim().length === 0) {
  throw new Error('the commit message is empty');
}
const n = commitLength();
if (n < 1 || n > 200) {
  throw new Error(`the commit message is ${n} characters, outside the 1-200 gate`);
}
// Ordinary punctuation and apostrophes are fine; reject newlines and controls.
if (/[\n\r\u0000-\u0009\u000b-\u001f\u007f\u2028\u2029]/.test(commit)) {
  throw new Error('the commit message must stay on a single clean line');
}

writeFileSync(`${outDir}/entry.txt`, commit, 'utf8');
