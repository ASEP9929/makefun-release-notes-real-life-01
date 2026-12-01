// Release Notes From Real Life — one brutally honest changelog line.
// Writes the single entry line to /output/entry.txt (absolute path).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "v2.4.1: Fixed snooze loop (BUG-4417): alarm now surrenders after 6 snoozes, down from 9. Root cause: user treats 06:00 as a suggestion.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
