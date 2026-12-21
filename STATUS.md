# Status

Last session: 2026-12-21 (step 0.5 passed tier 1 + PR #10; the team's written possibility-verdict recorded — "Nein" fires R2's non-NRS triggers, fields coughPossible/deepBreathPossible).

## Where we stand

- Step 0.5 passed, tier 1 (PR #10): `src/storage.ts` + `src/storage.test.ts` — 9 jsdom cases:
  round-trip through the storage interface writes exactly the one fixed key; refusal of any
  field outside the five settled fields, missing fields, wrong types, non-objects; the type
  scan shows every StoredEntry member is number/boolean (no free-text field); ENTRIES_KEY
  pinned. Probe: removing the refusal -> 2 failed | 7 passed, restored -> 9 passed.
  `npm run check` -> Tests 39 passed (39).
- The team's written possibility-verdict (2026-12-21) is recorded in `docs/medical/rule-table.md`:
  "Nein" on Q2/Q3 fires R2's two non-NRS triggers; the stored fields are coughPossible/deepBreathPossible
  in place of coughPain/deepBreathPain. It changes no SPEC text and flips no row Status (R2 still
  waits for the physician's written anchor, R3/R4 for the wording confirmation).
- steps.json: 0.5's criterion carries its dated rewrite (field list settled by the verdict,
  written before the test ran); the storage component's truth/reference name the settled fields
  and its first measurement (tier 1) is recorded.
- `src/core/rule.ts` still encodes the pain-field A-06 table (coughPain/deepBreathPain) on
  purpose: re-encoding its triggers to the verdict ("cannot" fires the trigger) is a separate
  dated step, for when the capture screen wires the flow. Until then storage and rule name
  different fields.
- Steps 0.1, 0.4, 0.6 passed earlier (tier 1). The three capture questions stay Entwurf/offen.
- Open follow-up from H1 (proposed as step H3, not taken): git-guard's parsing of obfuscated
  combined flags — read-only probe 2026-12-21: `git commit --no-ver` and a quoted `"--no-verify"`
  pass the guard unrefused; the live deny rules miss `--no-ver` too. F7 open (CSP upgrade
  proposed for the no-network proxy).
- Stack and constraints unchanged (Vite+React+TS+Vitest, static hosting, device-local data):
  `docs/adr/0001`; remote and protection: `docs/adr/0002`.

## Next step

- The rule re-encoding step (decision-rule component): `src/core/rule.ts` encodes the verdict's
  triggers (fire on !coughPossible / !deepBreathPossible), criterion written first against the
  recorded verdict; it supersedes the pain-field encoding 0.1 passed on. Then the capture-screen
  step; 0.3's criterion (simulated patients) can now be written — 0.5 is done.
- Step 0.2 runs when sources sit quoted in `docs/medical/rule-table.md` (R1's scale source,
  R2's written anchor; R3/R4 wordings flip from Entwurf with the second author's OK).
- Step H3 (harness): close the hook-skip obfuscation hole, probe-first.

## Waiting for the user

- Step 0.2's sources: R1's scale source (NRS/VAS literature) + R2's physician note (name + date
  + one written line, or a guideline quote) — then the team flips the Status.
- R3/R4 wording confirmation by the second author (flips Entwurf).
- The 60-min default interval stays a placeholder (R6), ärztlich zu bestätigen when a physician
  is reachable.