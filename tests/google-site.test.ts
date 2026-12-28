import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { HIDDEN_FROM_GOOGLE, SITE_ROBOTS } from "../src/lib/google-site";

// One site per game in Google (owner, 2026-12-28; lib/google-site.ts, DECISIONS.md).
test("the whole-site switch speaks to Google alone", () => {
  assert.equal(HIDDEN_FROM_GOOGLE, false);
  assert.deepEqual(SITE_ROBOTS, { googleBot: { "max-image-preview": "large", "max-snippet": -1 } });
  assert.match(readFileSync("src/app/layout.tsx", "utf8"), /robots: SITE_ROBOTS,/);
});
