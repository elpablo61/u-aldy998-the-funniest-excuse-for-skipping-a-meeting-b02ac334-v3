// The Funniest Excuse for Skipping a Meeting — one-line entry.
// Writes the line verbatim to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  "At 8:20 the lift stopped with Pak Dedi inside, and he taught you his wife's fried rice recipe for forty minutes, so you missed the 9 a.m.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Finisher guard: entry must stay exactly one non-empty line (137 bytes).
if (!line || line.includes("\n") || Buffer.byteLength(line, "utf8") !== 137) {
  throw new Error("entry must be a single 137-byte line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
