// The result screen after a completed Anamnese (SPEC A-07: the patient sees the
// recommendation Ja/Nein). Every such screen carries R5's disclaimer — AGENTS.md
// "Never": the app never speaks as a diagnosis or dosing order. The disclaimer is
// read from docs/medical/rule-table.md by src/medical/ruleTable.ts, so this screen
// cannot ship without it and no copy of the wording lives here.
import { buildEntry, type PainEntryInput } from "./core/rule";
import { DISCLAIMER } from "./medical/ruleTable";

export function ResultScreen({ entry }: { entry: PainEntryInput }) {
  const { recommended } = buildEntry(entry);
  return (
    <main>
      <h1>Empfehlung zur Bolusgabe</h1>
      <p>{recommended ? "Ja" : "Nein"}</p>
      <p>{DISCLAIMER}</p>
    </main>
  );
}
