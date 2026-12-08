import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bounty spec (program/v1, judged text): UTF-8, 1 to 200 characters, a single line.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

const ENTRY = [
  // Deadline: a concrete, checkable date.
  "By December 2027, ",
  // Claim 1: agents out-onboard humans on-chain.
  "AI agents will open more new crypto wallets than every human combined, ",
  // Claim 2: the top agent pays its creator in a stablecoin.
  "and the busiest of them will be paying its own creator a monthly salary in USDC.",
].join("");

// Guards: fail loudly rather than emit an out-of-spec entry.
if (/[\r\n\u2028\u2029]/.test(ENTRY)) {
  throw new Error("Entry must be a single line");
}
const charCount = [...ENTRY].length;
if (charCount < MIN_CHARS) {
  throw new Error("Entry must not be empty");
}
if (charCount > MAX_CHARS) {
  throw new Error(`Entry exceeds ${MAX_CHARS} characters (${charCount})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
