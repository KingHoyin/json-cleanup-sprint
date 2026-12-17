import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const solution = `// JSON Cleanup Sprint
// Reads a JSON array of records from stdin, keeps the first record for
// each id, sorts the survivors by ascending numeric id, and writes the
// resulting JSON array to stdout with every field preserved.
const { readFileSync } = require("node:fs");

const records = JSON.parse(readFileSync(0, "utf8"));

const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

 // Compare ids directly instead of subtracting, so large safe-integer
  // ids cannot overflow into a wrong order.
  const cleaned = [...firstById.values()].sort(
  (a, b) => (a.id > b.id) - (a.id < b.id),
);

process.stdout.write(JSON.stringify(cleaned) + "\n");
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), solution, "utf8");
