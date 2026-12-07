// What You'd Do With Your Last $100 — one line, 280 chars at most.
// Exactly what the entrant would spend their last $100 on, and why.
//
// The line: the last $100 goes to a kid's birthday — cake, candles, and a
// present wrapped in newspaper. The turn is the confession at the end:
// being broke is temporary, but a kid remembering a birthday with no cake
// lasts forever. Concrete buy, plain words, one read, and an honest detail
// that sticks. No vague saving or investing.
const line =
  "My last $100 buys my kid's birthday cake, the candles, and a present wrapped in newspaper — because being broke is temporary, but a kid remembering a birthday with no cake lasts forever.";

import { writeFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");

// Self-checks against the gate and the judge brief.
const ok = (c, m) => {
  if (!c) {
    console.error("FAIL:", m);
    process.exit(1);
  }
};
const trimmed = line.trim();
ok(trimmed.length >= 1, "entry must be non-empty");
ok(trimmed.length <= 280, `entry must be 280 chars or fewer, got ${trimmed.length}`);
ok(trimmed === line, "entry must not have surrounding whitespace");
ok(!/\n/.test(trimmed), "entry must be a single line");
ok(/\$100/.test(trimmed), "entry must name the last $100");
ok(/birthday cake/.test(trimmed), "entry must name a concrete buy");
ok(
  ["cake", "candles", "present"].every((w) => trimmed.includes(w)),
  "entry must name several concrete buys, not one vague item"
);
ok(!/\b(save it|invest(ing| it)?|savings)\b/i.test(trimmed), "entry must not be a vague intention");
ok(/because/.test(trimmed), "entry must say why");
ok(
  /lasts forever\.$/.test(trimmed),
  "entry must end on the honest detail (the lasting memory)"
);
console.log(`OK: ${trimmed.length} chars — ${trimmed}`);
