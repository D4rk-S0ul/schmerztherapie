// The single point where src/ reads the medical wording in docs/medical/rule-table.md
// (component: disclaimer; step 0.6, mechanism pinned by review F9).
// The string itself exists once — in the Markdown — never copied into src/:
// src/recommendation.test.tsx scans this directory for copies. `?raw` is the Vite
// feature for inlining a file's text at build time (typed via "vite/client"); it adds
// no network request, so tests/no-network.test.ts stays satisfied.
// The test side reads the same file through node's readFileSync instead, so the render
// assertion compares the app against the truth source, not against this module.
import ruleTableMarkdown from "../../docs/medical/rule-table.md?raw";

/**
 * Returns the "Text oder Zahl" cell of table row `id`, outer quotes stripped.
 * Throws rather than fall back to a guess: a silently missing medical line is
 * AGENTS.md's worst failure mode.
 */
export function medicalText(id: string): string {
  for (const line of ruleTableMarkdown.split("\n")) {
    const cells = line.split("|").map((cell) => cell.trim());
    if (cells[1] === id) {
      const value = (cells[3] ?? "").replace(/^"(.*)"$/, "$1").trim();
      if (!value) throw new Error(`rule-table.md row ${id} has no usable "Text oder Zahl"`);
      return value;
    }
  }
  throw new Error(`rule-table.md has no row ${id}`);
}

/** R5: the disclaimer every recommendation screen carries (SPEC §5, Abgrenzung). */
export const DISCLAIMER = medicalText("R5");
