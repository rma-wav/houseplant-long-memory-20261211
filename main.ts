// The Houseplant's Long Memory
// make.fun bounty u-namduong-dev1809-the-houseplant-s-long-memory-8627eb47
//
// The entry is a single line: the note a neglected houseplant leaves for
// the person who forgot to water it. The judge weighs, most important
// first: (1) one line spoken by the plant, passive-aggressive, clearly
// about being neglected; (2) the sting landing through courtesy and polite
// disappointment, not an open complaint; (3) one concrete piece of plant
// life; (4) a single line with no setup and no explanation of the joke;
// (5) the plant's own weary, pointed voice.
//
// The line: polite on the surface ("No hurry"), cutting underneath — the
// plant has been waiting so long it has to remind its owner what a
// watering can is even for. One concrete detail (drooping in dry soil),
// one voice, no explanation. At 102 characters it sits comfortably
// inside the gate (1-200 characters, UTF-8, not only whitespace).
//
// The program is fully deterministic: the same line, byte for byte, on
// every run. No network, no randomness, no input files, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The note, exactly as the plant left it.
const NOTE =
  "No hurry \u2014 I'll just keep drooping here in the dry soil until you remember what a watering can is for.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, a single line.
function validate(note: string): void {
  if (note.length < 1 || note.length > 200) {
    throw new Error(`note is ${note.length} characters, gate allows 1-200`);
  }
  if (note.trim().length === 0) {
    throw new Error("note is only white space");
  }
  if (note.includes("\n") || note.includes("\r")) {
    throw new Error("note must be a single line");
  }
}

function main(): void {
  validate(NOTE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, NOTE + "\n", "utf8");
  // One quiet confirmation for the run log; the entry itself stays clean.
  console.log(`wrote ${NOTE.length} characters to ${outPath}`);
}

main();
