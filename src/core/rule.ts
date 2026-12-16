// Decision rule for the bolus recommendation (component: decision-rule).
// Medical content: only the table from SPEC.md §4, encoded 1:1 —
// "Eine Empfehlung zur Bolusgabe erfolgt bei NRS > 3 oder bei Schmerzen beim
// Hüsteln oder bei tiefer Atmung." (SPEC A-06, Erfüllungskriterium.)
// Nothing here may add, drop or nudge a threshold: AGENTS.md "Never".

export interface PainEntryInput {
  /** Current pain intensity on the NRS (0-10), captured per SPEC A-01. */
  nrs: number;
  /** SPEC A-02: pain on coughing right now (Ja/Nein). */
  coughPain: boolean;
  /** SPEC A-03: pain on deep breathing right now (Ja/Nein). */
  deepBreathPain: boolean;
}

export interface PainEntry extends PainEntryInput {
  /** SPEC A-06/A-07: recommendation for a bolus (Ja = true, Nein = false). */
  recommended: boolean;
}

/** SPEC A-06 Erfüllungskriterium, verbatim: NRS > 3 OR pain on coughing OR pain on deep breathing. */
export function recommendsBolus(input: PainEntryInput): boolean {
  return input.nrs > 3 || input.coughPain || input.deepBreathPain;
}

/**
 * Builds the entry to store for the current point in time.
 * SPEC A-01 Erfüllungskriterium: the entered NRS value is kept unchanged
 * ("Bei NRS 8 wird der Wert 8 für den aktuellen Zeitpunkt gespeichert.").
 * Persisting it is the storage component's job (step 0.5), not this function's.
 */
export function buildEntry(input: PainEntryInput): PainEntry {
  return { ...input, recommended: recommendsBolus(input) };
}
