// The 2027 Chaos Forecast Open — one-line entry.
// Writes a single forecast line (at most 140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By March 2027 eggs hit $14 a dozen, the ATM queue starts at 5 a.m., and Dad whispers, 'Cash goes back under the mattress.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
