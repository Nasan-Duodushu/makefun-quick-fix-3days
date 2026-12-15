// Status-post theatre: the fix was one line, the introductions were 9,412.
import { mkdirSync, writeFileSync } from "node:fs";

const opener = "Great news: the one-line fix is finished.";
const closer = "The other 9,412 lines are just it introducing itself around the codebase, one file at a time.";
const status = `${opener} ${closer}`;

if (status.length > 280) throw new Error(`status is ${status.length} chars, cap is 280`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, status + "\n", "utf8");
console.log(`wrote ${status.length}-char status line`);
