# Status

Last session: 2026-12-16 (setup).

## Where we stand

- The Not Vibing setup is in: AGENTS.md, steps.json (6 components, stage-0 steps 0.1–0.6
  with criteria written before any code exists), hooks, CI. No app code yet.
- Decisions fixed in the interview: web app (Vite+React+TS+Vitest), static hosting
  (GitHub Pages planned), data device-local and pseudonymous, zero running cost, agents:
  OpenCode. See `docs/adr/0001-static-web-app-device-local-data.md`.
- No physician referee yet (team are medical students; literature is the reference for now,
  a Schmerztherapeut contact likely later). Tier-3 until sources or a referee agree.
- Stage 0: nothing built yet — all six steps `pass: false`.

## Next step

- Step 0.1 (decision-rule): encode SPEC A-06 as `src/core/rule.test.ts` per the criterion in
  `steps.json`, then implement `src/core/rule.ts` until green.

## Waiting for the user

- Create the GitHub remote (free; public = free CI + branch protection) and push.
- Step 0.2 needs the two authors to pull the sources for the NRS scale and the NRS > 3
  threshold into `docs/medical/rule-table.md`.
- The default reminder interval is 60 min — a placeholder, not a medical number; confirm
  with a physician when reachable.
