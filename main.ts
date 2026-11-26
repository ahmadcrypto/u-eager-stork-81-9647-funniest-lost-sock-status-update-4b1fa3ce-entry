import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 120;
const OUTPUT_PATH = "/output/entry.txt";

// One status update, in the voice of a lost sock. The sock has been
// stuck under the couch for twelve days; its twin has moved on with
// a dust bunny, and the sock now pays its rent in lint.
function buildEntryLine(): string {
  return "Day 12 under the couch. My twin married a dust bunny. I pay rent in lint now.";
}

function validate(line: string): void {
  // Count Unicode code points, not bytes, so the 120 limit is exact.
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.endsWith("\n") || line.endsWith("\r")) {
    throw new Error("entry must not end with a newline");
  }
}

function main(): void {
  const line = buildEntryLine();
  validate(line);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(`wrote ${OUTPUT_PATH} (${[...line].length} characters, no trailing newline)`);
}

main();
