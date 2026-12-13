// Entry: one line to your boss you'd never send (max 200 characters).
// No network, no dependencies: writes exactly one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Thanks for the 2 a.m. 'quick question' — I answered it, the follow-up, and the meeting you scheduled to ask why I look tired.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
