# Status

Last session: 2026-12-16 (setup).

## Where we stand

- The Not Vibing setup is in: AGENTS.md, steps.json (6 components, stage-0 steps 0.1–0.6
  with criteria written before any code exists), CI + pre-commit. No app code yet.
  (Claude-format hooks do not bind in OpenCode — what binds is pre-commit, CI and
  `opencode.json` permissions; see the 2026-12-16 review, F2.)
- Decisions fixed in the interview: web app (Vite+React+TS+Vitest), static hosting
  (GitHub Pages planned), data device-local and pseudonymous, zero running cost, agents:
  OpenCode. See `docs/adr/0001-static-web-app-device-local-data.md`.
- No physician referee yet (team are medical students; literature is the reference for now,
  a Schmerztherapeut contact likely later). Tier-3 until sources or a referee agree.
- GitHub remote exists: `github.com/D4rk-S0ul/schmerztherapie` (public). `main` is protected:
  changes need a pull request with a green `check` (admins may bypass to merge). First CI
  run on `main` green: run 49875022994, 2026-12-16.
- Stage 0: nothing built yet — all six steps `pass: false`.
- First outside review filed: `docs/reviews/2026-12-16-qwen3.8-flash.md` (model chosen by the
  user, same-family caveat inside). Verdict: step 0.1 can pass honestly today.

## Next step

- Step 0.1 (decision-rule): encode SPEC A-06 as `src/core/rule.test.ts` per the criterion in
  `steps.json`, then implement `src/core/rule.ts` until green. Run `full-check.mjs` after the
  commit so the pushed SHA carries a check record (review F5).
- Then, before 0.2: cheap enforcement patch (review F2/F3) — deny hook-skipping git flags in
  `opencode.json`, plus a pre-commit/CI rule that every changed `rule-table.md` row carries a
  real `Quelle:`; re-probe after.
- 0.2 only after a dated rewrite of its evidence wiring (a quoted, locatable source per row is
  tier 1 for the quote claim; review F1).

## Waiting for the user

- Step 0.2 needs the two authors to pull the sources for the NRS scale and the NRS > 3
  threshold into `docs/medical/rule-table.md`.
- A-01 says "kombinierte VAS und NRS" but the frozen storage field list holds only `nrs`:
  one combined value, or a second value to store? This settles step 0.5's schema (review F10).
- The default reminder interval is 60 min — a placeholder, not a medical number; confirm
  with a physician when reachable.
