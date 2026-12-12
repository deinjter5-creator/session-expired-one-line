// One-line entry (Node 22, standard library only): writes the expired-session
// notice to entry.txt in the output directory (MAKEFUN_OUTPUT_DIR outside
// the grader, /output inside it). Deterministic: no clock, random, or network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Your session expired mid-sentence and took your unsaved work with it. " +
  "Please log in again; the blank form has no memory of you.";

// An empty MAKEFUN_OUTPUT_DIR counts as unset, not as the current directory.
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n", "utf8");
console.log(`session-expired: entry.txt written (${line.length} characters)`);
