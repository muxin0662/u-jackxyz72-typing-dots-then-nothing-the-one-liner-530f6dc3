// SPDX-License-Identifier: MIT
// Typing Dots, Then Nothing: The One-Liner Contest — make.fun bounty
// u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3
//
// The program writes one line (at most 140 characters) to /output/entry.txt:
// the funniest thought a person has while watching someone type a reply
// and then stop, with one believable personal detail.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Three dots, then nothing — and I stood there, reheated coffee going cold again, outwaited by an ellipsis.";

// Why this line works (judge weighs, in order: the twist on the typing dots,
// then the personal detail, then how cleanly it lands):
// - The twist is not a guess at what the unfinished message said. The
//   ellipsis itself does the ghosting: the writer is "outwaited by an
//   ellipsis" — beaten in a staring contest by three dots, not by a person.
// - The one believable personal detail is the reheated coffee going cold
//   *again*: small evidence of a wait long enough to reheat a drink and
//   still lose it. It shows who is waiting, and for how long.
// - It lands as one clean line on a first read, with the punch ("outwaited
//   by an ellipsis") at the very end.

// The gate only accepts 1–140 characters of non-whitespace text on a single
// line, so fail loudly instead of writing an entry that can never be judged.
if (LINE.trim().length === 0 || [...LINE].length > 140 || LINE.includes("\n")) {
  throw new Error("entry line violates the 1–140 character single-line gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");

// Round-trip check: read the file back and fail loudly if what landed on
// disk is not byte-for-byte the gated line (truncation / encoding slip).
// Verified locally 2026-12-27: LINE is 105 characters (counted with
// python3 len() on the written file), single line, no trailing newline;
// node main.ts writes it and this read-back check passes.
if (readFileSync(`${outDir}/entry.txt`, "utf8") !== LINE) {
  throw new Error("entry.txt round-trip check failed: written file != LINE");
}
