import { mkdirSync, writeFileSync } from "node:fs";

// One joke about Monday mornings: at most 200 characters, the punchline
// lands on the alarm clock, HR, and the snooze button that always wins.
const entry =
  "Monday is the only morning my alarm clock files a complaint with HR — and HR always sides with the snooze button.";

if (
  [...entry].length > 200 ||
  entry.trim().length === 0 ||
  entry.includes("\n")
) {
  throw new Error(`entry must be one line of 1-200 characters, got ${[...entry].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
