import test from "node:test";
import assert from "node:assert/strict";
import { parseRings, renderCheckup } from "../lib/generate.js";

test("renders availability and instruction-file status", () => {
  const output = renderCheckup({
    available: new Set(["rg", "tmux"]),
    installedButUnavailable: new Set(["jq"]),
    brewAvailable: true,
    instructionFiles: [{ path: "/home/me/.claude/CLAUDE.md" }],
    catalogued: new Map([["rg", ["/home/me/.claude/CLAUDE.md"]]]),
    rings: ["essential"]
  });
  assert.match(output, /Homebrew CLI checkup/);
  assert.match(output, /available; documented in `\/home\/me\/\.claude\/CLAUDE\.md`/);
  assert.match(output, /available; not documented/);
  assert.match(output, /Installed but not on PATH/);
  assert.match(output, /not installed\. Suggestion:/);
});

test("omits table-stakes tools from the actionable checkup", () => {
  const output = renderCheckup({
    available: new Set(["git", "curl"]),
    brewAvailable: true,
    rings: ["essential"]
  });
  assert.doesNotMatch(output, /`git`/);
  assert.doesNotMatch(output, /`curl`/);
});

test("rejects unknown rings", () => {
  assert.throws(() => parseRings("essential,maximum"), /Unknown ring/);
});
