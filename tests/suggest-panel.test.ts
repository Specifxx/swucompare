// "Suggested for you" (owner, 2026-12-27; lib/suggest-panel.ts): never on the landing page, no timer, minimised stays minimised, behind the pop-up gate.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SUGGEST, addSeen, mixStores, slugsOf, startMode, suggestOrder, withoutThisPage } from "../src/lib/suggest-panel";

const src = (f: string) => readFileSync(f, "utf8");

test("it opens itself once a visit, from the 2nd page, and remembers being minimised or closed", () => {
  const s = { view: 2, off: false, minimised: false, openedThisVisit: false };
  assert.equal(startMode({ ...s, view: 1 }), "off", "never on the landing page");
  assert.equal(startMode(s), "card");
  assert.equal(startMode({ ...s, view: 3, openedThisVisit: true }), "tab");
  assert.equal(startMode({ ...s, minimised: true }), "tab");
  assert.equal(startMode({ ...s, off: true }), "off");
});

test("the visitor's own sets come first, the page's own product never", () => {
  const pool = ["prismatic-evolutions-elite-trainer-box", "surging-sparks-booster-box", "surging-sparks-booster-bundle", "151-booster-bundle"].map((slug) => ({ slug }));
  const seen = addSeen([], "/us/p/surging-sparks-booster-box");
  assert.deepEqual(seen, ["surging-sparks-booster-box"]);
  const got = suggestOrder(withoutThisPage(pool, "/us/p/surging-sparks-booster-box"), seen);
  assert.deepEqual(got.items.map((t) => t.slug), ["surging-sparks-booster-bundle", "prismatic-evolutions-elite-trainer-box", "151-booster-bundle"]);
  assert.equal(got.personal, true);
  assert.equal(suggestOrder(pool, ["journey-together"]).personal, false, "never claims a reason it does not have");
  assert.equal(suggestOrder(pool, []).personal, false);
  assert.equal(suggestOrder([{ slug: "ogn-booster-box", set: "ogn" }], ["jinx-ogn-251s-298"]).personal, true, "a card's address names its set");
});

test("slugs are read from product, card and set pages only", () => {
  assert.deepEqual(slugsOf("/us/p/x-box"), ["x-box"]);
  assert.deepEqual(slugsOf("/card-prices/bloomburrow/ral"), ["ral", "bloomburrow"]);
  assert.deepEqual(slugsOf("/blog/x-box"), []);
  assert.deepEqual(slugsOf("/"), []);
  assert.equal(addSeen(Array.from({ length: 12 }, (_, i) => `s${i}`), "/sets/new-set").length, 12);
});

test("eBay and TCGplayer take turns (TCGplayer first), no product twice, and one shop alone still fills the panel", () => {
  const t = ["a", "b", "c"].map((key) => ({ key }));
  const e = ["a", "d", "b", "e"].map((key) => ({ key }));
  assert.deepEqual(mixStores(t, e).map((x) => `${x.store[0]}:${x.key}`), ["t:a", "e:d", "t:b", "e:e", "t:c"]);
  assert.deepEqual(mixStores([], t).map((x) => x.store), ["ebay", "ebay", "ebay"]);
  assert.deepEqual(mixStores(t, []).length, 3);
});

test("everyone who isn't Premium, from the 2nd page, both shops, behind the pop-up gate, no test", () => {
  assert.equal(SUGGEST.FROM_VIEW, 2);
  const site = src("src/components/SuggestedForYou.tsx");
  assert.match(site, /if \(!POPUPS_ON\) return null;/);
  assert.match(site, /mixStores\(tcg, ebay\)/);
  assert.match(site, /from=suggest-tcg/);
  assert.match(site, /from=suggest-ebay/);
  assert.match(site, /tcgAdPrice\(t\.cents, market\)/, "TCGplayer is always US$");
  assert.match(site, /<NoPopupsForPremium>/);
  assert.match(site, /claimPromptSlot\("suggest"\)/);
  assert.doesNotMatch(site, /amazon|xpArm|sg1/i);
  assert.match(src("src/app/layout.tsx"), /<SuggestedForYou \/>/);
});

test("no timer, no lock, no backdrop; it gives way to a buy button", () => {
  const panel = src("src/components/SuggestPanel.tsx");
  assert.doesNotMatch(panel, /aria-modal|overflow = "hidden"|disabled=/, "not a dialog, nothing locked");
  assert.match(panel, />Ad<\/span>/);
  assert.match(panel, /mode === "card" && !byVisitor\.current && onBuy\) minimise\("buy"\)/);
  assert.ok(SUGGEST.CLEAR_BELOW > 0);
});
