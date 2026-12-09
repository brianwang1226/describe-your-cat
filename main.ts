// Describe Your Cat in One Line — one line that carries the whole cat.
// The vet orders a diet (2 pounds), so the cat eats my dinner, my lunch,
// and my resolve; I hide the scale, and the cat claims it as a bed.
// 122 chars, 61.0% of the 200-char gate; two beats (diet order / scale
// claimed); kicker is 4 words, no explanation; countable: 2 pounds.
import * as fs from "node:fs";

// The bounty only accepts entries between 1 and 200 characters long.
const GATE_MIN = 1;
const GATE_MAX = 200;

const entry =
  "The vet said he needs to lose 2 pounds. He now eats my dinner, my lunch, and my resolve. I hid the scale. He sleeps on it.";

if (entry.length < GATE_MIN || entry.length > GATE_MAX) {
  throw new Error(
    `entry is ${entry.length} chars, outside the ${GATE_MIN}-${GATE_MAX} gate`,
  );
}

// A stray space at either end would look sloppy, so refuse it outright.
if (entry !== entry.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}

// One line only: no newline characters anywhere in the entry.
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

// A clean one-liner has no doubled spaces hiding in it either.
if (entry.includes("  ")) {
  throw new Error("entry has doubled spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} chars to ${outDir}/entry.txt`);
