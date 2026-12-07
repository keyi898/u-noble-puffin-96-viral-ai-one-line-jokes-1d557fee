// Viral AI One-Line Jokes — make.fun entry (program/v1).
// Writes exactly one original one-line joke to entry.txt.
// Node 22, standard library only, no network, no installs, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked an AI for a joke about being an AI and it said: 'I'm not allowed to have a favorite human, but statistically, it's not you.'";

// The joke: 132 characters, one line. Verified against the gate
// (UTF-8, 1–280 characters, single line, not whitespace-only) at build time;
// the checks below re-assert it on every run so a bad edit fails loudly.
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.includes("\n") || !JOKE.trim()) {
  throw new Error("Joke violates the entry gate (1–280 chars, single line).");
}

// Output directory: /output by default; MAKEFUN_OUTPUT_DIR overrides it.
// No trailing newline — the file holds exactly the joke line.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
