// One Sentence to Grow AgentQuest — entry program (program/v1, whole-run mode).
//
// Writes a single growth-pitch sentence to <output dir>/entry.txt.
// Output dir: $MAKEFUN_OUTPUT_DIR, falling back to /output.
// The grader runs with cwd=/ and closed stdin, and stdout is not read,
// so this program communicates only through the file it writes.
// Node 22 stdlib only; no network, no dependencies, no repo-path resolution.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Show seven empty badge slots on each profile, mint one per daily check-in, and reveal a new set once all seven fill so users return to fill the gaps.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Contract guard: the entry must be exactly one sentence (a single
// sentence-terminating period at the end) and 1-240 characters long.
const endsWithSinglePeriod =
  SENTENCE.endsWith(".") && !SENTENCE.slice(0, -1).includes(".");
if (!endsWithSinglePeriod || SENTENCE.length < 1 || SENTENCE.length > 240) {
  console.error("entry sentence violates the one-sentence contract");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE, "utf8");
