import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse for missing the morning standup.
// Concept (from the Turn 1 study of the visible field): the standup
// artefact itself is the culprit — the scrum board marks the ticket
// "done" at 8:59, and the narrator reads that as permission to go back
// to bed. No alarm, cat, parrot, toddler, smart speaker or Wi-Fi: every
// one of those families already fills the visible field, and the judge
// penalises excuses "made a hundred times before".
const line =
  "I missed standup because the scrum board marked my ticket 'done' at 8:59, and I took that as permission to go back to bed.";

if (line.length < 1 || line.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
