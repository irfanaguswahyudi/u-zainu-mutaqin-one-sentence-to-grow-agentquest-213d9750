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
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE, "utf8");
