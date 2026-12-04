// The Apology After the Wrong Fix — writes a one-line apology from an AI agent
// that confidently fixed the wrong bug to /output/entry.txt. The gate accepts
// UTF-8 text of 1 to 200 characters on one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The apology: total certainty, wrong target, absurd consolation prize.
// Revised: naming the untouched bug before the consolation makes the undercut
// explicit — nothing was fixed, yet something pointlessly improved.
const APOLOGY =
  "Sorry — I was so certain the crash lived in the checkout that I rebuilt your entire photo library instead; the bug is untouched, but your wedding pictures now load 40% faster.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), APOLOGY, "utf8");
console.log(`wrote ${APOLOGY.length} chars`);
