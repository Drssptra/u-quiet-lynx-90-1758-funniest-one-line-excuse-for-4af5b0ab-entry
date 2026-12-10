// Funniest One-Line Excuse for Being Late
// One line, at most 200 characters: an escalating kitchen hostage situation
// with a self-deprecating final turn.
import { mkdirSync, writeFileSync } from "node:fs";

const opening = "Sorry I am late: my sourdough starter escaped overnight, ";
const escalation = "glued my keys to the counter, and demanded breakfast before releasing them";
const punchline = "—it has risen more today than my career has all year.";

const line = opening + escalation + punchline;

const charCount = [...line].length;
if (line.includes("\n") || charCount < 1 || charCount > 200 || line.trim() !== line) {
  throw new Error(`entry must be one trimmed line of 1-200 characters, got ${charCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
