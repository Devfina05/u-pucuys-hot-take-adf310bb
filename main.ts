// Hot Take — make.fun bounty u-pucuys-hot-take-adf310bb
// Writes a single unhedged sentence: the most controversial but true
// take on AI coding agents, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAKE =
  "AI coding agents did not replace junior developers; they replaced code review, because nobody actually reads the diff anymore.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TAKE + "\n", "utf8");
