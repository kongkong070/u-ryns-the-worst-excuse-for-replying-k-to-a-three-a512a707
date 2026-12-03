// The worst excuse for replying "k" to a three-paragraph message.
// Writes a single one-line excuse (<= 280 chars) to <output>/entry.txt.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I read all three paragraphs twice, drafted a heartfelt reply, then my phone autocorrected my entire personality down to one letter: k.";

const MAX_CHARS = 280;

function outputDir(): string {
  return process.env.OUTPUT_DIR ?? "/output";
}

function clearChildren(dir: string): void {
  // Never remove the output directory itself: the grader mounts it as a
  // bind mount and rmSync on it throws EBUSY. Clear only its children.
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`excuse must be 1-${MAX_CHARS} chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  if (text.trim() !== text) {
    throw new Error("excuse must not have leading or trailing whitespace");
  }
}

function main(): void {
  const dir = outputDir();
  clearChildren(dir);
  const text = EXCUSE.trim();
  validate(text);
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
  console.log(`wrote ${text.length} chars to ${join(dir, "entry.txt")}`);
}

main();
