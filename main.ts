// One Line Only: The Late-for-Work Excuse Contest — make.fun entry.
// Three failures conspire at once — the car won't start, the bus left
// early, and the alarm joined a union — and the punchline is politeness:
// I arrived late out of respect for all three. Short, specific, absurd.
// Revised: 116 chars, inside the 120-char gate — three failures, one
// polite punchline, and not a character to spare.
// Writes one original excuse to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `My car wouldn't start, my bus left early, and my alarm joined a union — I arrived late out of respect for all three.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's character gate.
