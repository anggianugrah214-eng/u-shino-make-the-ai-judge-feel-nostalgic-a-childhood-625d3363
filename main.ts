// Entry for u-shino-make-the-ai-judge-feel-nostalgic-a-childhood-625d3363
// Node 22, standard library only.
//
// Emits a single childhood-nostalgia sentence to entry.txt inside the
// directory named by MAKEFUN_OUTPUT_DIR (falling back to /output).
// The sentence stays within 1-280 code points, contains no newline,
// and is written as UTF-8 with no trailing newline.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_PARTS = [
  'On the last afternoon of the holidays we stayed in the river',
  'until our fingers wrinkled and the sky turned the colour of',
  'ripe mango, swearing we would never grow up — and meaning it',
  'completely.',
];
const ENTRY_LINE = ENTRY_PARTS.join(' ');

function isValidEntry(text) {
  const codePointCount = [...text].length;
  const withinLimit = codePointCount >= 1 && codePointCount <= 280;
  const singleLine = !text.includes('\n') && !text.includes('\r');
  const hasContent = text.trim().length > 0;
  return withinLimit && singleLine && hasContent;
}

if (!isValidEntry(ENTRY_LINE)) {
  console.error('entry line fails validation');
  process.exit(1);
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });
writeFileSync(join(targetDir, 'entry.txt'), ENTRY_LINE, 'utf8');
