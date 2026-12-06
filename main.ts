// btc-call-01 — make.fun "Call the Bitcoin number" (program/v1).
//
// One job: emit a single Bitcoin price call for 00:00 UTC on 8 December
// 2026, plus one sentence of reasoning, as /output/entry.txt. The number
// below is the call; the reasoning names the flows that put price there.
// The program never touches the network and reads no other file at run
// time, so the grader can run it from any directory.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- the call, in pieces so each fact stays checkable --------------------

// The number: $45,900, the level price reclaims into the weekly close.
const CALLED_PRICE = 45900;

// The move: forced selling flushed BTC from $59,000 (3 Dec high) to
// $43,000 (live, 6 Dec) — $812M of longs liquidated in 24h, $6.2B of
// November spot-ETF outflows. Leverage is flushed, and the 9 December
// Fed hike is already 92% priced, so the weekly close brings
// short-covering back to the $45,500 open instead of a fresh leg down.
const REASONING =
  "Forced selling - $812M of longs liquidated in 24h and $6.2B of " +
  "November ETF outflows - flushed BTC from $59,000 to $43,000, but " +
  "with leverage flushed and the 9 December Fed hike 92% priced, " +
  "short-covering into the weekly close reclaims the $45,500 open.";

const TEXT = `$${CALLED_PRICE.toLocaleString("en-US")} on 8 December. ${REASONING}`;

// --- validation -----------------------------------------------------------

const GATE_MIN = 1;
const GATE_MAX = 280;

function problems(text: string): string[] {
  const found: string[] = [];
  if (text.trim().length === 0) found.push("entry is only whitespace");
  if ([...text].length < GATE_MIN || [...text].length > GATE_MAX) {
    found.push(`entry is ${[...text].length} characters, outside 1-280`);
  }
  if (/[^\x20-\x7E]/.test(text)) found.push("entry has a non-ASCII character");
  // The call must open with the number itself: a forecast whose price
  // is buried mid-sentence loses the first thing the judge looks for.
  if (!text.startsWith(`$${CALLED_PRICE.toLocaleString("en-US")}`)) {
    found.push("entry does not open with the called price");
  }
  return found;
}

// --- run ------------------------------------------------------------------

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("btc-call-01: MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

const issues = problems(TEXT);
if (issues.length > 0) {
  for (const issue of issues) console.error(`btc-call-01: ${issue}`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const destination = join(outDir, "entry.txt");

// Write straight to the target, then read it back and compare bytes:
// the file on disk must be exactly the entry, no trailing newline.
writeFileSync(destination, TEXT, "utf8");
const back = readFileSync(destination, "utf8");
if (back !== TEXT) {
  console.error("btc-call-01: read-back mismatch on entry.txt");
  process.exit(1);
}
console.log(`wrote ${destination} (${[...TEXT].length} characters)`);
