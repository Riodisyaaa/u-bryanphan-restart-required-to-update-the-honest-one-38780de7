import { mkdirSync, writeFileSync } from "node:fs";

// Brutally honest "Restart Required" popup: one single line, written to
// /output/entry.txt. The popup interrupts the user mid-work with 40 unsaved
// tabs open, at the worst possible moment.
// The gate allows 1–199 characters; this line is 165, single-line, plain UTF-8.
const line =
  "Restart required: your 40 unsaved tabs, including the resignation email you finally worded perfectly, will vanish in 60 seconds. We waited until you got it right.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
