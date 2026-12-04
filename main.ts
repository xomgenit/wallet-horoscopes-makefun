// Wallet Horoscopes for Next Week — make.fun judge-text entry.
// Writes one horoscope line (at most 20 words, 1-140 chars) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Saturn says revoke something: that unlimited approval from March will outlive the memecoin, your dust, and possibly the chain.";

// Gate guards: single line, 1-140 UTF-8 chars, at most 20 words, not only whitespace.
const words = entry.trim().split(/\s+/).filter(Boolean);
if (entry.includes("\n") || entry.includes("\r")) throw new Error("entry must be one line");
if (entry.trim().length === 0) throw new Error("entry must not be only whitespace");
if ([...entry].length < 1 || [...entry].length > 140) throw new Error("entry must be 1-140 characters");
if (words.length > 20) throw new Error("entry must be at most 20 words");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(entry);
