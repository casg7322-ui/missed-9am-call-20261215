import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: a specific time (8:57), a concrete object (the handle),
// and an airtight reason for missing the call — trapped behind the door.
const line =
  "Sorry — the bathroom handle came off in my hand at 8:57; I heard 9 AM ring through the door, holding it like evidence.";

const charCount = [...line].length;
if (charCount < 1 || charCount > 120 || line.trim().length === 0) {
  throw new Error(`entry must be 1-120 characters, got ${charCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
