// Two Lines to Your Past Self — entry writer.
//
// The entry is the text itself: line one warns the past self about one
// specific moment (Monday morning, the kitchen table, the letter almost
// torn up); line two traces what changed because of it (the apology is
// why a place is still set at Christmas). One concrete scene, one full
// cause-and-effect arc, ending on a concrete noun — "Christmas".
//
// Chosen over two local variants by pairwise A/B judging (both orders):
//   A "Don't hang up on your father that Tuesday night in March..."
//     — strong loss beat, but the empty-house image strains logic.
//   B "Get on the 7:40 train the morning your mother waves..."
//     — concrete moment, but the consequence (buying tickets home)
//       is only implied, not traced.
// This entry wins on the judge's criterion 3 (clearest cause and
// effect) and 4 (no wasted words): the letter IS the apology, and the
// place still set at Christmas IS the consequence.
//
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 280
// characters, exactly two lines, one sentence each.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE_1 =
  "Post the letter on Monday morning, before pride talks you into tearing it up at the kitchen table.";
const LINE_2 =
  "It was the only apology your sister ever needed, and the reason she still sets a place for you at Christmas.";

function buildEntry(): string {
  const lines = [LINE_1, LINE_2];
  for (const [i, line] of lines.entries()) {
    if (!line.endsWith(".")) {
      throw new Error(`line ${i + 1} must be a single sentence ending in a period`);
    }
    // One sentence per line: exactly one period, the final one.
    if (line.slice(0, -1).includes(".")) {
      throw new Error(`line ${i + 1} must be a single sentence, found an extra period`);
    }
    if (line.includes("\n")) {
      throw new Error(`line ${i + 1} must not contain a line break`);
    }
  }
  const entry = lines.join("\n") + "\n";
  if (entry.length < 1 || entry.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${entry.length}`);
  }
  if (entry.trimEnd().split("\n").length !== 2) {
    throw new Error("entry must be exactly two lines");
  }
  return entry;
}

const entry = buildEntry();
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote /output/entry.txt (${entry.length} chars, 2 lines)`);
console.log(entry);
