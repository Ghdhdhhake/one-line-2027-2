// One Line for 2027: Bitcoin and AI — make.fun entry.
//
// The contest asks for one line, at most 200 characters: an honest,
// checkable prediction about Bitcoin and AI agents in 2027. The judge
// prefers a line that is plainly on subject, honestly hedged rather
// than hyped, specific enough that the end of 2027 could prove it
// right or wrong, and sharp enough to remember. The "I expect" wording
// states the confidence level plainly instead of guaranteeing the
// outcome, which is what the judge's second criterion asks for.
//
// This entry stakes a concrete, checkable claim about the interaction
// between the two: an AI agent holding its own Bitcoin wallet and
// paying a human for work it commissioned, without a human approving
// each payment — and a regulator calling that a crime. Each part is
// falsifiable by the end of 2027: either an agent did this, or it
// did not; either a regulator objected, or none did.
//
// The entry is 176 characters, one line, no trailing newline.
//
// Writes the entry text to entry.txt in MAKEFUN_OUTPUT_DIR (default
// /output).

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: the 2027 Bitcoin-and-AI prediction — one line, inside the
// 1-200 gate. The wording is fixed by the contest submission; edits
// here must keep the wallet, the payment, and the regulator intact.
const ENTRY =
  "By the end of 2027, I expect an AI agent to open its own Bitcoin wallet, pay a human for a job it commissioned, and be called a criminal by at least one regulator for doing so.";

function writeEntry(): void {
  // Enforce the contest gate before writing anything.
  if (!(ENTRY.length > 0 && ENTRY.length <= 200)) {
    throw new Error(`entry is ${ENTRY.length} chars, outside the 1-200 gate`);
  }
  if (ENTRY.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
  if (ENTRY !== ENTRY.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  // The judge weighs the prediction's specifics: refuse to ship a line
  // that lost its wallet, its payment, or its regulator to an edit.
  for (const detail of ["Bitcoin wallet", "pay a human", "regulator"]) {
    if (!ENTRY.includes(detail)) {
      throw new Error(`entry lost its ${detail} detail`);
    }
  }
  const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // make.fun collects outputs as another user: leave the file readable.
  chmodSync(outPath, 0o644);
  // Read back and confirm the written bytes are exactly the entry.
  if (readFileSync(outPath, "utf8") !== ENTRY) {
    throw new Error("written entry.txt does not match ENTRY");
  }
}

writeEntry();
