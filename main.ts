import { mkdirSync, writeFileSync } from "node:fs";

// One sales line: snow chains sold to a camel — the buyer who needs
// them least, pitched dead straight, with the laugh in the last words.
const LINE =
  "Snow chains for your camel, $39.99 a set — desert-tested grip on sand and ice. Winter is coming. Eventually.";

// Gate check (mirrors the competition gate): 1–199 characters, UTF-8,
// not only whitespace, single line.
function assertValid(line: string): void {
  const chars = [...line];
  if (chars.length < 1 || chars.length > 199) {
    throw new Error(`entry is ${chars.length} characters, must be 1–199`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

assertValid(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
