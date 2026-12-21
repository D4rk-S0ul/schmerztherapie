// @vitest-environment jsdom
// Step 0.5 (component: storage, kind: bounded). Tier 1 evidence: the schema test is
// the reference for the storage bound (steps.json storage.proxyUntilThen) — the
// bound "exactly these fields, nothing identifying, nothing more" is asserted here
// directly. Field set: the team's written verdict of 2026-12-21
// (docs/medical/rule-table.md). jsdom per file (0.5's F9 pinning): the default
// environment stays node; localStorage is touched only behind the storage interface
// in src/storage.ts. Paths are repo-relative, run from the repo root like
// tests/no-network.test.ts does.
import { readFileSync } from "node:fs";

import { beforeEach, describe, expect, it } from "vitest";

import { createEntryStore, ENTRIES_KEY, parseEntry, type StoredEntry } from "./storage";

const VALID: StoredEntry = {
  timestamp: 1_768_953_600_000,
  nrs: 5,
  coughPossible: true,
  deepBreathPossible: true,
  recommended: true,
};

beforeEach(() => localStorage.clear());

describe("storage interface round-trip", () => {
  it("round-trips one entry and writes exactly the one fixed key", () => {
    const store = createEntryStore(localStorage);
    expect(store.load()).toEqual([]);
    store.save(VALID);
    expect(store.load()).toEqual([VALID]);
    expect(localStorage.length).toBe(1);
    expect(localStorage.key(0)).toBe(ENTRIES_KEY);
  });

  it("keeps entries in the order they were stored", () => {
    const store = createEntryStore(localStorage);
    store.save({ ...VALID, timestamp: 1, recommended: false });
    store.save({ ...VALID, timestamp: 2 });
    expect(store.load().map((entry) => entry.timestamp)).toEqual([1, 2]);
  });

  it("pins the storage key as a fixed constant", () => {
    expect(ENTRIES_KEY).toBe("schmerz-anamnese-entries");
  });
});

describe("the schema refuses anything outside the five settled fields", () => {
  it("refuses a payload carrying a field outside the schema", () => {
    expect(() => parseEntry({ ...VALID, name: "Hans" })).toThrow(/outside the schema/);
    expect(() => parseEntry({ ...VALID, note: "Meine Schmerzen" })).toThrow(/outside the schema/);
  });

  it("refuses a payload missing a field", () => {
    expect(() =>
      parseEntry({ nrs: 5, coughPossible: true, deepBreathPossible: true, recommended: true }),
    ).toThrow(/missing field: timestamp/);
  });

  it("refuses wrong types — no free text gets in", () => {
    expect(() => parseEntry({ ...VALID, nrs: "5" })).toThrow(/finite number/);
    expect(() => parseEntry({ ...VALID, timestamp: null })).toThrow(/finite number/);
    expect(() => parseEntry({ ...VALID, coughPossible: "ja" })).toThrow(/boolean/);
  });

  it("refuses payloads that are not objects", () => {
    expect(() => parseEntry(null)).toThrow(/not an object/);
    expect(() => parseEntry("text")).toThrow(/not an object/);
    expect(() => parseEntry([VALID])).toThrow(/not an object/);
  });

  it("refuses a stored payload outside the schema when loading", () => {
    localStorage.setItem(ENTRIES_KEY, JSON.stringify([{ ...VALID, name: "Hans" }]));
    expect(() => createEntryStore(localStorage).load()).toThrow(/outside the schema/);
  });
});

describe("the StoredEntry type holds no free-text field", () => {
  it("every member is a number or a boolean — exactly the five settled fields", () => {
    const source = readFileSync("src/storage.ts", "utf8");
    const block = source.match(/export interface StoredEntry \{([\s\S]*?)\n\}/);
    if (!block) throw new Error("src/storage.ts has no 'export interface StoredEntry' block");
    const members = [...block[1].matchAll(/^\s*(\w+):\s*(\w+);/gm)].map((m) => `${m[1]}:${m[2]}`);
    expect(members).toEqual([
      "timestamp:number",
      "nrs:number",
      "coughPossible:boolean",
      "deepBreathPossible:boolean",
      "recommended:boolean",
    ]);
  });
});