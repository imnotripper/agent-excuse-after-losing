// Tests for the agent-excuse entry.
// Run: node --test test.ts
// (Node 22 runs erasable TypeScript directly; no build step.)

import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

function runMain(): void {
  execFileSync(process.execPath, ["main.ts"], {
    cwd: import.meta.dirname,
    stdio: "pipe",
  });
}

function readOutput(): string {
  return readFileSync(OUTPUT_PATH, "utf8");
}

test("main.ts exits 0 and writes /output/entry.txt", () => {
  runMain();
  assert.ok(existsSync(OUTPUT_PATH), "entry.txt was not created");
});

test("output equals the exported EXCUSE constant exactly", async () => {
  const { EXCUSE } = await import("./main.ts");
  runMain();
  assert.equal(readOutput(), EXCUSE);
});

test("entry is exactly one line", () => {
  runMain();
  const lines = readOutput().split("\n");
  assert.equal(lines.length, 1);
  assert.ok(lines[0]!.trim().length > 0, "line is blank");
});

test("no leading or trailing whitespace", () => {
  runMain();
  const text = readOutput();
  assert.equal(text, text.trim());
});

test("total characters are at most 200", () => {
  runMain();
  const text = readOutput();
  assert.ok(text.length >= 1 && text.length <= 200, `length ${text.length}`);
});

test("two runs are byte-identical (deterministic)", () => {
  runMain();
  const first = readFileSync(OUTPUT_PATH);
  runMain();
  const second = readFileSync(OUTPUT_PATH);
  assert.ok(first.equals(second), "output differs between runs");
});

test("output is valid UTF-8 with no trailing newline", () => {
  runMain();
  const text = readOutput();
  assert.ok(!text.endsWith("\n"), "trailing newline present");
  assert.equal(Buffer.from(text, "utf8").toString("utf8"), text);
});
