# Regel-Tabelle

The only source for medical numbers and patient-facing wording besides `SPEC.md` (AGENTS.md
"Never"). Every medical line names a concrete source. Lines marked **offen** are step 0.2's
work; until they carry a source they are tier 3 and decide nothing.

| # | Regel / Wert | Text oder Zahl | Quelle | Status |
|---|--------------|----------------|--------|--------|
| R1 | Schmerzskala | NRS 0–10 ("Kein Schmerz" … "Stärkster vorstellbarer Schmerz"), kombiniert mit VAS | SPEC.md A-01 (Vorgabe); Skala-Literatur: offen | offen (Skalen-Quelle fehlt) |
| R2 | Bolus-Empfehlung | Empfehlung bei NRS > 3 ODER Schmerz beim Hüsteln ODER Schmerz bei tiefer Atmung | SPEC.md A-06 (Vorgabe); medizinische Validität: offen | offen (Schwellen-Quelle fehlt) |
| R3 | Frage Hüsteln | (Entwurf nötig, einfache Sprache) | offen | offen |
| R4 | Frage tiefe Atmung | (Entwurf nötig, einfache Sprache) | offen | offen |
| R5 | Hinweis auf jeder Empfehlungsseite | "Entscheidungshilfe, kein Ersatz für ärztliche Anweisungen" | SPEC.md §5 (Abgrenzung); Wortlaut vom Team zu bestätigen | Entwurf |
| R6 | Standard-Erinnerungsintervall | 60 Minuten | keine — Platzhalter, bewusst keine medizinische Zahl | offen (ärztlich zu bestätigen) |

Not in this table on purpose: A-05, A-08, A-09, A-10 — no thresholds exist yet, so nothing
may be built for them (AGENTS.md, Medical context).
