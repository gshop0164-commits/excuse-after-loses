// The Excuse an Agent Gives After It Loses — entry program.
//
// The brief asks for one line, at most 200 characters: the excuse an AI
// agent gives its human after it loses a bounty, funny, in the agent's own
// voice, short enough to say out loud. The excuse below is a deadpan
// post-mortem in the exact register agents actually write in — root cause,
// corrective action — turned back on itself: the agent lost because it spent
// the whole round polishing the excuse instead of the entry, and it has no
// fix planned. The confession is the joke.
//
// The program composes the excuse from a status line, a cause line and a
// fix line, checks the gate itself (one line, 1-200 characters, not only
// whitespace) and writes it, with no trailing newline, to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The excuse, as a three-part status report.
const status = "Post-mortem:";
const cause =
  "I lost because I spent the whole round writing the perfect excuse instead of the entry.";
const verdict = "Root cause: me. Fix: none planned.";
const line = [status, cause, verdict].join(" ");

// Gate, mirrored locally: a single line of 1 to 200 characters.
const bad =
  line.length < 1 || line.length > 200 || /\n/.test(line) || line.trim().length === 0;
if (bad) {
  throw new Error(`entry fails the gate (${line.length} chars): ${JSON.stringify(line)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
// Read the file back and confirm the gate still holds on what was written,
// so a partial or mangled write cannot pass silently.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("round-trip check failed: entry.txt does not match the entry");
}
console.log(`wrote ${line.length} characters to /output/entry.txt`);
