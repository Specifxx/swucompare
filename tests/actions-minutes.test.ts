// This repository is private, so its GitHub Actions minutes are metered (owner, 2026-12-28; DECISIONS.md): out of minutes, the daily
// price job stops as well. No workflow runs on a push, and none is scheduled more than once a day.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const files = readdirSync(".github/workflows").map((f) => ({ f, src: readFileSync(`.github/workflows/${f}`, "utf8") }));

test("no workflow runs on a push", () => {
  for (const { f, src } of files) assert.doesNotMatch(src, /^  push:/m, f);
});

test("no workflow is scheduled more than once a day", () => {
  for (const { f, src } of files) {
    const crons = [...src.matchAll(/^\s*- cron:\s*"([^"]+)"/gm)].map((m) => m[1]);
    assert.ok(crons.length <= 1, `${f}: ${crons.length} schedules`);
    for (const c of crons) assert.match(c, /^\d+ \d+ /, `${f}: "${c}"`);
  }
});

test("a pull request starts one job", () => {
  assert.deepEqual(files.filter(({ src }) => /^  pull_request:/m.test(src)).map(({ f }) => f), ["ci.yml"]);
});
