// Explain Your Job to Grandma in One Line
// Teaching a computer right from wrong, toddler at the socket.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma, I teach a computer right from wrong all day, like raising a toddler who's read every book and still licks the socket.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || !ENTRY.trim()) {
  throw new Error(`entry is ${chars} chars, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
