// The Printer Finally Answers — one line in the office printer's own voice.
// Choice: the printer has kept count of every sheet it ever fed, and it
// knows exactly where the jam is — it was always tray 2, and the thumping
// never helped. Weary, literal, faintly passive-aggressive: the flat
// logic of a machine that remembers everything and forgives nothing.
// A fresh comeback, not the recycled paper-jam line, landing in a single
// read with no setup beyond the office it sits in.
// Node 22, standard library only. Writes the line to
// /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output outside the
// grader). Deterministic: the same line, the same bytes, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I counted 47,213 sheets before you ever said thank you. " +
  "The jam is in tray 2. It was always in tray 2.\n";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
console.log("entry.txt:", [...LINE.trimEnd()].length, "characters");
