import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: the Moon reviewing Earth after four billion years of
// watching it. The concrete observation is the Moon's own work —
// pulling the tides — repaid with a flag and a footprint from the
// one species that came to visit and never came back. Quietly
// devastating beats generic space poetry.
const LINE =
  "Four billion years pulling your tides, and my thank-you is a flag and a footprint nobody came back for.";

const LINE_LEN = [...LINE].length;

if (LINE_LEN < 1 || LINE_LEN > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE_LEN}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only white space");
}
// A line with leading or trailing spaces would pass the character gate
// but look sloppy; the entry must be exactly the line, nothing padded.
if (LINE !== LINE.trim()) {
  throw new Error("entry must not have leading or trailing spaces");
}
// The brief demands one line: a line break inside the text would still
// pass the character gate but break the one-line form, so reject it.
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Verify the write by reading it back: a truncated or silently failed
// write must fail loudly instead of producing a wrong entry.
if (readFileSync(join(outDir, "entry.txt"), "utf8") !== LINE) {
  throw new Error("entry.txt does not match the expected line");
}
console.log(LINE);
