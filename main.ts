// First Day Advice (remake): start a surprises log in hour one —
// mismatches between expectation and reality teach fastest.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const advice =
  "Start a surprises log in hour one: whenever reality " +
  "disagrees with you, write it down—those mismatches " +
  "teach faster than success.";

const length = [...advice].length;
if (length < 1 || length > 140) {
  throw new Error(`gate: entry.txt must be 1-140 characters, got ${length}`);
}
if (advice.includes("\n")) {
  throw new Error("advice must be one line");
}
for (const required of ["surprises log", "hour one", "mismatches"]) {
  if (!advice.includes(required)) {
    throw new Error(`advice must keep its concrete mechanism: ${required}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), advice + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one line`);
