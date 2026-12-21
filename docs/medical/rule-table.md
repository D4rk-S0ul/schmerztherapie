# Regel-Tabelle

The only source for medical numbers and patient-facing wording besides `SPEC.md` (AGENTS.md
"Never"). Every medical line names a concrete source. Lines marked **offen** are step 0.2's
work; until they carry a source they are tier 3 and decide nothing.

| # | Regel / Wert | Text oder Zahl | Quelle | Status |
|---|--------------|----------------|--------|--------|
| R1 | Schmerzskala | Frage: "Wie stark sind Ihre Schmerzen gerade jetzt?" — eine gemeinsame Eingabe (Team-Diktat 2026-12-16, F10 geklärt): Slider 0–10, Hintergrund grün→rot (VAS), ein gespeicherter Wert; Anker "Kein Schmerz" (0) … "Stärkster vorstellbarer Schmerz" (10) | SPEC.md A-01 (Vorgabe); Skala-Literatur: offen | offen (Skalen-Quelle fehlt) |
| R2 | Bolus-Empfehlung | Empfehlung bei NRS > 3 ODER Schmerz beim Hüsteln ODER Schmerz bei tiefer Atmung | SPEC.md A-06 (Vorgabe); mündliche ärztliche Aussage (2026-12-16, vom Team diktiert — Name/Datum fehlt): Ziel NRS 2–3, Hüsteln und tiefe Atmung sollen möglich sein; schriftliche Bestätigung fehlt | offen (schriftliche Bestätigung der ärztlichen Aussage fehlt) |
| R3 | Frage Hüsteln | "Können Sie gerade husten?" (Ja/Nein) — die Frage fragt nach dem Können, NICHT nach Schmerz (Team-Diktat 2026-12-16). Gespeichert: das Können wie geantwortet; kein Schmerz-Wert wird daraus abgeleitet. Wort-Entwurf; SPEC-Begriff: "Hüsteln" | SPEC.md A-02 (Vorgabe); Team-Diktat 2026-12-16 (mündlich) | Entwurf (Wortlaut vom Team zu bestätigen) |
| R4 | Frage tiefe Atmung | "Können Sie gerade tief einatmen?" (Ja/Nein) — Können, nicht Schmerz (Team-Diktat 2026-12-16). Gespeichert: das Können wie geantwortet; kein abgeleiteter Schmerz-Wert. | SPEC.md A-03 (Vorgabe); Team-Diktat 2026-12-16 (mündlich) | Entwurf (Wortlaut vom Team zu bestätigen) |
| R5 | Hinweis auf jeder Empfehlungsseite | "Entscheidungshilfe, kein Ersatz für ärztliche Anweisungen" | SPEC.md §5 (Abgrenzung); Wortlaut vom Team zu bestätigen | Entwurf |
| R6 | Standard-Erinnerungsintervall | 60 Minuten | keine — Platzhalter, bewusst keine medizinische Zahl | offen (ärztlich zu bestätigen) |

Physician note of 2026-12-16 (dictated by the team; not yet written by the physician):
the ward goal is that patients sit at NRS 2–3 and can hüsteln and take a deep breath. That
agrees with R2's three triggers and motivates them, but a verbal, unnamed statement is not a
citable source: R2 stays **offen** until the team records the physician's name and date with a
written line of their own, or quotes a guideline/textbook passage (step 0.2, review F1).

Team dictate of 2026-12-16 (the three capture questions, verbal, tier 3): question 1 is one
combined VAS/NRS input — a 0–10 slider on a green→red background, one stored value (closes
F10); questions 2 and 3 ask whether the patient **can** hüsteln / breathe deeply, not whether
it hurts, and the app stores that answer as given — it derives no pain value from it.
Consequence awaiting the team's written verdict: with possibility stored, R2's two non-NRS
triggers fire on "Nein" (cannot), and the stored entry's fields become possibility fields
(e.g. coughPossible/deepBreathPossible in place of coughPain/deepBreathPain). Until that
verdict is written here, this changes no SPEC text and decides nothing; step 0.5's criterion
gets its dated rewrite only after it.

Verdict written 2026-12-21 (given by the team in session): yes — "Nein" on Q2/Q3 fires R2's
two non-NRS triggers, and the stored entry's fields are coughPossible/deepBreathPossible in
place of coughPain/deepBreathPain. This settles the storage schema (step 0.5 runs on it).
It changes no SPEC text and flips no row's Status here: R2 still waits for the physician's
written anchor, R3/R4 still wait for the wording confirmation.

Not in this table on purpose: A-05, A-08, A-09, A-10 — no thresholds exist yet, so nothing
may be built for them (AGENTS.md, Medical context).
