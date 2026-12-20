import { mkdirSync, writeFileSync } from "node:fs";

// Funniest One-Line Alarm Clock Review: five stars, fear included.
// Writes the entry (one line, at most 140 characters) to
// /output/entry.txt, or $MAKEFUN_OUTPUT_DIR/entry.txt when set.
const review: string =
  "Five stars: it has woken me, my neighbours, and at least one ancestor — I now fear 6 a.m. more than death, which was the point.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + "/entry.txt", review + "\n", "utf8");
console.log(review);
