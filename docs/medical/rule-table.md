# Regel-Tabelle

The only source for medical numbers and patient-facing wording besides `SPEC.md` (AGENTS.md
"Never"). Every medical line names a concrete source. Lines marked **offen** are step 0.2's
work; until they carry a source they are tier 3 and decide nothing.

| # | Regel / Wert | Text oder Zahl | Quelle | Status |
|---|--------------|----------------|--------|--------|
| R1 | Schmerzskala | NRS 0–10 ("Kein Schmerz" … "Stärkster vorstellbarer Schmerz"), kombiniert mit VAS | SPEC.md A-01 (Vorgabe); Skala-Literatur: offen | offen (Skalen-Quelle fehlt) |
| R2 | Bolus-Empfehlung | Empfehlung bei NRS > 3 ODER Schmerz beim Hüsteln ODER Schmerz bei tiefer Atmung | SPEC.md A-06 (Vorgabe); mündliche ärztliche Aussage (2026-12-16, vom Team diktiert — Name/Datum fehlt): Ziel NRS 2–3, Hüsteln und tiefe Atmung sollen möglich sein; schriftliche Bestätigung fehlt | offen (schriftliche Bestätigung der ärztlichen Aussage fehlt) |
| R3 | Frage Hüsteln | (Entwurf nötig, einfache Sprache) | offen | offen |
| R4 | Frage tiefe Atmung | (Entwurf nötig, einfache Sprache) | offen | offen |
| R5 | Hinweis auf jeder Empfehlungsseite | "Entscheidungshilfe, kein Ersatz für ärztliche Anweisungen" | SPEC.md §5 (Abgrenzung); Wortlaut vom Team zu bestätigen | Entwurf |
| R6 | Standard-Erinnerungsintervall | 60 Minuten | keine — Platzhalter, bewusst keine medizinische Zahl | offen (ärztlich zu bestätigen) |

Physician note of 2026-12-16 (dictated by the team; not yet written by the physician):
the ward goal is that patients sit at NRS 2–3 and can hüsteln and take a deep breath. That
agrees with R2's three triggers and motivates them, but a verbal, unnamed statement is not a
citable source: R2 stays **offen** until the team records the physician's name and date with a
written line of their own, or quotes a guideline/textbook passage (step 0.2, review F1).

Not in this table on purpose: A-05, A-08, A-09, A-10 — no thresholds exist yet, so nothing
may be built for them (AGENTS.md, Medical context).
