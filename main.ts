import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The call: SOL is sliding hard — Dec 6 low was $56.49, today's low
// $58.68, SOL ~$59.85 at build time, down ~17% in a week after losing $60.
// The next leg down retests the Dec 6 low rather than holding $58.
const PRICE = "$56.75";
const REASON =
  "retest of the Dec 6 low after SOL lost $60 in its 17% weekly slide.";

const LINE = `${PRICE} - ${REASON}`;

if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line must be 1-180 chars, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
