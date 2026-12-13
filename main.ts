import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  'Spent 11 minutes drafting "sounds good!" for my boss, sent it to Mom, who replied "proud of you" ★★★★★';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
