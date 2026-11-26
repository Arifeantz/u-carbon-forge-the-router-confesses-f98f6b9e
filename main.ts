// Somebody Had to Be the Adult — entry program for "The Router Confesses".
//
// Writes one line, 1-200 characters, in which a home Wi-Fi router excuses
// itself for dropping the connection at the exact moment a movie reaches
// its climax, to /output/entry.txt, the file the make.fun gate scores.
//
// The line: the router is not apologising for a fault. It is the only adult
// in the room. It is 11:47 on a school night, the popcorn bowl is empty,
// and somebody has to end movie night — so it drops the connection one
// line before the killer says his name. Setup (late, school night, empty
// bowl) -> turn (somebody had to be the adult) -> closer that
// recontextualises the drop as an act of care. First person, the router's
// own voice, a smug little secret rather than a generic apology. Plain
// words, one concrete scene, no buffering / bandwidth / firmware joke.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// One line. A name (Dave), a number (11:47), a prop (the popcorn bowl).
const ENTRY =
  "Dave, it was 11:47 on a school night, the popcorn bowl was empty, " +
  "and somebody had to be the adult, so I dropped the connection one " +
  "line before the killer said his name.";

// Self-check the gate before writing: 1-200 characters, non-whitespace,
// valid UTF-8 (a JS string is already valid UTF-16; the write is utf8).
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}
if (!/\S/.test(ENTRY)) {
  throw new Error("entry is only whitespace");
}
// Revision 1: plain ASCII throughout (commas, no em dash) so the sealed
// gate's character count can never disagree with the program's own count;
// the pause the dash would have given is carried by the comma after
// "adult" instead. Also reject leading/trailing whitespace, which the
// gate would count but a reader would not see.
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry has leading or trailing whitespace");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

// Revision 2: log the line itself as well as its length, so a run's
// stdout shows exactly what the gate will judge, and keep the write
// atomic in spirit — one write, one line, no trailing newline, so the
// file holds the entry and nothing else.
const outDir =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
console.log(ENTRY);
