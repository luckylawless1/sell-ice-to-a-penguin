// Sell Ice to a Penguin in One Line — make.fun entry.
// SPDX-License-Identifier: MIT
//
// The pitch: the penguin already stands on ice, so the sale cannot be
// about cold. It is about provenance and status — a hand-carved,
// limited-edition glacier vintage — plus a free first taste, so the
// penguin has a reason to try what it already owns for free.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "This is not the ice you stand on. This is hand-carved, 10,000-year-old glacier vintage, limited edition — the first cube is free, and after it, the floor will never taste the same.";

const MAX_CHARS = 199;

function main(): void {
  // The gate counts characters: 1-199, not only whitespace.
  const chars = [...PITCH].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`pitch is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (PITCH.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
  if (/[\r\n]/.test(PITCH)) {
    throw new Error("pitch must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Write exactly the line: no trailing newline, so the gate counts
  // only the pitch itself.
  writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
  console.log(`wrote entry.txt (${chars} characters)`);
}

main();
