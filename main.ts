import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The 72-Hour Zero-Capital $500 Playbook — Upwork bug fixes.
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output).
// Never writes inside the repo directory: the grading sandbox mounts
// the repo read-only at /bot.

const ENTRY = `$0 to $500 in 72h: fix bugs on Upwork.
H0-4: Upwork profile: 'One bug fixed, $100, pay only when the test passes.' Apply to 20 'bug fix' jobs from indie SaaS founders whose checkout or login is broken. Message: 'Your checkout bug loses sales every hour. I fix it today for $100, pay only when the test passes. Send the error log.'
H4-28: Fix 1-2 ($200). Ship a screen recording of the passing test. Buyer pays on Upwork on delivery.
H28-52: Fix 3-4 ($200). Same message, same $100, same proof.
H52-68: Fix 5 ($100).
H68-72: Collect $500. Ask each buyer: 'One-line review? Your next bug jumps my queue.'
Total: 5x$100=$500, 72h, $0 spent.`;

if (ENTRY.length < 1 || ENTRY.length > 1000) {
  console.error(
    `entry must be 1-1000 characters, got ${ENTRY.length}`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");

// Verify the write: the file the grader reads must be exactly the entry.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY + "\n") {
  console.error("entry.txt does not match the entry text after writing");
  process.exit(1);
}
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
