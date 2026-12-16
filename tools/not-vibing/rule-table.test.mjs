// CI copy of the rule-table guard (review F3): the same checkRuleTable the pre-commit hook
// runs. The hook check binds every agent and every hand commit on this machine; this test
// binds every commit that reaches main, even one whose hook was skipped elsewhere. Lives in
// tools/not-vibing/ (not tests/) because tsconfig only typechecks src/ and tests/, and the
// tool it tests is plain .mjs; vitest's default include finds it here.
import { readFileSync } from "node:fs";

import { expect, test } from "vitest";

import { checkRuleTable } from "./lib.mjs";

const TABLE = readFileSync("docs/medical/rule-table.md", "utf8");

// The probe fixture: a row that DECIDES (no "offen" in Status) while naming no source.
const BAD_ROW = "| R7 | Bolus-Menge | 2 ml alle 4 Stunden | offen | Übernommen |";
// The same row while still deciding nothing — step 0.2's open work must stay committable.
const OFFEN_ROW = "| R7 | Bolus-Menge | (Entwurf) | offen | offen (Quelle fehlt) |";
// The row once a real, locatable source exists.
const SOURCED_ROW = "| R7 | Bolus-Menge | 2 ml alle 4 Stunden | Leitlinie X, S. 12 (2024) | Übernommen |";

test("the committed rule table breaks its own source rule nowhere", () => {
  expect(checkRuleTable(TABLE), TABLE).toEqual([]);
});

test("a deciding row without a source is refused, by the named rule", () => {
  const problems = checkRuleTable(`${TABLE}\n${BAD_ROW}\n`);
  expect(problems.length).toBe(1);
  expect(problems[0]).toMatch(/^medical-rule-source: R7 /);
});

test("a row still marked offen may exist without a source", () => {
  expect(checkRuleTable(`${TABLE}\n${OFFEN_ROW}\n`)).toEqual([]);
});

test("a deciding row with a cited source passes", () => {
  expect(checkRuleTable(`${TABLE}\n${SOURCED_ROW}\n`)).toEqual([]);
});

test("promoting an offen row to decided without removing the placeholder source is refused", () => {
  // Line-based so the probe survives any wording change to the R4 row itself.
  const promoted = TABLE.split("\n")
    .map((line) =>
      line.includes("| R4 | Frage tiefe Atmung |")
        ? '| R4 | Frage tiefe Atmung | "Können Sie gerade tief einatmen?" | offen | Übernommen |'
        : line,
    )
    .join("\n");
  expect(promoted).not.toBe(TABLE); // guard: the R4 row this test rewrites still exists
  const problems = checkRuleTable(promoted);
  expect(problems.length).toBe(1);
  expect(problems[0]).toMatch(/^medical-rule-source: R4 /);
});
