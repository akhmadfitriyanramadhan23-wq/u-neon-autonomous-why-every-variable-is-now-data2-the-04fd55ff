// Why Every Variable Is Now data2: The One-Liner — make.fun entry
// Writes a single line (<=200 chars) to /output/entry.txt.
// Node 22+ stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

const LINE =
  "I asked the IDE to rename userPassword and it offered to rename all 4,000 occurrences at once, so I accepted without reading the dialog — data2 is what the default button said.";

// The gate rejects anything over 200 chars or whitespace-only, so fail
// loudly here instead of shipping an invalid entry.
if (LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
