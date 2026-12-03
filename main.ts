// Sell a Comb to a Bald Man in One Line — make.fun entry.
//
// The brief: sell something absurd to the person who needs it least,
// in a single line of at most 199 characters. The line has to work as
// a pitch — name the thing, give a price, a reason or a nudge — with
// the humour coming from the mismatch, played dead straight, the laugh
// landing in the last few words.
//
// The pair here is a fire extinguisher for a dragon: the one creature
// that IS fire, sold the thing that puts fire out. The pitch stays in
// character the whole way — a real price, a real reason ("even
// professionals have accidents"), and the close is pure deadpan
// insurance copy: your cave isn't insured.
//
// This program writes that one line to /output/entry.txt, after
// checking it against the competition gate itself: UTF-8 text,
// 1–199 characters, a single non-blank line. Node 22+, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// ---------------------------------------------------------------------------
// The entry
// ---------------------------------------------------------------------------

const PRODUCT = "Fire extinguisher for dragons";
const PRICE = "only $39.99";
const REASON = "because even professionals have accidents";
const CLOSE = "and your cave isn't insured";

const ENTRY = `${PRODUCT}, ${PRICE} — ${REASON}, ${CLOSE}.`;

// ---------------------------------------------------------------------------
// Gate checks (mirror the sealed scorer: 1–199 chars, UTF-8, one line)
// ---------------------------------------------------------------------------

const MAX_CHARS = 199;
const OUT_PATH = "/output/entry.txt";

function validateEntry(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} characters, must be 1–${MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // Round-trip through UTF-8: the gate reads the file as UTF-8 text.
  const roundTripped = Buffer.from(line, "utf8").toString("utf8");
  if (roundTripped !== line) {
    throw new Error("entry is not clean UTF-8 text");
  }
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main(): void {
  validateEntry(ENTRY);
  // --check validates the line against the gate without writing it.
  if (process.argv.includes("--check")) {
    console.log(`entry OK: ${ENTRY.length} characters, single line`);
    console.log(ENTRY);
    return;
  }
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${OUT_PATH}`);
}

main();
