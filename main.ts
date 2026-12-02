import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One-line excuse for being late to work. Chosen from four candidates
// scored against the judge brief (deadpan, unexpected premise, tight):
// duvet hostage beats funeral procession (longer), swan (repeated word)
// and drone (weaker laugh) on the tie-break — shortest among the tied best.
const EXCUSE =
  "Sorry I'm late — I was held hostage by my own duvet. It had me pinned until 9:15.";

// Gate: /output/entry.txt must be UTF-8 text of 1-159 characters,
// not only white space, and a single line.
const chars = [...EXCUSE];
if (chars.length < 1 || chars.length > 159) {
  throw new Error(`excuse is ${chars.length} chars, gate requires 1-159`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse is whitespace-only");
}
if (EXCUSE.includes("\n") || EXCUSE.includes("\r")) {
  throw new Error("excuse must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");

// Verify read-back: the file on disk must be byte-identical to the text
// we wrote, so a silent write failure can never pass as a valid entry.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== EXCUSE) {
  throw new Error("read-back mismatch on /output/entry.txt");
}

console.log(`wrote ${chars.length} chars to /output/entry.txt`);
