// Deterministic: same line every run, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 2027, a paralegal won't read 400 pages; she'll bill for checking which 3 the AI hallucinated.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
