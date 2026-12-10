// One Line for 2027: Bitcoin and AI
//
// This program's whole job is to write a single honest, checkable
// prediction about Bitcoin and AI agents in 2027 to entry.txt.
// The prediction is deliberately specific: it names an actor (an AI
// agent), an action (opening its own Bitcoin wallet and paying a human
// for commissioned work), and a falsifiable consequence (a regulator
// calling that a crime). By the end of 2027 the world can show the
// line right or wrong, which is exactly what a forecast should offer.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The forecast, kept as one plain sentence. It is hedged ("I expect")
// rather than guaranteed, because a prediction that cannot be wrong
// is not a prediction at all.
const FORECAST =
  "By the end of 2027, I expect an AI agent to open its own Bitcoin wallet, pay a human for a job it commissioned, and be called a criminal by at least one regulator for doing so.";

function main(): void {
  // The harness tells us where the output belongs; fall back to the
  // conventional /output directory when it does not.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });

  const target = join(outputDir, "entry.txt");
  writeFileSync(target, FORECAST, "utf8");
}

main();
