// Scheduler for the regular anamnesis reminder (component: reminder, SPEC A-04).
// SPEC A-04 Erfüllungskriterium: "Der Patient erhält eine Benachrichtigung, wenn
// eine Schmerzanamnese fällig ist." This file decides only WHEN it is due —
// numbers in, numbers out, no browser API (src/core boundary rule in
// tools/not-vibing/config.json). The notification itself sits behind the one
// interface ReminderNotifier in src/reminder/notifier.ts, outside src/core.

/**
 * Default reminder interval in minutes — one named constant, per step 0.4.
 * Unconfirmed, medical number: docs/medical/rule-table.md R6 lists it as
 * "keine — Platzhalter, bewusst keine medizinische Zahl", ärztlich zu bestätigen.
 * No code may treat 60 as validated before R6 carries a confirmed source.
 */
export const DEFAULT_INTERVAL_MINUTES = 60;

const MS_PER_MINUTE = 60_000;

/** SPEC A-04: the next anamnesis is due exactly one interval after the last entry. */
export function nextDue(
  lastEntryTime: number,
  intervalMinutes: number = DEFAULT_INTERVAL_MINUTES,
): number {
  return lastEntryTime + intervalMinutes * MS_PER_MINUTE;
}

/** Due at `now` exactly from last + interval onward — not one millisecond earlier. */
export function isDue(
  lastEntryTime: number,
  now: number,
  intervalMinutes: number = DEFAULT_INTERVAL_MINUTES,
): boolean {
  return now >= nextDue(lastEntryTime, intervalMinutes);
}

/**
 * The due times the patient has already passed without an entry, oldest first:
 * last+interval, last+2·interval, … up to and including `now`. Empty while not
 * yet due. SPEC A-04: each entry here was a notification the patient should
 * have received; the UI half (being noticed) is measured as capture-ui.
 */
export function missedDueTimes(
  lastEntryTime: number,
  now: number,
  intervalMinutes: number = DEFAULT_INTERVAL_MINUTES,
): number[] {
  const step = intervalMinutes * MS_PER_MINUTE;
  const times: number[] = [];
  for (let t = nextDue(lastEntryTime, intervalMinutes); t <= now; t += step) {
    times.push(t);
  }
  return times;
}
