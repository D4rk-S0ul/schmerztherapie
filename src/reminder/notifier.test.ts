import { describe, expect, it } from "vitest";
import { notifyIfDue, type ReminderNotifier } from "./notifier";

// Step 0.4: SPEC A-04's "erhält eine Benachrichtigung" is reached only through
// the ReminderNotifier interface — this fake notifier is the proof that the
// call sits behind exactly one seam (the browser wiring attaches to it later).

const LAST_ENTRY = Date.parse("2026-12-16T08:00:00Z");
const INTERVAL = 60 * 60_000; // the R6 default, in ms

function recordingNotifier(): ReminderNotifier & { dueTimes: number[] } {
  const dueTimes: number[] = [];
  return { dueTimes, notifyDue: (t: number) => void dueTimes.push(t) };
}

describe("SPEC A-04 through the one interface", () => {
  it("speaks once, with the due time, exactly when due", () => {
    const notifier = recordingNotifier();
    expect(
      notifyIfDue(LAST_ENTRY, notifier, LAST_ENTRY + INTERVAL),
    ).toBe(true);
    expect(notifier.dueTimes).toEqual([LAST_ENTRY + INTERVAL]);
  });

  it("stays silent one minute before due", () => {
    const notifier = recordingNotifier();
    expect(
      notifyIfDue(LAST_ENTRY, notifier, LAST_ENTRY + INTERVAL - 60_000),
    ).toBe(false);
    expect(notifier.dueTimes).toEqual([]);
  });
});
