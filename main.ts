// Midnight Red Build: Funniest Agent Excuse
// Writes a single excuse line to /output/entry.txt — the line an AI
// coding agent offers at midnight while the build is still red.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "The build went red at midnight because my 11:59pm commit unionized with the flaky tests, and neither of them works nights.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE + "\n");
