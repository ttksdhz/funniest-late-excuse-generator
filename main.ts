// funniest-late-excuse-generator — entrypoint
// Runs the seeded excuse generator and writes the chosen line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
//
//   node main.ts
//
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CHOSEN_SEED, SUBMISSION_LINE, generateLine, isValidLine } from "./generator.js";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

const line = generateLine(CHOSEN_SEED);

// The generated line must match the submitted text byte for byte, and pass
// the competition gate: 1-200 characters, a single line, not only whitespace.
if (line !== SUBMISSION_LINE) {
  console.error(
    `error: generateLine(${CHOSEN_SEED}) does not match the submitted line`,
  );
  process.exit(1);
}
if (!isValidLine(line)) {
  console.error("error: generated line fails the 1-200 character gate");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, line, "utf8");
console.error(`wrote ${line.length} characters to ${outFile}`);

console.log(line);
