# Status

Last session: 2026-12-16 (step 0.6 passed tier 1 + merged; the three capture questions dictated by the team, recorded and merged — verbal, tier 3).

## Where we stand

- Step 0.6 passed, tier 1 (PR #7, merged): result screen shows Ja/Nein + R5's disclaimer; the
  wording exists once, in `docs/medical/rule-table.md` (app reads it via Vite `?raw`, the test
  via `readFileSync`, a src/ scan refuses a second copy). `npm run check` -> `Tests 30 passed (30)`.
- Step 0.4 passed, tier 1 (PR #6): pure `src/core/schedule.ts` + the one `ReminderNotifier`
  interface; `DEFAULT_INTERVAL_MINUTES = 60` marked unconfirmed per R6.
- The three capture questions are on `main` (PR #8, team dictate 2026-12-16, verbal -> tier 3,
  rows `Entwurf`/`offen`): R1 one combined VAS/NRS input — slider 0–10, green→red background,
  one stored value (**closes F10**); R3 "Können Sie gerade husten?"; R4 "Können Sie gerade
  tief einatmen?" — possibility asked and stored as answered, no pain value derived.
- Open consequence of that dictate (rule-table note, awaiting the team's written verdict): with
  possibility stored, R2's two non-NRS triggers fire on "Nein", and the stored fields become
  possibility fields (proposed: `coughPossible`/`deepBreathPossible` in place of `coughPain`/
  `deepBreathPain`). Until written it decides nothing; `src/core/rule.ts` still encodes the
  pain-field A-06 table, and step 0.5's criterion gets its dated rewrite only after the verdict.
- Enforced on `main` since H1: permissions, pre-commit rule-table rule, CI copy; the R4
  promotion probe in rule-table.test.mjs is line-based (survives wording changes).
- Open follow-up from H1: git-guard's parsing of obfuscated combined flags. F7 open (CSP
  upgrade proposed for the no-network proxy).
- Stack and constraints unchanged (Vite+React+TS+Vitest, static hosting, device-local data):
  `docs/adr/0001`; remote and protection: `docs/adr/0002`.

## Next step

- The team's written possibility-verdict (one line: "Nein = trigger fires" + field names) —
  then step 0.5 (schema test on the stored entry) runs: criterion rewritten with date+reason
  first, schema test on the settled fields.
- Step 0.2 runs when sources sit quoted in `docs/medical/rule-table.md` (R1's scale source,
  R2's written anchor; R3/R4 wordings flip from Entwurf with the second author's OK).
- Step 0.3 (simulated patients) needs the capture screen — its criterion is written after 0.5.

## Waiting for the user

- Written possibility-verdict: "Nein" on Q2/Q3 fires R2's triggers, fields
  `coughPossible`/`deepBreathPossible`? (Unblocks step 0.5.)
- R2's physician note: the written anchor — physician's name + date, one written line, or a
  guideline quote — then the team flips the Status.
- R1's scale source quoted for step 0.2 (NRS/VAS literature); the pre-commit rule refuses
  deciding rows without one.
- The 60-min default interval stays a placeholder (R6), ärztlich zu bestätigen when a physician
  is reachable.
