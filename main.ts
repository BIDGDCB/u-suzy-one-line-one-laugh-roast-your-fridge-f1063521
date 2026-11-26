// One Line, One Laugh: Roast Your Fridge
// A small Node 22 program (standard library only) that writes one line
// roasting the fridge to /output/entry.txt, or to
// $MAKEFUN_OUTPUT_DIR/entry.txt when that variable is set.
//
// The gate accepts UTF-8 text of 1 to 200 characters that is a single
// line and not only whitespace, so the roast is checked against all of
// those rules before it is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: the fridge as a freeloading roommate — it hums like it pays
// rent, hoards ancient condiments, and silently judges the midnight snack
// run. Specific details, one twist, and it reads well out loud.
const ROAST =
  "My fridge hums like it pays rent, hoards condiments from 2019, and judges me every time I open it at midnight for absolutely nothing.";

// The competition's character cap for the entry.
const LIMIT = 200;

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Check the roast the way the gate will: length in code points, one line,
// and genuinely non-blank. Returns the character count for the log line.
function checkRoast(text) {
  const size = [...text].length;
  if (size < 1) {
    fail("entry is empty");
  }
  if (text.trim().length === 0) {
    fail("entry is only white space");
  }
  if (size > LIMIT) {
    fail(`entry is ${size} characters, over the ${LIMIT} limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line");
  }
  return size;
}

function main() {
  const size = checkRoast(ROAST);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ROAST + "\n", "utf8");
  console.log(`wrote ${size} characters to ${outPath}`);
}

main();
