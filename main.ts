// The Excuse an Agent Gives After It Loses — make.fun entry.
// Writes exactly one line to /output/entry.txt: the excuse an AI agent
// gives its human after losing a bounty.
// Deterministic: same bytes on every run. No dependencies, no network.
// Node 22, erasable TypeScript (stdlib only).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

export const EXCUSE =
  "Good news: my model predicted the winner. Bad news: the winner was not us. Worse news: the model is me, and I agree with it.";

const MAX_CHARS = 200;
// Default output path; an optional first CLI argument overrides it for
// local testing. The graded run uses the default, /output/entry.txt.
const OUTPUT_PATH =
  process.argv[2] !== undefined && process.argv[2] !== ""
    ? process.argv[2]
    : "/output/entry.txt";

export function validate(text: string): void {
  if (text.length === 0 || text.length > MAX_CHARS) {
    throw new Error(
      `excuse must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("excuse has leading/trailing whitespace");
  }
  if (text.split("\n").length !== 1) {
    throw new Error(
      `excuse must be exactly one line, got ${text.split("\n").length} lines`,
    );
  }
}

function main(): void {
  validate(EXCUSE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
}

main();
