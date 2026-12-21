// Storage for the anamnesis entries (component: storage, kind: bounded; step 0.5).
// The bound (steps.json storage.truth): entries persist on the device only and hold
// exactly {timestamp, nrs, coughPossible, deepBreathPossible, recommended} — nothing
// identifying, nothing more. The field set is the team's written verdict of 2026-12-21
// (docs/medical/rule-table.md): the capture questions ask possibility, so the stored
// fields are possibility fields.
// Device-local means localStorage: this module is the only place in src/ that touches
// it — access stays behind the storage interface (step 0.5's F9 pinning) and src/core
// stays pure. No network: tests/no-network.test.ts guards src/.

/** The one storage key this module reads and writes — a fixed constant, pinned by the test. */
export const ENTRIES_KEY = "schmerz-anamnese-entries";

/**
 * A stored anamnesis entry. No field is free text: every value is a number or a
 * boolean, so nothing identifying can ride along with an entry (the storage bound,
 * the DSGVO pseudonymity reading). Field set: team verdict 2026-12-21.
 */
export interface StoredEntry {
  /** Unix time in milliseconds — when the anamnesis was recorded. */
  timestamp: number;
  /** Current pain intensity on the NRS (0-10), kept unchanged (SPEC A-01). */
  nrs: number;
  /** "Können Sie gerade husten?" — stored as answered (rule-table R3), no pain derived. */
  coughPossible: boolean;
  /** "Können Sie gerade tief einatmen?" — stored as answered (rule-table R4). */
  deepBreathPossible: boolean;
  /** The recommendation shown to the patient (SPEC A-07) — computed by the decision rule, stored as given. */
  recommended: boolean;
}

/** The schema's field names, in order — the only fields parseEntry accepts. */
const FIELDS = ["timestamp", "nrs", "coughPossible", "deepBreathPossible", "recommended"] as const;

function refuse(why: string): never {
  throw new Error(`storage: entry refused — ${why}`);
}

/**
 * Parses one untrusted payload (JSON from the device) into a StoredEntry or refuses
 * it. Refuses anything outside the schema: any field beyond the five (a payload may
 * carry no extra field, however harmless-looking), missing fields, wrong types.
 * Throws rather than repairs — a silently fixed entry is a wrong entry.
 */
export function parseEntry(payload: unknown): StoredEntry {
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    refuse("payload is not an object");
  }
  const record = payload as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    if (!(FIELDS as readonly string[]).includes(key)) refuse(`field outside the schema: ${key}`);
  }
  for (const field of FIELDS) {
    if (!(field in record)) refuse(`missing field: ${field}`);
  }
  const { timestamp, nrs, coughPossible, deepBreathPossible, recommended } = record;
  if (typeof timestamp !== "number" || !Number.isFinite(timestamp)) refuse("timestamp is not a finite number");
  if (typeof nrs !== "number" || !Number.isFinite(nrs)) refuse("nrs is not a finite number");
  if (typeof coughPossible !== "boolean") refuse("coughPossible is not a boolean");
  if (typeof deepBreathPossible !== "boolean") refuse("deepBreathPossible is not a boolean");
  if (typeof recommended !== "boolean") refuse("recommended is not a boolean");
  return { timestamp, nrs, coughPossible, deepBreathPossible, recommended };
}

function parseStored(raw: string): unknown {
  try {
    return JSON.parse(raw);
  } catch {
    refuse("stored payload is not valid JSON");
  }
}

function loadFrom(storage: Storage): StoredEntry[] {
  const raw = storage.getItem(ENTRIES_KEY);
  if (raw === null) return [];
  const parsed = parseStored(raw);
  if (!Array.isArray(parsed)) refuse("stored payload is not a list of entries");
  return parsed.map(parseEntry);
}

/**
 * The storage interface (step 0.5: "round-trips one entry through the storage
 * interface"). The device's Storage is injected — whoever holds the device decides
 * HOW entries persist; the schema bound is decided in this module and nowhere else.
 */
export interface EntryStore {
  /** All stored entries, oldest first; empty when nothing is stored yet. */
  load(): StoredEntry[];
  /** Appends one entry to the stored list. Refuses an entry outside the schema. */
  save(entry: StoredEntry): void;
}

/** The device-local implementation: localStorage behind the interface. */
export function createEntryStore(storage: Storage): EntryStore {
  return {
    load: () => loadFrom(storage),
    save: (entry: StoredEntry) => {
      const entries = loadFrom(storage);
      entries.push(parseEntry(entry));
      storage.setItem(ENTRIES_KEY, JSON.stringify(entries));
    },
  };
}