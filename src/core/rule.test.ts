import { describe, expect, it } from "vitest";
import { buildEntry, recommendsBolus } from "./rule";

// Reference test for the decision rule (step 0.1). Every case names its SPEC
// row. Source: SPEC.md §4, Erfüllungskriterien A-01 and A-06.
// A-06 verbatim: "Eine Empfehlung zur Bolusgabe erfolgt bei NRS > 3 oder bei
// Schmerzen beim Hüsteln oder bei tiefer Atmung."

// Values standing in for "NRS > 3" being false / true in the combination cases.
// 2 and 5 are mid-range choices; the boundary pair 3 and 4 is tested separately.
const LOW = 2;
const HIGH = 5;

describe("SPEC A-06: all eight combinations of (NRS > 3, coughPain, deepBreathPain)", () => {
  // A-06 row, case 1 of 8: no trigger -> no recommendation.
  it("NRS low, no cough pain, no deep-breath pain -> no recommendation", () => {
    expect(
      recommendsBolus({ nrs: LOW, coughPain: false, deepBreathPain: false })
    ).toBe(false);
  });

  // A-06 row, case 2 of 8: "oder bei tiefer Atmung" alone triggers.
  it("NRS low, no cough pain, deep-breath pain -> recommendation", () => {
    expect(
      recommendsBolus({ nrs: LOW, coughPain: false, deepBreathPain: true })
    ).toBe(true);
  });

  // A-06 row, case 3 of 8: "oder bei Schmerzen beim Hüsteln" alone triggers.
  it("NRS low, cough pain, no deep-breath pain -> recommendation", () => {
    expect(
      recommendsBolus({ nrs: LOW, coughPain: true, deepBreathPain: false })
    ).toBe(true);
  });

  // A-06 row, case 4 of 8: both pain questions yes, NRS low.
  it("NRS low, cough pain, deep-breath pain -> recommendation", () => {
    expect(
      recommendsBolus({ nrs: LOW, coughPain: true, deepBreathPain: true })
    ).toBe(true);
  });

  // A-06 row, case 5 of 8: "bei NRS > 3" alone triggers.
  it("NRS high, no cough pain, no deep-breath pain -> recommendation", () => {
    expect(
      recommendsBolus({ nrs: HIGH, coughPain: false, deepBreathPain: false })
    ).toBe(true);
  });

  // A-06 row, case 6 of 8: NRS high plus deep-breath pain.
  it("NRS high, no cough pain, deep-breath pain -> recommendation", () => {
    expect(
      recommendsBolus({ nrs: HIGH, coughPain: false, deepBreathPain: true })
    ).toBe(true);
  });

  // A-06 row, case 7 of 8: NRS high plus cough pain.
  it("NRS high, cough pain, no deep-breath pain -> recommendation", () => {
    expect(
      recommendsBolus({ nrs: HIGH, coughPain: true, deepBreathPain: false })
    ).toBe(true);
  });

  // A-06 row, case 8 of 8: all three triggers yes.
  it("NRS high, cough pain, deep-breath pain -> recommendation", () => {
    expect(
      recommendsBolus({ nrs: HIGH, coughPain: true, deepBreathPain: true })
    ).toBe(true);
  });
});

describe("SPEC A-06: the NRS > 3 boundary", () => {
  // A-06 row: "> 3" is strict, so 3 itself does not trigger.
  it("NRS 3, no cough pain, no deep-breath pain -> no recommendation", () => {
    expect(
      recommendsBolus({ nrs: 3, coughPain: false, deepBreathPain: false })
    ).toBe(false);
  });

  // A-06 row: the first value above the threshold triggers.
  it("NRS 4, no cough pain, no deep-breath pain -> recommendation", () => {
    expect(
      recommendsBolus({ nrs: 4, coughPain: false, deepBreathPain: false })
    ).toBe(true);
  });
});

describe("SPEC A-01: the entered NRS value is kept", () => {
  // A-01 row, Erfüllungskriterium: "Bei NRS 8 wird der Wert 8 für den
  // aktuellen Zeitpunkt gespeichert." The rule builds the entry unchanged;
  // persisting it is the storage component (step 0.5).
  it("NRS 8 -> entry keeps the value 8 (and A-06 recommends, since 8 > 3)", () => {
    const entry = buildEntry({
      nrs: 8,
      coughPain: false,
      deepBreathPain: false,
    });
    expect(entry.nrs).toBe(8);
    expect(entry.recommended).toBe(true);
  });
});
