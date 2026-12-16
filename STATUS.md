# Status

Last session: 2026-12-16 (step 0.6 passed tier 1 and merged; the three capture questions dictated by the team and recorded — verbal, tier 3).

## Where we stand

- Step 0.6 passed, tier 1 (PR #7, merged): result screen shows Ja/Nein + R5's disclaimer; the
  wording exists once, in `docs/medical/rule-table.md` (app reads it via Vite `?raw`, the test
  via `readFileSync`, a src/ scan refuses a second copy). `npm run check` -> `Tests 30 passed (30)`.
- Step 0.4 passed, tier 1 (PR #6): pure `src/core/schedule.ts` + the one `ReminderNotifier`
  interface; `DEFAULT_INTERVAL_MINUTES = 60` marked unconfirmed per R6.
- The three capture questions are now specified in `docs/medical/rule-table.md` (R1/R3/R4, team
  dictate of 2026-12-16, verbal -> tier 3, `Entwurf`): one combined VAS/NRS slider (0–10,
  green→red background, one stored value — **closes F10**); Q2/Q3 ask whether the patient CAN
  hüsteln / breathe deeply — the app stores the answer and derives no pain value from it.
- Open consequence of that dictate (in rule-table.md, awaiting the team's written verdict): with
  possibility stored, R2's two non-NRS triggers fire on "Nein", and the stored fields become
  possibility fields (proposed: `coughPossible`/`deepBreathPossible` replacing `coughPain`/
  `deepBreathPain`). Until written, this decides nothing; step 0.5's criterion gets its dated
  rewrite only after the verdict. `src/core/rule.ts` still encodes the pain-field A-06 table.
- Enforced on `main` since H1: permissions, pre-commit rule-table rule, CI copy; the probe test's
  R4 fixture is now line-based so wording changes can't silently drop the probe.
- Open follow-up from H1: git-guard's parsing of obfuscated combined flags. F7 open (CSP upgrade
  proposed for the no-network proxy).
- Stack and constraints unchanged (Vite+React+TS+Vitest, static hosting, device-local data):
  `docs/adr/0001`; remote and protection: `docs/adr/0002`.

## Next step

- The team's written verdict on the possibility-semantics (one line: "Nein = trigger fires",
  field names) — then step 0.5 (schema test) runs against the settled schema, its criterion
  rewritten with date and reason first.
- Step 0.2 runs when the sources sit quoted in `docs/medical/rule-table.md` (R1's scale source,
  R2's written anchor, and the R3/R4 wordings flip from Entwurf with the second author's OK).
- Step 0.3 (simulated patients) needs the capture screen — its criterion is written after 0.5.

## Waiting for the user

- Written possibility-verdict: does "Nein" on Q2/Q3 fire R2's triggers, and are
  `coughPossible`/`deepBreathPossible` the field names? (Unblocks step 0.5.)
- R2's physician note: the written anchor — physician's name + date, one written line, or a
  guideline quote — then the team flips the Status.
- R1's scale source quoted for step 0.2 (NRS/VAS literature); the pre-commit rule refuses
  deciding rows without one.
- The 60-min default interval stays a placeholder (R6), ärztlich zu bestätigen when a physician
  is reachable.
