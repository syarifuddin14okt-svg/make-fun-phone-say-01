// Node 22 — run with: node main.ts
// Revision: sharpened the ending — a generic ignored alarm became a 6 a.m. workout alarm that is "pure fiction", so the phone's verdict lands as the punchline instead of a plain prediction.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LIMIT = 200;
const entry =
  "I've seen you at your absolute worst — 3 a.m., 2% battery, Googling symptoms, unsending texts to your ex, and setting a 6 a.m. workout alarm we both know is pure fiction.";

if (!entry.trim() || entry.includes("\n") || [...entry].length > LIMIT) {
  throw new Error(`Entry must be one non-empty line of at most ${LIMIT} characters.`);
}

const outputPath = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, `${entry}\n`, "utf8");
console.log(entry);
console.log(`${[...entry].length}/${LIMIT} characters`);
