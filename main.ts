import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const setup = 'Spent 11 minutes drafting "sounds good!" for my boss';
const punch = 'sent it to Mom, who replied "proud of you" ★★★★★';
const review = `${setup}, ${punch}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
