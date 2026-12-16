// The never-rule "no pain or health data leaves the device" as a mechanism. It runs in the
// git hook and in CI, so it binds the shell too, not only the edit tools. It scans the code
// that ships (src/ and index.html) for any way to reach the network or load third-party
// code. New forbidden patterns: add them here with a line of reason.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "vitest";

const FORBIDDEN = [
  ["fetch(", "a network request"],
  ["XMLHttpRequest", "a network request"],
  ["sendBeacon", "data leaving via beacon"],
  ["new WebSocket", "a live network channel"],
  ["EventSource", "a server-push channel"],
  ["http://", "a plaintext external URL"],
  ["https://", "an external URL (fonts/CDN loading is itself personal data)"],
];

function sourceFiles(dir: string, out: string[] = []): string[] {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) sourceFiles(path, out);
    else if (/\.(ts|tsx|css)$/.test(entry)) out.push(path);
  }
  return out;
}

const files = [...sourceFiles("src"), "index.html"];

test("shipping code contains no network access and no external URLs", () => {
  expect(files.length).toBeGreaterThan(0);
  const problems: string[] = [];
  for (const file of files) {
    const text = readFileSync(file, "utf8");
    for (const [needle, why] of FORBIDDEN) {
      if (text.includes(needle)) problems.push(`${file}: "${needle}" (${why})`);
    }
    if (file === "index.html") {
      // Protocol-relative third-party loads ("//cdn...") would dodge the https:// check.
      if (/href="\/\//.test(text) || /src="\/\//.test(text)) {
        problems.push(`${file}: protocol-relative external load`);
      }
    }
  }
  expect(problems, problems.join("\n")).toEqual([]);
});
