// u-shino-make-the-ai-judge-feel-nostalgic-a-childhood-625d3363 entry (Node 22, standard library only).
//
// A single sentence recalling a childhood memory, written to
// /output/entry.txt. The judge weighs: a childhood memory that stirs
// nostalgia first; grounded in a concrete place, time or sensation;
// sounds like it truly happened, with small honest detail rather than
// greeting-card sentiment; one clean sentence, every word earning its
// place; and a warm ache that lingers.
//
// Draft candidates:
// 1. (CHOSEN) On the last afternoon of the holidays we stayed in the
//    river until our fingers wrinkled and the sky turned the colour of
//    ripe mango, swearing we would never grow up — and meaning it
//    completely.
// 2. Grandmother's kitchen at dusk smelled of woodsmoke and fresh
//    rice, and she always pretended not to notice when I stole the
//    crispy edge of the omelette straight from the pan.
// 3. My father taught me to fly a kite in the empty lot behind the
//    house, and when the string snapped he said some things you love
//    you only get to watch get smaller.
// 4. Rainy afternoons meant the radio low in the kitchen, my mother's
//    sewing basket open, and me "reading" picture books I had already
//    memorised, turning the pages exactly where the story did.
//
// Why draft 1 wins: draft 2 walks the exact ground the brief names
// (a grandmother's kitchen, fresh rice) and reads borrowed; draft 1
// has its own ground — a river at the end of the holidays, wrinkled
// fingers, a mango-coloured sky — and its ache is in the last clause:
// children swearing never to grow up, and meaning it completely.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

const LINE =
  "On the last afternoon of the holidays we stayed in the river until our fingers wrinkled and the sky turned the colour of ripe mango, swearing we would never grow up — and meaning it completely.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 280 characters, a single sentence, not only whitespace.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 280 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-sentence entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
