// sol-low-call — a one-line Solana lowest-price prediction.
//
// The program takes no input, fetches nothing and reads no market data.
// It writes a single judgement call — one specific lowest SOL price in USD
// for the next 24 hours, plus a short reason — to /output/entry.txt.
// The number and the reasoning below are the model's own call, formed from
// the brief's context (SOL sliding through the high-$50s / low-$60s area
// after a sharp sell-off), not from any live price feed.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The call: one exact cent-level price, one concrete level, one reason.
const call = {
  priceUsd: 54.62,
  brokenLevelUsd: 58,
  reason:
    "the slide cracks $58 support and flushes weak hands before dip buyers step in at the next shelf",
};

function formatCall(c: typeof call): string {
  const price = `$${c.priceUsd.toFixed(2)}`;
  return `${price} — ${c.reason}.`;
}

function validateLine(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 180) {
    throw new Error(`entry must be 1-180 characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (!line.includes("$")) {
    throw new Error("entry must name a USD price");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/\$\d+\.\d{2}\b/.test(line)) {
    throw new Error("entry must name one exact cent-level price");
  }
}

const line = formatCall(call);
validateLine(line);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf8");
console.log(line);
console.log(`wrote ${[...line].length} chars to ${OUTPUT_PATH}`);
