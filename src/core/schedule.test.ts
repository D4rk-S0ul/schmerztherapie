import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  DEFAULT_INTERVAL_MINUTES,
  isDue,
  missedDueTimes,
  nextDue,
} from "./schedule";

// Reference test for the scheduler (step 0.4). SPEC A-04 Erfüllungskriterium:
// "Der Patient erhält eine Benachrichtigung, wenn eine Schmerzanamnese fällig
// ist." Fake timers drive the clock; the functions under test stay pure —
// they take the times and return times (src/core boundary rule).

const LAST_ENTRY = Date.parse("2026-12-16T08:00:00Z");
const MIN = 60_000;

beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(LAST_ENTRY);
});

afterEach(() => {
  vi.useRealTimers();
});

describe("SPEC A-04: due exactly at last + interval", () => {
  // A-04 row: the moment of the last entry starts a fresh interval -> not due.
  it("is not due at the time of the last entry", () => {
    expect(isDue(LAST_ENTRY, Date.now())).toBe(false);
  });

  // A-04 row, step 0.4 criterion case "not due one minute earlier".
  it("is not due one minute before last + interval", () => {
    vi.advanceTimersByTime((DEFAULT_INTERVAL_MINUTES - 1) * MIN);
    expect(isDue(LAST_ENTRY, Date.now())).toBe(false);
  });

  // A-04 row, step 0.4 criterion case "due exactly at last+interval".
  it("is due exactly at last + interval", () => {
    vi.advanceTimersByTime(DEFAULT_INTERVAL_MINUTES * MIN);
    expect(Date.now()).toBe(LAST_ENTRY + DEFAULT_INTERVAL_MINUTES * MIN);
    expect(isDue(LAST_ENTRY, Date.now())).toBe(true);
    expect(nextDue(LAST_ENTRY)).toBe(LAST_ENTRY + DEFAULT_INTERVAL_MINUTES * MIN);
  });
});

describe("SPEC A-04: the skipped intervals are all overdue", () => {
  // A-04 row: after three whole intervals without an entry, three due times
  // have passed — step 0.4 criterion case "overdue list after skipped intervals".
  it("lists the three skipped due times, oldest first", () => {
    vi.advanceTimersByTime(3 * DEFAULT_INTERVAL_MINUTES * MIN);
    expect(missedDueTimes(LAST_ENTRY, Date.now())).toEqual([
      LAST_ENTRY + 1 * DEFAULT_INTERVAL_MINUTES * MIN,
      LAST_ENTRY + 2 * DEFAULT_INTERVAL_MINUTES * MIN,
      LAST_ENTRY + 3 * DEFAULT_INTERVAL_MINUTES * MIN,
    ]);
  });

  // A-04 row: before the first due time there is nothing overdue.
  it("lists nothing while not yet due", () => {
    vi.advanceTimersByTime((DEFAULT_INTERVAL_MINUTES - 1) * MIN);
    expect(missedDueTimes(LAST_ENTRY, Date.now())).toEqual([]);
  });
});

describe("docs/medical/rule-table.md R6: the default interval is one named constant", () => {
  // R6 row: 60 minutes, "Platzhalter, bewusst keine medizinische Zahl" —
  // unconfirmed, medical number; nothing here may treat it as validated.
  it("DEFAULT_INTERVAL_MINUTES is 60", () => {
    expect(DEFAULT_INTERVAL_MINUTES).toBe(60);
  });

  // R6 row: the default is the constant itself, and an explicit interval is honoured.
  it("the functions default to the constant and accept an explicit interval", () => {
    expect(nextDue(LAST_ENTRY)).toBe(
      nextDue(LAST_ENTRY, DEFAULT_INTERVAL_MINUTES),
    );
    expect(nextDue(LAST_ENTRY, 90)).toBe(LAST_ENTRY + 90 * MIN);
  });
});
