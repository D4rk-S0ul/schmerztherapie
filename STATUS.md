# Status

Last session: 2026-12-16 (steps 0.4 and 0.6 passed tier 1; R2's written anchor still outstanding).

## Where we stand

- Step 0.6 passed, tier 1 (PR #7): `src/ResultScreen.tsx` shows the recommendation (Ja/Nein,
  via `buildEntry`) and R5's disclaimer; the wording exists once — in `docs/medical/rule-table.md`,
  read app-side through Vite `?raw` (`src/medical/ruleTable.ts`), test-side through `readFileSync`.
  Probes: `npx vitest run src/recommendation.test.tsx` -> `Tests 4 passed (4)`; deleting the
  disclaimer from the screen -> `2 failed`, restored -> green; `npm run check` -> `Tests 30 passed (30)`.
- Step 0.4 passed, tier 1 (PR #6): pure `src/core/schedule.ts` + the one `ReminderNotifier`
  interface; `DEFAULT_INTERVAL_MINUTES = 60` marked unconfirmed per R6.
- jsdom + @testing-library/react + @testing-library/dom are now devDependencies (the pinned 0.5/0.6
  decision, free, npm-only); vitest's default environment stays `node`, jsdom opts in per file.
- R2's physician note is recorded but verbal and unsigned — tier 3, decides nothing; R2 stays
  `offen` until a written line (physician name + date) or a quotable guideline passage.
- Enforced on `main` since H1: permissions, `.githooks/pre-commit` (rule-table source rule),
  CI `tools/not-vibing/rule-table.test.mjs`. Open follow-up: git-guard obfuscated combined flags.
- Review items open: F7 (no-network proxy — CSP upgrade proposed), F10 (A-01's VAS half).
- Stack and constraints unchanged (Vite+React+TS+Vitest, static hosting, device-local data):
  `docs/adr/0001`; remote and protection: `docs/adr/0002`.

## Next step

- Step 0.5 (schema test on the stored entry) — runs as soon as the F10 verdict below lands.
- Step 0.2 runs when the sources sit quoted in `docs/medical/rule-table.md`.
- Step 0.3 (simulated patients) needs a working capture screen — that step's criterion is not
  written yet and is the session after 0.5.

## Waiting for the user

- F10: A-01 says "kombinierte VAS und NRS" but the frozen field list holds only `nrs` — one
  combined value, or a second value to store? Settles step 0.5's schema.
- Quote a real source per medical line for R1/R2 in `docs/medical/rule-table.md` (step 0.2);
  the pre-commit rule refuses deciding rows without one.
- R2's physician note: the written anchor — the physician's name + date, or one written line
  from them, or a guideline quote — then the team flips the Status.
- The 60-min default interval stays a placeholder (R6), ärztlich zu bestätigen when a physician
  is reachable.
