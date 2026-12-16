# Status

Last session: 2026-12-16 (H1 enforcement patch: rule-table source rule + hook-skip denial; review F2/F3 closed cheap part).

## Where we stand

- Step H1 (harness) passed, tier 1 — the probes as command output: staged a deciding rule-table row without
  source, `git commit` -> `pre-commit: refused (medical rule table). - medical-rule-source: R7 ...`, exit 1;
  the hook-skipping variant after the patch -> harness `permission.rejected`, git never ran (pre-fix it reached
  git — F2 confirmed). CI copy `tools/not-vibing/rule-table.test.mjs` -> `Tests 5 passed (5)`, the same fixture
  refused by the named rule. Local `npm run check` -> `Tests 17 passed (17)`; full-check `passed on 4a44b7c4fe`.
- Draft PR #4 open (branch `h1-enforcement-patch`); CI on the PR: run 49881096678 `success` on `4a44b7c4fe`.
- What now binds (OpenCode): `opencode.json` permissions (deny hook-skip flags and `core.hooksPath`
  redirection; mention-of-flag in a shell command is denied too — false-positive cost accepted),
  `.githooks/pre-commit` (rule-table source rule, incl. docs-only commits), CI (same check via vitest).
  Not yet: git-guard's parsing of obfuscated combined flags — a plugin port is a candidate follow-up.
- Steps 0.2–0.6 open. Step 0.2's evidence wiring (review F1) must be rewritten as a dated criterion rewrite,
  with reason, before that step runs.
- Stack and constraints unchanged (Vite+React+TS+Vitest, static hosting, device-local data): `docs/adr/0001`;
  remote and protection: `docs/adr/0002`.

## Next step

- Step 0.2 (rule table with sources), once the authors bring the sources: first rewrite 0.2's evidence wiring
  (per-row quoted, locatable source = tier 1 for the quote-verbatim claim; review F1) with date and reason,
  then fill R1/R2 (and R3/R4 wording). The mechanism that refuses a deciding row without a source exists now —
  it held against the probe fixtures today.

## Waiting for the user

- The two authors pull the sources for the NRS scale and the NRS > 3 threshold into `docs/medical/rule-table.md`
  — 0.2 cannot pass without them.
- A-01 says "kombinierte VAS und NRS" but the frozen storage field list holds only `nrs`: one combined value,
  or a second value to store? This settles step 0.5's schema (review F10).
- The default reminder interval is 60 min — a placeholder, not a medical number; confirm with a physician when
  reachable.
- Review F8/F9 fixes (planned-mechanism tense in AGENTS.md; jsdom decision for 0.5/0.6) are open review items —
  fold the 0.6 criterion fix into the same dated rewrite as F1's, before those steps run.
