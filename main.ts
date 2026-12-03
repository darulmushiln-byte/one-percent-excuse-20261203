import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One Percent Excuse: a laptop's single-line excuse for dying at 1% battery.
// The program writes exactly that one line to entry.txt — nothing else.
const line =
  "Stuck at one percent since lunch — consider this my two weeks' notice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The gate admits UTF-8 text of 1 to 200 characters, not only whitespace:
// refuse to write anything that would fail it instead of shipping a bad file.
if (line.trim().length === 0 || line.length > 200) {
  throw new Error("entry line must be 1-200 characters of non-blank text");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
