# Status

Last session: 2026-12-16 (GitHub remote; first outside review; step 0.1 passed).

## Where we stand

- Step 0.1 passed, tier 1: `npx vitest run src/core/rule.test.ts` -> `Tests 11 passed (11)`
  (8 combinations, NRS boundary 3/4, NRS 8 kept; each case names its SPEC row). Merged as
  `e0ccca7`; post-merge CI on `main` green (push run 49877911977). First check record on a
  real SHA: `node tools/not-vibing/full-check.mjs` -> `passed on 5122e86fa6`.
  Steps 0.2-0.6 open.
- First outside review filed: `docs/reviews/2026-12-16-qwen3.8-flash.md` (read-only, model
  chosen by the user, same-family caveat in its header). 10 findings F1-F10; the two highs
  shape the next steps: F2 — Claude-format hooks do not bind in OpenCode, what binds is
  pre-commit + CI + `opencode.json` permissions; F1 — `steps.json` wires 0.2/0.3 to tier-3
  evidence while forbidding tier-3 passes.
- GitHub remote exists: `github.com/D4rk-S0ul/schmerztherapie` (public, why: `docs/adr/0002`).
  `main` is protected: pull request + green `check`. `gh` CLI installed and signed in.
- Stack and constraints unchanged (Vite+React+TS+Vitest, static hosting, device-local data):
  `docs/adr/0001`.

## Next step

- Cheap enforcement patch (review F2/F3): deny hook-skipping git flags in `opencode.json`,
  and a pre-commit/CI rule that every changed `rule-table.md` row carries a real `Quelle:`;
  re-probe after — the probe is the test. Before 0.2, which is the session where an agent
  writes that file.

## Waiting for the user

- Step 0.2 needs the two authors to pull the sources for the NRS scale and the NRS > 3
  threshold into `docs/medical/rule-table.md`; before running it, rewrite 0.2's evidence
  wiring with a date and reason (a quoted, locatable source per row is tier 1 for the
  quote-verbatim claim; review F1).
- A-01 says "kombinierte VAS und NRS" but the frozen storage field list holds only `nrs`:
  one combined value, or a second value to store? This settles step 0.5's schema (review F10).
- The default reminder interval is 60 min — a placeholder, not a medical number; confirm
  with a physician when reachable.
