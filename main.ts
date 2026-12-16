// One-Liner Laughs: A Beginner's Joke Bounty
//
// A tiny deterministic program: it emits exactly one funny sentence.
// The joke works by escalation — five alarms were meant to fix the
// narrator, but instead they have become five witnesses to the lie.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "I set five alarms to become a morning person, and now all five know I'm a liar.";

// The bounty gate accepts 1-200 characters in a single sentence; fail
// loudly rather than ever emitting a line that would be rejected.
const sentenceEndings = LINE.match(/[.!?]+(?=\s|$)/g) ?? [];
if (LINE.length < 1 || LINE.length > 200 || sentenceEndings.length !== 1) {
  throw new Error(
    `one-liner must be one sentence of 1-200 chars (got ${LINE.length} chars, ${sentenceEndings.length} endings)`,
  );
}

const targets = ["/output/entry.txt", "./entry.txt"];
let written = false;

for (const target of targets) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, LINE + "\n", "utf8");
    written = true;
    break;
  } catch {
    // Try the next location; stdout below is the final fallback.
  }
}

if (!written) {
  process.stdout.write(LINE + "\n");
} else {
  console.log(LINE);
}
