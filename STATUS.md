# Status

Last session: 2026-12-16 (step 0.4 passed tier 1; the team's verbal physician note recorded on R2 — still `offen`).

## Where we stand

- Step 0.4 passed, tier 1 (PR #6): `src/core/schedule.ts` is pure (`nextDue`/`isDue`/`missedDueTimes`,
  `DEFAULT_INTERVAL_MINUTES = 60` marked unconfirmed per R6); the notification call sits behind the one
  `ReminderNotifier` interface in `src/reminder/notifier.ts`. Probes:
  `npx vitest run src/core/schedule.test.ts` -> `Tests 7 passed (7)`; `npm run check` -> `Tests 26 passed (26)`.
- The team dictated a physician's verbal goal (NRS 2–3; Hüsteln and tiefe Atmung possible), recorded in
  `docs/medical/rule-table.md` under R2. It agrees with A-06's three triggers and changes no number. Verbal
  and unsigned, it is tier 3 — describes, decides nothing: R2 stays `offen` until a written line (physician's
  name + date) or a quotable guideline passage is recorded; medical-validity stays tier 3.
- Enforced on `main` since H1: `opencode.json` permissions (hook-skip flags, `core.hooksPath` redirection),
  `.githooks/pre-commit` (rule-table source rule), CI (`tools/not-vibing/rule-table.test.mjs`).
  Open follow-up from H1: git-guard's parsing of obfuscated combined flags.
- Review items open: F7 (no-network proxy — CSP upgrade proposed), F10 (A-01's VAS half).
  F1/F8/F9 closed 2026-12-16; F2/F3/F5 closed with H1; F4/F6 earlier.
- Stack and constraints unchanged (Vite+React+TS+Vitest, static hosting, device-local data): `docs/adr/0001`;
  remote and protection: `docs/adr/0002`.

## Next step

- Step 0.6 (disclaimer asserted on the result screen; R5's string is the single source the test reads;
  jsdom + @testing-library/react install is the pinned decision) — unblocked, needs nothing from the user.
- Step 0.2 runs when the sources sit quoted in `docs/medical/rule-table.md`; step 0.5 waits on the F10
  verdict below.

## Waiting for the user

- Quote a real source per medical line for R1/R2 in `docs/medical/rule-table.md` (step 0.2); the pre-commit
  rule refuses deciding rows without one.
- R2's physician note: the written anchor — the physician's name + date, or one written line from them, or a
  guideline quote — then the team flips the Status.
- F10: A-01 says "kombinierte VAS und NRS" but the frozen field list holds only `nrs` — one combined value, or
  a second value to store? Settles step 0.5's schema.
- The 60-min default interval stays a placeholder (R6), ärztlich zu bestätigen when a physician is reachable.
- jsdom + @testing-library/react will be added as devDependencies when 0.6 runs (free, npm-only) — pinned,
  noted so the installs don't surprise.
