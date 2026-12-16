// Git pre-commit check, called by .githooks/pre-commit. It catches commits made by any agent
// or by hand. Every commit: no CRLF, control byte or invisible character in a staged text
// file. Commits that touch code: the fast checks from config.json. CI runs the full suite.
import { execFileSync } from "node:child_process";
import { checkBoundaries, checkRuleTable, checkText, git, isDocsOnly, loadConfig, recordCheck, run } from "./lib.mjs";

// The file the never-rule "no medical threshold invented by an agent" guards on the editable
// half (review F3). The same check runs in CI (tests/rule-table.test.ts), so a skipped hook
// cannot hide a deciding rule-table row without a source.
const RULE_TABLE = "docs/medical/rule-table.md";

const config = loadConfig();
const staged = (git(["diff", "--cached", "--name-only", "--diff-filter=ACMR"]) || "")
  .split("\n")
  .filter(Boolean);
if (staged.length === 0) process.exit(0);

const problems = [];
for (const path of staged) {
  const buf = execFileSync("git", ["show", `:${path}`], { maxBuffer: 64 * 1024 * 1024 });
  for (const p of [...checkText(buf, config, path), ...checkBoundaries(path, buf.toString("utf8"), config)]) {
    problems.push(`${path}: ${p}`);
  }
}
if (problems.length) {
  console.error(`pre-commit: refused.\n- ${problems.join("\n- ")}`);
  process.exit(1);
}

// Rule-table guard: runs on docs-only commits too, because rule-table.md IS docs.
if (staged.includes(RULE_TABLE)) {
  const stagedText = execFileSync("git", ["show", `:${RULE_TABLE}`], { maxBuffer: 8 * 1024 * 1024 }).toString("utf8");
  const rt = checkRuleTable(stagedText);
  if (rt.length) {
    console.error(`pre-commit: refused (medical rule table).\n- ${rt.join("\n- ")}`);
    process.exit(1);
  }
}

if (isDocsOnly(staged, config)) {
  console.log("pre-commit: docs only, text check passed (CI runs everything)");
  process.exit(0);
}

// The runtime of the code-commit checks is recorded, so the audit can flag a hook that has
// grown slow enough to tempt anyone into skipping it.
const started = Date.now();
const seconds = () => Math.round((Date.now() - started) / 1000);
for (const command of config.commands?.precommit || []) {
  console.log(`pre-commit: ${command}`);
  const r = run(command, { timeoutSeconds: config.precommitTimeoutSeconds || 300 });
  if (!r.ok) {
    recordCheck("precommit", { date: new Date().toISOString(), ok: false, seconds: seconds(), failed: command });
    console.error(r.output);
    console.error(`pre-commit: refused, "${command}" failed. Fix it; never skip the hook.`);
    process.exit(1);
  }
}
recordCheck("precommit", { date: new Date().toISOString(), ok: true, seconds: seconds() });
console.log(`pre-commit: passed (${seconds()} s)`);
