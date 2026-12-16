// @vitest-environment jsdom
// Step 0.6 (component: disclaimer, kind: specified). Tier 1 evidence: the contract
// text of SPEC §5 / rule-table R5 is the truth source and is asserted here directly.
// Mechanism pinned by review F9 (0.6's weakened entry): this test reads the Markdown
// with readFileSync — a different mechanism than the app's `?raw` import — so it
// compares the rendered screen against the truth source instead of a shared copy,
// and a retyped string in src/ fails (last test). Paths are repo-relative, run from
// the repo root like tests/no-network.test.ts does (import.meta.url is not a file:
// URL under the jsdom environment).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { ResultScreen } from "./ResultScreen";

afterEach(cleanup);

/** R5's Wortlaut, extracted straight from the truth source (not through src/). */
function disclaimerFromRuleTable(): string {
  const row = readFileSync("docs/medical/rule-table.md", "utf8")
    .split("\n")
    .find((line) => line.split("|")[1]?.trim() === "R5");
  if (!row) throw new Error("rule-table.md has no row R5");
  const quoted = row.match(/"([^"]+)"/);
  if (!quoted) throw new Error('rule-table.md R5 carries no quoted "Text oder Zahl"');
  return quoted[1];
}

const DISCLAIMER = disclaimerFromRuleTable();

function sourceFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const file = join(dir, name);
    if (statSync(file).isDirectory()) sourceFiles(file, out);
    else if (/\.tsx?$/.test(name)) out.push(file);
  }
  return out;
}

describe("result screen (SPEC A-07 + §5, rule-table R5)", () => {
  it("shows the recommendation Ja and the exact R5 disclaimer", () => {
    const { container } = render(
      <ResultScreen entry={{ nrs: 5, coughPain: false, deepBreathPain: false }} />,
    );
    expect(container.textContent).toContain("Ja");
    expect(container.textContent).toContain(DISCLAIMER);
  });

  it("shows Nein — still with the disclaimer — when no bolus is recommended", () => {
    const { container } = render(
      <ResultScreen entry={{ nrs: 2, coughPain: false, deepBreathPain: false }} />,
    );
    expect(container.textContent).toContain("Nein");
    expect(container.textContent).toContain(DISCLAIMER);
  });

  it("shows the recommendation even when a yes/no trigger fires", () => {
    const { container } = render(
      <ResultScreen entry={{ nrs: 1, coughPain: true, deepBreathPain: false }} />,
    );
    expect(container.textContent).toContain("Ja");
  });

  it("keeps rule-table.md the only copy of the disclaimer in the repo", () => {
    const srcFiles = sourceFiles("src");
    expect(srcFiles.length).toBeGreaterThan(0);
    for (const file of srcFiles) {
      expect(readFileSync(file, "utf8")).not.toContain(DISCLAIMER);
    }
  });
});
