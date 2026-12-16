# App für individualisierte Schmerztherapie

Read `STATUS.md` first (where we stand, the next step). Steps and their evidence: `steps.json`.
`SPEC.md` is the user's requirements document: agents change it only when explicitly asked.

## Mission

A web app that prompts postoperative patients with a pain catheter at intervals to record
their pain (NRS, pain on coughing, pain on deep breathing) and then shows a bolus
recommendation as a decision aid. Users: patients on a ward, set up by medical staff.
Hard constraints: zero running cost (static hosting, free tiers only), pain data never
leaves the device, DSGVO mindset throughout. Medical content is decided by the team (medical
students) against sources — never invented by an agent.

## Commands

- install: `npm install` (its `prepare` script sets `core.hooksPath`; on a fresh clone
  before the first install: `git config core.hooksPath .githooks`)
- typecheck: `npm run typecheck` (under 30 s)
- test one file: `npx vitest run src/<path>.test.ts`
- all checks: `npm run check` (typecheck + vitest; CI runs it on pull requests and `main`;
  locally `node tools/not-vibing/full-check.mjs` runs it and records the commit it passed on)
- run app: `npm run dev` · production build: `npm run build`

## How we work

- One step per session. The step's acceptance criterion is written in `steps.json` before any
  result is seen. A step passes only on that criterion as first written; a weakened criterion
  is recorded with its date and reason, never edited away.
- Every claim names its evidence and its tier: 1 = the truth source itself, 2 = a proxy shown
  to agree with it, 3 = a proxy never checked against it. A tier-3 number may describe, never
  decide: it can't pass a step or justify a choice.
- Report checks as the command and its output, not as "tests pass".
- A known defect becomes a probe test that is expected to fail, before any fix.
- A mistake that needs a note a second time gets a hook, script or test; the note then only
  points to it.
- A bigger bet is a spike: throwaway code, one number against a kill line fixed beforehand.
- Work on a branch; push it and open a draft pull request, which runs CI. At session end the
  agent asks the user once, "okay to merge?", and on the yes marks the PR ready and
  squash-merges it (session-end skill, step 9). `main` changes only through that merge.
- One home per fact: `STATUS.md` (where we stand, rewritten each session), `steps.json`
  (steps), `docs/adr/` (only decisions that would surprise a newcomer), git (history).
  No other plan, parked or notes files.
- Session routine: `.claude/skills/*/SKILL.md` (plain Markdown, any agent can follow them):
  session-start, session-end, finding, stage.

## Never

- Pain or health data leaving the device: no analytics, no external requests carrying user
  data, no external fonts or CDN links (loading them is itself personal data). Enforced by
  the network-scan test `tests/no-network.test.ts`, run pre-commit and in CI — so it binds
  the shell too, not only the edit tools.
- No medical threshold, rule or recommendation wording invented by an agent: only `SPEC.md`
  and `docs/medical/rule-table.md` (every medical line carrying a source) define the decision
  rule. Reason: the team are medical students, no physician referee yet — a plausible wrong
  threshold is this project's worst failure mode.
- No real patient data before the DSGVO/ethics question is settled: test data is synthetic
  and lives only in `tests/fixtures/`. Reason: an open spec point; one real record would end
  the ward story. Prose for now — a fixture audit has no mechanism yet.
- Money: nothing paid, ever, without the user's explicit okay before any account signup,
  deploy or quota spend. Static GitHub Pages only. Reason: the project's hard constraint.
- The app never speaks as a diagnosis or dosing order: the recommendation screen always
  carries the disclaimer wording ("Entscheidungshilfe, kein Ersatz für ärztliche
  Anweisungen"). A UI text test will enforce it once step 0.6 builds it — until then this
  line is prose, not enforcement.

## Medical context

- Decision rule per SPEC A-06: bolus recommended if NRS > 3 OR pain on coughing OR pain on
  deep breathing. Tests encode that table, never a re-interpretation of it.
- Patient-facing language: German, simple (A1 level); code and comments in English.
- A-05, A-08, A-09, A-10 have no thresholds yet: build nothing for them until a number with
  a source sits in `docs/medical/rule-table.md`.

## Pitfalls

- (empty — a mistake recurring a second time gets a mechanism and lands here only until it)
