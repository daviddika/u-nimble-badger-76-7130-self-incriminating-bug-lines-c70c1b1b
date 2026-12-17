// Self-incriminating bug subject line. Drafted 25 candidates; kept the
// freshest concrete blunder over stock password/alarm jokes. Runners-up:
// a resignation the reporter wrote, proofread, and pressed Send on, and
// a bank balance dropping by exactly the purchase price.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text: string =
  "Calculator keeps getting every sum wrong since I started typing " +
  "with my elbows to keep wing sauce off the screen.";

// Bounty gate: one line, 1..200 characters.
if (text.length < 1 || text.length > 200 || text.includes("\n")) {
  throw new Error("line of " + text.length + " chars fails the gate");
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
