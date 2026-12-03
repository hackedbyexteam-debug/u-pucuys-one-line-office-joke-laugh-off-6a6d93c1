// One-Line Office Joke Laugh-Off — u-pucuys-one-line-office-joke-laugh-off-6a6d93c1
// One-line office joke: a manager asks for a five-year plan and gets a
// calendar — the same Tuesday, photocopied 260 times. Manager at the centre,
// fresh twist (no printer / meeting / Monday punchline), one tight sentence.
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const ENTRY =
  "My manager asked for my five-year plan, so I showed him my calendar: it's just the same Tuesday, photocopied 260 times.";

// Gate guard: the sealed scorer requires 1-200 chars, one line, not only
// whitespace. Fail loudly instead of shipping an entry the gate would refuse.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, gate allows 1-200`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be exactly one line with no surrounding space");
}
// One-sentence guard: the judge brief wants one tight line, no throat-clearing
// setup and no punchline explained afterwards — a single sentence ending in
// exactly one full stop.
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync(OUT, { recursive: true });
writeFileSync(`${OUT}/entry.txt`, ENTRY, "utf8");
