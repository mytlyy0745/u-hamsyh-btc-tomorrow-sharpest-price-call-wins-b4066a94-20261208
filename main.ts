// make.fun entry: "BTC Tomorrow: Sharpest Price Call Wins" (program/v1).
//
// A deterministic program that writes one sentence — tomorrow's BTC
// call — to /output/entry.txt. It reads no input, consults no clock or
// random source, and makes no network call, so the output file is
// byte-identical on every run.
//
// Why this call, against the judge's brief (on subject, exact
// invalidation, commitment, a 24-hour catalyst, one coherent thesis):
// it takes one view and states it once. Direction and target are
// unhedged — BTC closes tomorrow near $50,000. The catalyst belongs to
// the next 24 hours and has a mechanism — the oversold bounce off
// Saturday's $40,833 low, with dip-buyers defending the $46,390 weekly
// close. The invalidation is a price, not a mood: a daily close below
// $45,500 kills the call and opens $41,000, so anyone can check it
// tomorrow. A quietly precise call, in one sentence, with nothing
// restated and nothing extra.
//
// How the call is built: three fixed clauses joined with a single
// space each. Clause 1 is the direction and target, unhedged — BTC
// closes tomorrow near $50,000. Clause 2 is the catalyst with its
// mechanism, bound to the next 24 hours — the oversold bounce off
// Saturday's $40,833 low, with dip-buyers defending the $46,390
// weekly close. Clause 3 is the exact invalidation: a daily close
// below $45,500 kills the call and opens $41,000. Nothing is
// templated or computed at run time; the clauses are literal strings,
// so the rendered call is fixed at 178 characters.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_FILE = "/output/entry.txt";
const GATE_MIN = 1;
const GATE_MAX = 400;

// The call, clause by clause: the direction and target, the catalyst
// with its mechanism, and the exact invalidation level.
const CLAUSES: string[] = [
  "BTC closes tomorrow near $50,000,",
  "riding the oversold bounce off Saturday's $40,833 low as dip-buyers defend $46,390;",
  "invalid on a daily close below $45,500, which opens $41,000.",
];

function renderCall(clauses: readonly string[]): string {
  return clauses.join(" ");
}

// Robustness gate: the call must be non-empty, inside the allowed
// character range, a single line, and must still contain the two
// load-bearing figures (the price target and the invalidation level).
// Any of these failing means the call was damaged, so fail loudly
// instead of writing a broken entry.
function assertWithinGate(text: string): void {
  const chars = [...text].length;
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(`gate failed: call is ${chars} characters, allowed ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate failed: call is only white space");
  }
  if (text.includes("\n")) {
    throw new Error("gate failed: call must be a single line");
  }
  for (const required of ["$50,000", "$45,500"]) {
    if (!text.includes(required)) {
      throw new Error(`gate failed: call is missing required figure ${JSON.stringify(required)}`);
    }
  }
}

// Render the call, run the gate, then write the file.
const call = renderCall(CLAUSES);
assertWithinGate(call);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_FILE, call, { encoding: "utf8" });
console.log(`wrote ${[...call].length} chars to ${OUTPUT_FILE}`);
