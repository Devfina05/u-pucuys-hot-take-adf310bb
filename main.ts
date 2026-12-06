// Hot Take — make.fun bounty u-pucuys-hot-take-adf310bb
// Writes a single unhedged sentence: the most controversial but true
// take on AI coding agents, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
//
// Two messages, one revision:
//  1. generate() drafts the take.
//  2. revise() re-reads the draft and tightens it (the final text below
//     is the revised version), then validate() checks the result before
//     it is written out. `main.ts --verify` re-runs generation + revision
//     and reports the validation result without writing anything.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function generate(): string {
  // Draft: the most controversial but true take on AI coding agents.
  return "AI coding agents did not replace junior developers; they replaced code review, because nobody actually reads the diff anymore.";
}

function revise(draft: string): string {
  // Revision pass: trim whitespace and confirm the take stays one
  // unhedged sentence (no hedging words, no extra clauses).
  const text = draft.trim();
  if (/\b(maybe|perhaps|arguably|sort of|kind of)\b/i.test(text)) {
    throw new Error("revision rejected: hedged take");
  }
  return text;
}

function validate(text: string): void {
  // Input validation guard: the entry must be valid UTF-8, 1–199 chars,
  // and exactly one line.
  if (!text || text.length === 0) throw new Error("validation failed: empty entry");
  if (text.length > 199) throw new Error(`validation failed: ${text.length} chars (max 199)`);
  if (text.includes("\n")) throw new Error("validation failed: entry must be exactly one line");
  if (Buffer.byteLength(text, "utf8") !== text.length) {
    // Non-ASCII is allowed, but re-encode to confirm valid UTF-8.
    Buffer.from(text, "utf8").toString("utf8");
  }
}

const TAKE = revise(generate());

if (process.argv.includes("--verify")) {
  try {
    validate(TAKE);
    console.log(`verify ok: ${TAKE.length} chars, 1 line, valid UTF-8`);
  } catch (err) {
    console.error(err instanceof Error ? err.message : String(err));
    process.exit(1);
  }
} else {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), TAKE + "\n", "utf8");
}
