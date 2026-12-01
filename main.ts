// Pets Complain: One Line, One Laugh — make.fun bounty entry (program/v1).
// R3 (2026-12-01): new line, 89 chars — "$60 scratching post on Tuesday vs
// $600 couch. Upgrade." — cat reframes a human purchase; day + numbers +
// payoff on the last word. "on Tuesday" added after Groq R3 PERBAIKI
// (no specific day, criteria 3); Cohere weakness ("no specific numbers")
// is factually wrong — the line already has $60/$600 — so not changed.
// The kit's RULES.txt defines the deliverable: the program writes one text
// to /output/entry.txt, and the judge compares entries two at a time.
// This program writes the entry text below, exactly as drafted, and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You bought a $60 scratching post on Tuesday. I shredded your $600 couch instead. Upgrade.";

// The grader mounts its output dir at /output and names it in
// MAKEFUN_OUTPUT_DIR (the harness's own pattern); default to /output outside it.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Carrier design: the grader may hand us a fresh output dir that does not
// exist yet, so create it first (recursive) — writeFileSync would fail on
// ENOENT otherwise. The entry text itself is never altered here, byte for byte.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, ENTRY, "utf8");
