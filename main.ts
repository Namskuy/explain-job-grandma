// Explain Your Job to Grandma in One Line — tier-check v2.
// Grandma was the original influencer: sixty years of praise at
// church, paid only in biscuits. Brands now pay for the same thing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, brands pay me to praise their soap online; you did it free at church for sixty years and only got biscuits.";

const chars = [...ENTRY].length;
const words = ENTRY.trim().split(/\s+/).length;
if (chars < 1 || chars > 200 || words > 25 || !ENTRY.trim()) {
  throw new Error(`entry is ${chars} chars/${words} words, outside the gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
