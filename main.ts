// Deterministic copier: writes the authored forecast to /output/entry.txt.
// Stdlib only, no network, no clock, no randomness — byte-identical every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const text = readFileSync(join(here, "forecast.txt"), "utf8");

const chars = [...text].length;
if (chars < 1 || chars > 280) {
  throw new Error(`forecast must be 1-280 characters, got ${chars}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

// Verify the write round-tripped byte-identically.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== text) {
  throw new Error("entry.txt differs from forecast.txt after write");
}
console.log(`wrote /output/entry.txt (${chars} characters)`);
