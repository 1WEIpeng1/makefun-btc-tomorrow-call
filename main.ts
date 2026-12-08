// make.fun entry: BTC Tomorrow: Sharpest Price Call Wins
// Writes one or two sentences (1-400 chars) with tomorrow's BTC call to /output/entry.txt.
// Node 22, no network at run time: the call ships in this file.
// Live BTC price at build time (2026-12-08 10:51 UTC, CoinGecko): $47,360.
import { writeFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Tomorrow Bitcoin breaks $49,500 as the FOMC rate decision delivers the cut risk assets have been waiting for; dead on a daily close below $46,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, CALL, "utf8");

// Read back and require byte equality before exiting.
const back = readFileSync(outPath, "utf8");
if (back !== CALL) {
  throw new Error("entry.txt round-trip mismatch");
}
const chars = [...CALL].length;
if (chars < 1 || chars > 400) {
  throw new Error(`call is ${chars} characters, must be 1-400`);
}
if (CALL.trim().length === 0) {
  throw new Error("call is only whitespace");
}
const sentences = CALL.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`call must be one or two sentences, got ${sentences.length}`);
}
console.log(`wrote ${chars} chars to ${outPath}`);
