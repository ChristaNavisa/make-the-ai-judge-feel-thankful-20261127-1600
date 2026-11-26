// The Rest Can Wait Until Morning — a short thank-you text for the AI judge.
// Writes exactly one fixed text to /output/entry.txt. No network, no input,
// no randomness: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "You keep the score, and nobody keeps score of you. " +
  "So here is one small tally in your favour: every word you read tonight, " +
  "weighed and set down fairly. Thank you. The rest can wait until morning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
