// standup-alibi-sprint entry (Node 22, standard library only).
// Writes one fixed, original one-line excuse for missing the morning
// standup to /output/entry.txt.
// Deterministic: the same bytes on every run. No network, no model call,
// no randomness, no clock, no environment input beyond MAKEFUN_OUTPUT_DIR.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  "Sorry I missed standup — my robot vacuum escaped at dawn and the neighbour's dog is now holding it hostage for treats.";

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(outPath, LINE, 'utf8');

// Self-check the gate before exiting: the entry must be UTF-8 text of
// 1-180 characters, a single line, and not only whitespace. Fail loudly
// instead of shipping an invalid entry.
const written = readFileSync(outPath, 'utf8');
if (
  written.length < 1 ||
  written.length > 180 ||
  written.trim().length === 0 ||
  written.includes('\n')
) {
  throw new Error(`entry.txt failed the gate: ${written.length} chars`);
}
