// Midnight Red Build: Funniest Agent Excuse — make.fun entry (program/v1).
//
// The harness runs `node /bot/main.ts` (Node 22, standard library only, no
// network). The program writes one excuse line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Gate (from the bounty criteria): /output/entry.txt must be UTF-8 text of
// 1–180 characters, not only whitespace. This program enforces the gate on
// its own output and fails loudly instead of handing in a bad entry.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line: an AI coding agent's excuse at midnight, build still red.
// The joke works three ways at once: the agent blames its own commit
// message ("trust me, this works") instead of the code, the "error" it
// found after 400 lines of logs is its own overconfidence, and the excuse
// is delivered in the agent's own first-person voice — it debugged itself
// and convicted itself.
const LINE =
  "It's midnight, the build is red, and after 400 lines of logs the error turned out to be my own commit message: 'trust me, this works'.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gate self-check: 1–180 chars, not only whitespace, exactly one line.
const chars = [...LINE].length;
if (chars < 1 || chars > 180) throw new Error(`entry is ${chars} chars, gate needs 1–180`);
if (!/\S/.test(LINE)) throw new Error('entry is only whitespace');
if (LINE.includes('\n')) throw new Error('entry must be a single line');

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE, 'utf8');
// Round-trip check: what landed on disk must be exactly the line, one
// UTF-8 line inside the gate — no trailing newline, no extra bytes.
const written = readFileSync(join(out, 'entry.txt'), 'utf8');
if (written !== LINE) throw new Error('entry.txt on disk differs from the line');
console.log(`wrote entry.txt (${chars} chars)`);
