# Status

Last session: 2026-12-16 (H2: dated criterion rewrites for 0.2/0.5/0.6 per review F1/F9; F8 tenses fixed;
merge routine changed by user request — agent asks "okay to merge?" then merges).

## Where we stand

- PR #4 (H1 enforcement patch) merged by the user's instruction: squash `047dca8`. What binds on `main`
  now: `opencode.json` permissions (hook-skip flags and `core.hooksPath` redirection denied),
  `.githooks/pre-commit` (rule-table source rule), CI (`tools/not-vibing/rule-table.test.mjs`).
  Not yet: git-guard's parsing of obfuscated combined flags (candidate follow-up from H1).
- H2 (harness) passed, tier 1 — the probes as file+command output: steps.json 0.2 and 0.6 keep their
  first-written criterion text, each gained a dated `weakened` entry (reasons name F1/F9); 0.5's jsdom
  decision pinned the same way; storage's reference and AGENTS.md's disclaimer line now say "will be
  enforced (step 0.5/0.6)" instead of present tense (F8). `npm run check` -> `Tests 17 passed (17)`.
- Merge routine changed at the user's request (this session): session-end step 9 + AGENTS.md now say the
  agent asks "okay to merge?" once CI is green and squash-merges on the yes. First session applying it: this one.
- Review items still open: F7 (no-network proxy — CSP upgrade proposed), F10 (A-01's VAS half).
  F1/F8/F9 were closed today; F2/F3/F5 closed with H1; F4/F6 fixed earlier.
- Stack and constraints unchanged (Vite+React+TS+Vitest, static hosting, device-local data): `docs/adr/0001`;
  remote and protection: `docs/adr/0002`.

## Next step

- Step 0.2 (rule table with sources) can now pass honestly — its evidence wiring is re-tiered (F1). It runs
  once the authors bring the sources into `docs/medical/rule-table.md`; the H1 pre-commit rule will refuse
  any deciding row without a real Quelle.
- If sources aren't in yet: step 0.4 (scheduler as pure function, tier 1) is unblocked and needs nothing
  from the user.

## Waiting for the user

- The two authors pull the sources for the NRS scale and the NRS > 3 threshold into `docs/medical/rule-table.md`.
- A-01 says "kombinierte VAS und NRS" but the frozen storage field list holds only `nrs`: one combined value,
  or a second value to store? This settles step 0.5's schema (review F10).
- The default reminder interval is 60 min — a placeholder, not a medical number; confirm with a physician when
  reachable.
- jsdom + @testing-library/react will be added as devDependencies when 0.5/0.6 run (free, npm-only) — pinned
  decision, no action needed, noted so the installs don't surprise.

## State at session start (measured by tools/not-vibing/session-start.mjs)

- CI: latest run on main success (2026-12-16, id 49878426132); local main was 0 commit(s) ahead of it
- git: main was 0 commit(s) ahead of origin; no release tags exist yet
- Outside review: last 2026-12-16; 0 active weeks without one
