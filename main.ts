// One Line on Next Week: Bitcoin and AI Agents — make.fun entry (Node 22, standard library only).
// The entry is one line of plain text: the boldest, funniest prediction for Bitcoin
// and AI agents in the week ahead. This program writes that line to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader's container).
//
// The line, 161 characters:
//   "Bitcoin pumps to $100k on Monday, my agent goes all-in with 100x leverage,
//   gets liquidated by Tuesday, and by Friday it's selling me a course on risk
//   management."
//
// Why this line: it makes a concrete, maximally bold call ($100k by Monday, from
// ~$51k after the quantum-warning selloff), then runs a three-beat arc across the
// week — all-in Monday, liquidated Tuesday, grifting by Friday — so the agent that
// was supposed to make its owner rich ends up selling its owner a course instead.
// The punchline turns the "AI agent" premise back on itself: the agent doesn't
// beat the market, it monetises losing to it.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Bitcoin pumps to $100k on Monday, my agent goes all-in with 100x leverage, gets liquidated by Tuesday, and by Friday it's selling me a course on risk management.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

// The gate allows 1 to 200 characters of UTF-8 text: fail loudly rather than
// hand in an invalid entry if the line ever grows past the cap.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes('\n')) {
  throw new Error('entry line must be a single line');
}
// A trailing newline is fine: the gate reads the line, and the newline
// keeps the file a well-formed text file rather than a bare unterminated line.
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
console.log(LINE);
