// SWUCompare ranks by its own visitors once it has some (DECISIONS.md, 2027-01-01): the daily job asks for this site's demand after the
// sync, and a near-empty answer never replaces the file we have.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const dir = mkdtempSync(path.join(tmpdir(), "demand-"));

function pull(answer: unknown): { borrowed?: boolean; views: Record<string, unknown> } {
  const from = path.join(dir, "answer.json");
  const file = path.join(dir, "demand.json");
  writeFileSync(from, JSON.stringify(answer));
  writeFileSync(file, JSON.stringify({ site: "swu", status: "ok", borrowed: true, views: {}, clicks: {} }));
  execFileSync("bash", ["scripts/pull-demand.sh", "swu", file], {
    env: { ...process.env, DEMAND_URL: `file://${from}`, DEMAND_WRITE_ONLY: "1", DEMAND_MIN_VIEWS: "20" },
    stdio: "ignore",
  });
  return JSON.parse(readFileSync(file, "utf8"));
}

test("enough views of our own replace the borrowed file", () => {
  const d = pull({ site: "swu", status: "ok", views: { "/card/a": [15, 5], "/card/b": [9, 1] }, clicks: { a: [3, 1] } });
  assert.equal(d.borrowed, undefined);
  assert.deepEqual(d.views, { "/card/a": [15, 5], "/card/b": [9, 1] });
});

test("too few product page views, or an answer without data, keep the file we have", () => {
  assert.equal(pull({ site: "swu", status: "ok", views: { "/": [900, 200], "/card/a": [4, 1] }, clicks: {} }).borrowed, true);
  assert.equal(pull({ site: "swu", status: "error", views: {}, clicks: {} }).borrowed, true);
});

test("the daily job pulls it after the sync and before the tests and the commit", () => {
  const yml = readFileSync(".github/workflows/sync.yml", "utf8");
  const at = (s: string) => {
    const i = yml.indexOf(s);
    assert.ok(i > 0, s);
    return i;
  };
  const own = at("bash scripts/pull-demand.sh swu data/demand.json");
  assert.ok(at("npx tsx scripts/sync-tcgprices.ts") < own);
  assert.ok(own < at("- run: npm test"));
});
