# 0001 — Static web app, data stays on the device

Date: 2026-12-16. Status: accepted.

## Context

Postoperative patients on a ward should be prompted at intervals to record pain (NRS, pain on
coughing, pain on deep breathing) and get a bolus recommendation as a decision aid. The team's
hard constraints: zero running cost; pain data is sensitive health data (DSGVO) and the
pseudonymity question is an open point of `SPEC.md`; the coding agents run against a free-tier
CI budget; the referee for medical correctness is literature, not yet a physician.

## Decision

Static web app: Vite + React + TypeScript, Vitest for tests, hosted as static files
(GitHub Pages planned — free). All Anamnese entries are stored on the device only
(localStorage behind one storage interface); no backend, no analytics, no external fonts or
CDN links. Staff see results at the bedside or via an export the patient generates.

## Consequences

- Zero running cost is structurally true: there is no server to pay for, and the
  network-scan test (`tests/no-network.test.ts`) keeps it that way.
- The DSGVO surface is the device plus the hosting of the code (no user data on it).
- Reminder reliability is the weak point: browser notifications are unreliable on iOS
  browsers. Revisit the platform choice (installable PWA vs. wrapper vs. native) as soon as
  a device decision for the ward exists — this is what would overturn this ADR.
- No cross-device view and no staff dashboard without a later, deliberate DSGVO step.
