// JSON Cleanup Sprint — writes the entry text: a Node.js 22 program
// (standard library only) that reads a JSON array from stdin, keeps the
// first record per id, sorts survivors by ascending numeric id, and
// writes the resulting JSON array to stdout with every field preserved.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `// JSON cleanup: keep the first record per id, sort by numeric id.
// Empty input array yields an empty output array.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: the first record seen for an id wins; later duplicates,
// even with different data, are dropped. All fields stay untouched.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Ids are unique now, so a plain < comparison sorts negatives and
// large safe integers exactly, with no subtraction overflow.
const sorted = [...firstById.values()].sort((a, b) => (a.id < b.id ? -1 : 1));

process.stdout.write(JSON.stringify(sorted) + "\\n");`;

// Gate guard: the competition accepts one UTF-8 text of 1-1000
// characters, not only whitespace. Refuse to write anything else.
function assertGate(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

assertGate(ENTRY);

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY + "\n", "utf8");
