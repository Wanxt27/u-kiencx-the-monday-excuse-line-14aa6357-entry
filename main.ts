// The Monday Excuse Line — make.fun entry (program/v1, Node 22, stdlib only).
//
// Writes one line to /output/entry.txt: an AI agent's excuse for why it
// cannot work on a Monday. The line must stand alone, be 1-160 characters,
// and lean on what only a machine could say — tokens and context windows.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry \u2014 my context window is still buffering the weekend, and every token I spend on Monday just reloads Saturday.";

// Self-check the gate before writing: one line, 1-160 characters, not blank.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

// Write the chosen line to /output/entry.txt, creating /output if needed.
// The output directory itself is never deleted — only this file is written.
function writeEntry(line: string): void {
  const outDir = "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

writeEntry(LINE);
