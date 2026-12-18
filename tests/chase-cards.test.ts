import { isPreorder } from "../src/lib/preorders";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { chaseRows, groupTopApi } from "@/lib/chase-cards";

const card = (id: number, p: Record<string, number>, s = `c-${id}`) => ({ id, s, n: `Card ${id}`, no: `${id}/100`, r: null, p });
const top = (cards: ReturnType<typeof card>[]) => ({ game: "pokemon", set: { slug: "surging-sparks", name: "Surging Sparks", cards: 252 }, top: cards });

test("the route is the singles app's open group route, by TCGplayer group id", () => {
  // SWUCompare has no /singles zone: the browser reads TCG Prices' CORS-open route (2026-12-18; the same-origin path 404'd).
  assert.equal(groupTopApi(23651), "https://tcgprices.app/singles/api/open/group/23651");
});

test("rows link to the card under /singles and show its best printing's price", () => {
  const d = chaseRows(top([card(1, { Normal: 120, Holofoil: 4500 }), card(2, { Normal: 300 })]), 8, true);
  assert.ok(d);
  assert.equal(d.setHref, "/singles/pokemon/surging-sparks");
  assert.equal(d.cards, 252);
  assert.deepEqual(d.rows[0], { href: "/singles/pokemon/surging-sparks/c-1", name: "Card 1", no: "1/100", img: "https://tcgplayer-cdn.tcgplayer.com/product/1_200w.jpg", price: "$45.00", printing: "Holofoil" });
  assert.equal(d.rows[1].printing, null);
});

test("unpriced cards, bad slugs and empty answers draw nothing", () => {
  assert.equal(chaseRows(null), null);
  assert.equal(chaseRows(top([card(1, {})])), null);
  assert.equal(chaseRows(top([card(1, { Normal: 5 }, "../x")])), null);
  assert.equal(chaseRows({ ...top([card(1, { Normal: 5 })]), game: "Pokemon!" }), null);
  assert.equal(chaseRows(top(Array.from({ length: 12 }, (_, i) => card(i + 1, { Normal: 100 }))))?.rows.length, 8);
});

test("sealed product pages and released set pages draw it", () => {
  assert.match(readFileSync("src/app/card/[slug]/page.tsx", "utf8"), /p\.kind === "sealed" && set && !isPreorder\(set\) && <ChaseCards groupId=\{set\.id\}/);
  assert.match(readFileSync("src/app/sets/[slug]/page.tsx", "utf8"), /!isPreorder\(s\) && <ChaseCards groupId=\{s\.id\}/);
});

test("an unflagged future set waits for release day before showing chase cards", () => {
  const set = { upcoming: false, releasedOn: "2027-02-06" };
  assert.equal(isPreorder(set, "2027-02-05"), true);
  assert.equal(isPreorder(set, "2027-02-06"), false);
  assert.equal(isPreorder({ ...set, upcoming: true }, "2027-02-06"), true);
});

test("on this site (no /singles pages) a card opens its TCGplayer page through /go and nothing links under /singles", () => {
  const d = chaseRows(top([card(722259, { Foil: 30053 })]));
  assert.ok(d);
  assert.equal(d.setHref, null);
  assert.equal(d.rows[0].href, `/go?${new URLSearchParams({ u: "https://www.tcgplayer.com/product/722259", s: "tcgplayer", m: "US", p: "722259", from: "chase" })}`);
  assert.doesNotMatch(JSON.stringify(d), /\/singles\//);
});

test("search shows only this game's single cards, each to TCGplayer, and no 'see all' page", async () => {
  const { singleRows, singlesSearchPage } = await import("@/lib/singles-search");
  const hit = (game: string, id: number) => ({ game, set: "homeworlds", setName: "Homeworlds", s: `c-${id}`, n: `Card ${id}`, no: "798", v: 500, id, img: "" });
  const rows = singleRows([hit("pokemon", 1), hit("star-wars-unlimited", 2)]);
  assert.equal(rows.length, 1);
  assert.match(rows[0].href, /^\/go\?u=https%3A%2F%2Fwww\.tcgplayer\.com%2Fproduct%2F2&/);
  assert.equal(rows[0].sub, "Homeworlds");
  assert.equal(singlesSearchPage("maul"), null);
});
