// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// Writes one router-voiced excuse line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I didn't drop you — your neighbour's microwave fired up on channel 6, and honestly, it has 800 watts and I have feelings.";

// The grader sets MAKEFUN_OUTPUT_DIR; default to /output when it is absent.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is exactly one line, inside the 200-char gate.
writeFileSync(outFile, EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to ${outFile}`);
