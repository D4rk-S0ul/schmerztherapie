// The one interface through which a reminder is spoken (step 0.4 criterion:
// "the notification call sits behind one interface outside src/core").
// src/core/schedule.ts decides WHEN an anamnesis is due (SPEC A-04); whoever
// implements this interface decides HOW it is spoken. The browser wiring
// (Notification API) joins the UI step — and the reminder's patient-facing
// text must first enter docs/medical/rule-table.md, so no wording lives here.

import { DEFAULT_INTERVAL_MINUTES, isDue, nextDue } from "../core/schedule";

export interface ReminderNotifier {
  /** Reached once per due anamnesis, with the time it became due (SPEC A-04). */
  notifyDue(dueTime: number): void;
}

/**
 * Checks the schedule at `now` and, if due, lets the notifier speak once.
 * Returns whether it did. `notifier` is the only way out of this module —
 * that is the seam the UI will later attach the browser notification to.
 */
export function notifyIfDue(
  lastEntryTime: number,
  notifier: ReminderNotifier,
  now: number = Date.now(),
  intervalMinutes: number = DEFAULT_INTERVAL_MINUTES,
): boolean {
  if (!isDue(lastEntryTime, now, intervalMinutes)) return false;
  notifier.notifyDue(nextDue(lastEntryTime, intervalMinutes));
  return true;
}
