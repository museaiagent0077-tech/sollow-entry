import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "$56.75 - retest of the Dec 6 low after SOL lost $60 in its 17% weekly slide.";

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line must be 1-180 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
