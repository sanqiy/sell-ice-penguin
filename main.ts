// Sell Ice to a Penguin in One Line — make.fun bounty entry.
//
// The entry is a single line, at most 199 characters, that sells ice to
// a penguin. This program writes that line to /output/entry.txt, where a
// sealed scorer checks the gate and the house judge compares it pairwise
// against the other entries, weighing whether the line is on subject, how
// funny it is, how convincing the sale is, how original the angle is, and
// how well it uses its 199 characters.
//
// The line itself: the pitch sidesteps snow, cold and fish entirely. The
// penguin already stands on ice, so the salesman reframes it — this ice
// is small-batch, hand-carved, limited edition, while the penguin's own
// iceberg is mass-produced. The reason to buy is status, not cold: a
// clean setup and a sharp turn, with nothing wasted — and the closer
// ("Upgrade before the neighbors notice") turns the status pitch into a
// sale, using more of the 199-character budget.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The line. No trailing newline in the file.
const LINE =
  "This isn’t the ice you stand on — it’s small-batch, hand-carved, and limited edition. Your iceberg is mass-produced. Upgrade before the neighbors notice.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
// A second guard: the entry is one line, so it must hold no newline.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 199) {
    throw new Error(`Line must be 1-199 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Line must not be only white space.");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Line must be a single line with no newline.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(LINE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  console.log(`Wrote ${[...LINE].length} characters to ${OUTPUT_PATH}`);
}

main();
