// Last words from a phone at 3 percent.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I'm at 3%, so I can show your boarding pass or die filming your 47th sunset — choose fast, I already know which one you'll pick.";

if (line.includes("\n") || line.length < 1 || line.length > 140) {
  throw new Error(`line is ${line.length} chars, gate is 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
