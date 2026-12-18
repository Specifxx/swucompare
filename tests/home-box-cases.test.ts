import { test } from "node:test";
import assert from "node:assert/strict";
import { caseNamesFor, isBoxCase, sealedHero } from "../src/lib/sealed-hero";
import { products } from "../src/lib/data";

// Owner, 2026-12-18: "Lets just change it to boxes for now and see how it performs in 7 days"; "cases are important".
test("a booster box case is named one; deck, tin and bundle cases are not", () => {
  assert.ok(isBoxCase({ sealedType: "Case", name: "The Dominance of God Booster Box Case" }));
  assert.ok(isBoxCase({ sealedType: "Case", name: "Star Trek - Collector Booster Display Case" }));
  assert.ok(!isBoxCase({ sealedType: "Case", name: "Some Set Bundle Case" }));
  assert.ok(!isBoxCase({ sealedType: "Case", name: "Starter Deck Display Case" }));
  assert.ok(!isBoxCase({ sealedType: "Booster Box", name: "Some Set Booster Box" }));
});

test("the home's box row: a case only straight after its own box", () => {
  const byId = new Map(products().map((p) => [p.id, p]));
  const row = sealedHero().featured;
  row.forEach((item, i) => {
    const p = byId.get(item.id)!;
    if (p.sealedType !== "Case") return;
    const box = byId.get(row[i - 1]?.id ?? -1);
    assert.ok(box && caseNamesFor(box.name).includes(p.name.trim().toLowerCase()), `${p.name} follows its own box`);
  });
});

test("Star Wars: Unlimited case names: the display's own case, never the Carbonite one", () => {
  assert.ok(caseNamesFor("Homeworlds - Booster Display").includes("homeworlds - booster case"));
  assert.ok(!caseNamesFor("Homeworlds - Booster Display").includes("homeworlds carbonite edition - booster case"));
  assert.ok(caseNamesFor("Homeworlds Carbonite Edition - Booster Display").includes("homeworlds carbonite edition - booster case"));
  assert.ok(caseNamesFor("Icons 2027 Edition - Booster Display").includes("icons 2027 edition - booster display case"));
  assert.ok(isBoxCase({ sealedType: "Case", name: "Homeworlds - Booster Case" }));
  assert.ok(!isBoxCase({ sealedType: "Case", name: "Homeworlds - Prerelease Kit Case" }));
});

test("the takeover's tiles: booster box cases first, then boxes, then the rest", async () => {
  const { takeoverTier } = await import("../src/lib/card-ads");
  assert.equal(takeoverTier({ sealedType: "Case", name: "Homeworlds - Booster Case" }), 0);
  assert.equal(takeoverTier({ sealedType: "Booster Box", name: "Homeworlds - Booster Display" }), 1);
  assert.equal(takeoverTier({ sealedType: "Case", name: "Homeworlds - Prerelease Kit Case" }), 2);
  assert.equal(takeoverTier({ sealedType: "Starter Deck", name: "Homeworlds - Spotlight Deck: Chewbacca" }), 2);
});
