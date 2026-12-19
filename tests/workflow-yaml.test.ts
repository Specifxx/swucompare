// The daily sync never ran in its first two days (2026-12-18/19): a step was named `Sync Star Wars: Unlimited from TCG Prices`,
// and a colon followed by a space inside an unquoted YAML value makes the whole workflow file invalid, so GitHub refused it on
// every push and its schedule never fired. No YAML parser is installed here, so this pins the one mistake the game's name invites.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

test("no workflow has an unquoted name with a colon and a space in it", () => {
  for (const f of readdirSync(".github/workflows")) {
    for (const [i, line] of readFileSync(`.github/workflows/${f}`, "utf8").split("\n").entries()) {
      const m = /^\s*(?:- )?name:\s*(.*)$/.exec(line);
      if (!m) continue;
      const v = m[1].trim();
      if (/^["']/.test(v)) continue;
      assert.doesNotMatch(v, /:\s/, `${f}:${i + 1} quote this name: ${v}`);
    }
  }
});
