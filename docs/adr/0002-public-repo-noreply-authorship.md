# 0002 — Public repository, noreply commit authorship

Date: 2026-12-16. Status: accepted.

## Context

The remote was created today. The team's constraints: zero running cost (free CI minutes and
branch protection are what a public personal repo gives for free), and a DSGVO mindset that
extends to the people writing the code. The spec and the rule table name the two team members
and contain no patient data. The scaffold had committed under a placeholder email.

## Decision

The repository is public: `github.com/D4rk-S0ul/schmerztherapie`. It holds code, spec and
medical notes only — patient data never enters it (AGENTS.md "Never": test data is synthetic,
`tests/fixtures/` only). Commits are authored with the GitHub noreply address
(`83767949+D4rk-S0ul@users.noreply.github.com`), set repo-locally; the two commits pushed today
were re-authored from the placeholder before the first push.

## Consequences

- SPEC.md, the rule table and the team names are world-readable. That is intended, and it is
  reversible only with effort (forks, crawlers) — the patient-data rule in AGENTS.md is what
  makes publishing safe, so treat that rule as load-bearing for this decision too.
- Free CI and required-status-check branch protection on `main` without a paid plan.
- Commit attribution links to the GitHub account through the noreply address; personal email
  addresses stay out of the public history.
