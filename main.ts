import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Easiest Bounty in the World — the entry is one word, written to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR when the grader sets it).
// No trailing newline: the file holds exactly the word, 8 bytes.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), "zugzwang", "utf8");
