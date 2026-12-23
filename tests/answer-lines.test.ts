// The first line under a page's heading (lib/answer-lines.ts, components/AnswerLine.tsx; owner, 2026-12-22, AEO). Free ChatGPT answers
// from the title and about 200 characters from the heading on, so the price, the store, the day and our name stand there, and only real ones.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AnswerLine, AnswerParts } from "@/components/AnswerLine";
import { byMarket, dayOf, dealAnswer, gameAnswer, lowest, moversAnswer, nearLowest, plainBox, preordersAnswer, productAnswer, restocksAnswer, setAnswer, wantedAnswer, withoutSet, type AnswerProduct, type SetInput, type WantedBox } from "@/lib/answer-lines";
import { partsText } from "@/lib/answer-parts";
import { movers } from "@/lib/data";
import { dealLine, homeLine, moversLine, restocksLine } from "@/lib/home-line";
import type { HubItem } from "@/lib/hub-snippet";
import { CURRENCY, type Market, type Offer } from "@/lib/site-types";

(globalThis as Record<string, unknown>).React = React; // the components' JSX, under tsx's classic runtime
const DAY = "21 December 2026";
const o = (source: string, cents: number, market: Market = "US", extra: Partial<Offer> = {}): Offer => ({ source, market, currency: CURRENCY[market], cents, inStock: true, url: "", title: "", ...extra });
const names: Record<string, string> = { a: "Shop A ", b: "Shop B", c: "Shop C", tcgplayer: "TCGplayer", ebay: "eBay" };
const storeName = (x: Offer) => names[x.source] ?? x.source;
const p = (sealedType: string, offers: Offer[], name = `Star Trek - ${sealedType}`, tcgCents: number | null = 9999): AnswerProduct => ({ name, sealedType, tcgCents, offers });
const set = (products: AnswerProduct[], extra: Partial<SetInput> = {}): SetInput => ({ phrase: "MTG Star Trek", set: "Star Trek", heading: "Magic Star Trek booster box & sealed prices", upcoming: false, products, day: DAY, storeName, ...extra });
/** Paid and marketplace rows, a stale one, a sold-out one and a pre-order: none may ever set a line's price. */
const NEVER = [o("tcgplayer", 100), o("ebay", 90), o("amazon", 80), o("c", 70, "US", { stale: true }), o("c", 60, "US", { inStock: false }), o("c", 50, "US", { preorder: true })];

test("a set page opens with the cheapest of what people ask for, each with its store, and who checked on which day", () => {
  const products = [p("Booster Pack", [o("a", 499)]), p("Booster Box", [...NEVER, o("a", 12999), o("b", 10495)], "Star Trek - Play Booster Display"), p("Booster Box", [o("a", 9900)], "Star Trek - Collector Booster Display"), p("Bundle", [o("a", 3499)])];
  assert.equal(partsText(setAnswer(set(products), "US")), "Cheapest MTG Star Trek prices in US stores, checked by SWUCompare on 21 December 2026: Play Booster Display US$104.95 at Shop B, Bundle US$34.99 at Shop A.");
  // One of a type needs no name of its own; a check day we could not read is never guessed.
  assert.equal(partsText(setAnswer(set([products[1]], { day: null }), "US")), "Cheapest MTG Star Trek prices in US stores, checked by SWUCompare today: Booster Box US$104.95 at Shop B.");
});

test("each market reads its own stores in its own currency, and one with none says so with TCGplayer's market price", () => {
  const products = [p("Booster Box", [o("a", 10495), o("b", 11900, "UK"), o("b", 5000, "AU", { currency: "USD" })])];
  const lines = byMarket((m) => setAnswer(set(products), m));
  assert.match(partsText(lines.UK!), /^Cheapest MTG Star Trek prices in UK stores, .*: Booster Box £119\.00 at Shop B\.$/);
  // An Australian row priced in US dollars is not an Australian price.
  assert.equal(partsText(lines.AU!), "TCGplayer's market price for MTG Star Trek on 21 December 2026: Booster Box US$99.99. No Australian store SWUCompare checks has any of it in stock.");
  assert.equal(partsText(setAnswer(set([p("Booster Box", [], undefined, null)]), "SG")), "SWUCompare found no Singapore store with MTG Star Trek in stock on 21 December 2026.");
});

test("a long set name is left to the heading, so the price stays inside the 200 characters an index keeps", () => {
  const name = "Commander: Marvel: Darkhold Destiny";
  const line = (offers: Offer[], phrase = `MTG ${name}`) => partsText(setAnswer(set([p("Commander Deck", offers)], { phrase, set: name, heading: `${phrase} booster box & sealed prices` }), "US"));
  assert.equal(line([o("a", 6495)]), "Cheapest prices in US stores, checked by SWUCompare on 21 December 2026: Commander Deck US$64.95 at Shop A.");
  assert.equal(line([], `Magic: The Gathering ${name} Commander Decks`), "TCGplayer's market price on 21 December 2026: Commander Deck US$99.99. No US store SWUCompare checks has any of it in stock.");
  for (const n of [10, 40, 50, 60, 70])
    for (const offers of [[o("a", 6495)], []]) assert.match(`${"x".repeat(n)} booster box & sealed prices ${line(offers, "x".repeat(n))}`.slice(0, 200), /US\$\d/, `${n} characters`);
});

test("a release still to come opens with its pre-orders, and the hub with the three most stores take orders for", () => {
  const pre = (cents: number, sources: string[]) => sources.map((s) => o(s, cents, "US", { preorder: true }));
  const release = (phrase: string, cents: number, sources: string[]) => set([p("Booster Box", pre(cents, sources))], { phrase, upcoming: true });
  assert.equal(partsText(setAnswer(release("Riftbound Legacy", 12999, ["a"]), "US")), "Cheapest Riftbound Legacy pre-orders in US stores, checked by SWUCompare on 21 December 2026: Booster Box US$129.99 at Shop A.");
  assert.match(partsText(setAnswer(release("Riftbound Legacy", 12999, []), "US")), /: Booster Box US\$99\.99\. No US store SWUCompare checks has any of it open for pre-order\.$/);
  const hub = preordersAnswer([release("Small Set", 1000, ["a"]), release("Set Two", 2000, ["a", "b"]), release("Set Three", 3000, ["a", "b", "c"]), release("Set Four", 4000, ["a", "b"]), release("Set Five", 5000, [])], "US");
  assert.equal(partsText(hub), "Cheapest booster box pre-orders in US stores, checked by SWUCompare on 21 December 2026: Set Three US$30.00, Set Two US$20.00, Set Four US$40.00.");
  assert.deepEqual(preordersAnswer([], "US"), []);
  // No booster box open anywhere: each release at what it has, and one that is a single product is named once.
  const deck = set([p("Starter Deck", pre(2999, ["a", "b"]), "Armory Deck: Min")], { phrase: "Flesh and Blood Armory Deck: Min", set: "Armory Deck: Min", upcoming: true });
  const box = set([p("Case", pre(42997, ["a"]), "Outbreak Booster Box Case")], { phrase: "Flesh and Blood Outbreak", set: "Outbreak", upcoming: true });
  assert.equal(partsText(preordersAnswer([box, deck], "US")), "Cheapest pre-orders in US stores, checked by SWUCompare on 21 December 2026: Flesh and Blood Armory Deck: Min US$29.99, Flesh and Blood Outbreak Booster Box Case US$429.97.");
});

test("a product keeps its full name when its set's name is not a clean start", () => {
  assert.equal(withoutSet("Star Trek - Play Booster Display", "Star Trek"), "Play Booster Display");
  assert.equal(withoutSet("Disney Lorcana: Into the Inkdark Booster Box", "Into the Inkdark"), "Booster Box");
  assert.equal(withoutSet("Forbidden Door 2: NJPW Trial Deck", "Forbidden Door"), "Forbidden Door 2: NJPW Trial Deck");
  assert.equal(withoutSet("Promotion Pack (Ignition of X Box Promotion Pack)", "Ignition of X"), "Promotion Pack (Ignition of X Box Promotion Pack)");
  assert.equal(withoutSet("Star Trek", "Star Trek"), "Star Trek");
});

test("the set's booster box is the plain one, never the Collector box listed first", () => {
  const products = [p("Booster Box", [], "Star Trek - Collector Booster Display", 42002), p("Booster Box", [], "Star Trek - Play Booster Display", 12161), p("Case", [], undefined, 100)];
  assert.equal(plainBox(products, "Star Trek")?.tcgCents, 12161);
  assert.equal(plainBox([products[2]], "Star Trek"), null);
});

test("/sealed opens with the cheapest booster box in stock and how many there are; a type's page with that type", () => {
  const item = (name: string, sealedType: string, best: Offer[], extra: Partial<HubItem> = {}): HubItem => ({ name, sealedType, releasedOn: "2026-03-27", upcoming: false, tcgCents: 14999, best, ...extra });
  const items = [
    item("Perfect Order Booster Box", "Booster Box", [...NEVER, o("a", 12294)]),
    item("Evolving Skies Booster Box", "Booster Box", [o("b", 75000)]),
    item("Next Set Booster Box", "Booster Box", [o("a", 100)], { upcoming: true, releasedOn: "2027-02-06" }),
    item("Kingambit Case", "Case", [], { tcgCents: 116000 }),
    item("Tin", "Tin", [o("a", 999)]),
  ];
  const input = { short: "Pokémon", items, day: DAY, today: "2026-12-22", storeName };
  assert.equal(partsText(gameAnswer(input, "US")), "Cheapest Pokémon booster box in stock in US stores, checked by SWUCompare on 21 December 2026: Perfect Order Booster Box, US$122.94 at Shop A. 2 are in stock, up to US$750.00.");
  assert.equal(partsText(gameAnswer({ ...input, type: "Tin" }, "US")), "Cheapest Pokémon tin in stock in US stores, checked by SWUCompare on 21 December 2026: Tin, US$9.99 at Shop A.");
  assert.equal(partsText(gameAnswer({ ...input, type: "Case" }, "UK")), "SWUCompare found no Pokémon case in stock at a store in the UK on 21 December 2026. TCGplayer's market price for the newest, Kingambit Case: US$1,160.");
  assert.deepEqual(gameAnswer({ ...input, items: [] }, "US"), []);
  assert.match(partsText(gameAnswer({ ...input, short: "Lorcana", type: "Illumineer's Trove", items: [item("Azurite Sea Trove", "Illumineer's Trove", [o("a", 4499)])] }, "US")), /^Cheapest Lorcana Illumineer's Trove in stock/);
});

test("a product page opens with the cheapest store that can send it now, else says where it can be had", () => {
  const base = { name: "Perfect Order Booster Box", upcoming: false, day: DAY, dayRead: () => null, storeName };
  const line = (offers: Offer[], market: Market = "US", extra: Partial<Parameters<typeof productAnswer>[0]> = {}) => partsText(productAnswer({ ...base, offers, ...extra }, market));
  const others = NEVER.filter((x) => x.source !== "tcgplayer");
  const said = "Cheapest in-stock price for Perfect Order Booster Box in US stores, checked by SWUCompare on 21 December 2026: US$122.94 at Shop B";
  assert.equal(line([...others, o("tcgplayer", 12999), o("a", 12999), o("b", 12294)]), `${said}, before shipping.`);
  // TCGplayer asks less, and the table below calls that row the best price: the line gives it too, as TCGplayer's. A sold-out row is no price.
  assert.equal(line([...others, o("tcgplayer", 11900), o("a", 12999), o("b", 12294)]), `${said} (US$119.00 on TCGplayer), before shipping.`);
  assert.equal(line([o("tcgplayer", 11900, "US", { inStock: false, stale: true }), o("b", 12294)]), `${said}, before shipping.`);
  // The day that store was read, when it is known.
  assert.match(line([o("a", 12999)], "US", { dayRead: () => "20 December 2026" }), /checked by SWUCompare on 20 December 2026/);
  assert.match(line([o("a", 12999, "US", { preorder: true })]), /^Cheapest pre-order price for /);
  assert.equal(line([o("b", 15000, "CA")]), "SWUCompare found no US store with Perfect Order Booster Box in stock on 21 December 2026. In Canada: C$150.00 at Shop B.");
  assert.equal(line([o("ebay", 100)]), "SWUCompare found no store with Perfect Order Booster Box in stock on 21 December 2026, only marketplace sellers.");
  assert.equal(line([], "US", { upcoming: true }), "SWUCompare found no store with Perfect Order Booster Box open for pre-order on 21 December 2026.");
});

test("with no store in the US, TCGplayer's price is the page's answer; no other market borrows it", () => {
  const base = { name: "Kingambit Case", upcoming: false, day: DAY, dayRead: () => null, storeName };
  const line = (offers: Offer[], market: Market = "US", upcoming = false) => partsText(productAnswer({ ...base, offers, upcoming }, market));
  const said = "Kingambit Case on TCGplayer, checked by SWUCompare on 21 December 2026: US$1,160, before shipping. No US store we check has it";
  assert.equal(line([o("ebay", 90000), o("tcgplayer", 116000)]), `${said} in stock.`);
  assert.equal(line([o("tcgplayer", 116000), o("b", 150000, "CA")]), `${said} in stock. In Canada: C$1,500 at Shop B.`);
  assert.equal(line([o("tcgplayer", 116000, "US", { preorder: true })], "US", true), `${said} open for pre-order.`);
  assert.equal(line([o("tcgplayer", 116000)], "UK"), "SWUCompare found no store with Kingambit Case in stock on 21 December 2026, only marketplace sellers.");
  assert.equal(line([o("tcgplayer", 116000), o("a", 120000)], "UK"), "SWUCompare found no UK store with Kingambit Case in stock on 21 December 2026. In the US: US$1,200 at Shop A.");
});

test("a long name is left to the heading, so the price stays inside the 200 characters an index keeps", () => {
  const line = (name: string, offers: Offer[]) => partsText(productAnswer({ name, upcoming: false, offers, day: DAY, dayRead: () => null, storeName }, "US"));
  const long = "Modern Horizons 3 Commander Deck - Graveyard Overdrive (Collector's Edition)";
  assert.equal(line(long, [o("a", 15400)]), "Cheapest in-stock price in US stores, checked by SWUCompare on 21 December 2026: US$154.00 at Shop A, before shipping.");
  assert.equal(line(long, [o("tcgplayer", 15400)]), "On TCGplayer, checked by SWUCompare on 21 December 2026: US$154.00, before shipping. No US store we check has it in stock.");
  for (const name of [long, "Tin", "x".repeat(48), "x".repeat(49), "x".repeat(50), "x".repeat(60), "x".repeat(100)])
    for (const offers of [[o("a", 15400)], [o("tcgplayer", 15400)]]) assert.match(`${name} price ${line(name, offers)}`.slice(0, 200), /US\$154\.00/, `${name.length} characters`);
});

const box = (name: string, label: string, ...offers: Offer[]): WantedBox => ({ name, label, offers });
const wanted = (boxes: WantedBox[], market: Market = "US", day: string | null = DAY) => partsText(wantedAnswer(boxes, market, day, storeName));

test("the home page opens with the box people open most that a store here has in stock, and that store", () => {
  // A pre-order listing, in stock or not, is no box to have today: the next shop's price stands.
  const homeworlds = box("Star Trek Play Booster Display", "Play Booster Display", ...NEVER, o("b", 9000, "US", { preorder: true }), o("b", 10995), o("a", 10495));
  const boxes = [box("Star Trek Collector Booster Display", "Collector Booster Display", o("a", 36999)), homeworlds, box("Older Set Booster Box", "Booster Box", o("a", 21000, "SG"))];
  assert.equal(wanted(boxes), "Cheapest Star Trek Play Booster Display in US stores, checked by SWUCompare on 21 December 2026: US$104.95 at Shop A.");
  assert.equal(wanted(boxes, "SG"), "Cheapest Older Set Booster Box in Singapore stores, checked by SWUCompare on 21 December 2026: S$210.00 at Shop A.");
  assert.equal(wanted([box("X", "Booster Box", ...NEVER)]), "", "a paid row, a stale one, a sold-out one and a pre-order are no store's box");
  assert.equal(wanted(boxes, "UK"), "", "a market with no box in stock says nothing, it borrows no other market's");
});

test("a price no other store comes near is not named, and one a second store backs goes first", () => {
  // US$104.95 with the next shop at US$190: the likeliest reading is a pack filed as the box.
  assert.equal(lowest([...NEVER, o("a", 10495), o("b", 19000)], "US"), null);
  assert.deepEqual(lowest([...NEVER, o("a", 10495), o("b", 12594)], "US"), { o: o("a", 10495), sure: true });
  assert.deepEqual(lowest([o("a", 10495), o("a", 19000)], "US"), { o: o("a", 10495), sure: false }, "a second listing of the same shop backs nothing");
  assert.equal(lowest(NEVER, "US"), null);
  const lone = box("Alpha Booster Box", "Booster Box", o("a", 9000)), backed = box("Beta Booster Box", "Booster Box", o("a", 14900), o("b", 14999)), odd = box("Gamma Booster Box", "Booster Box", o("a", 2000), o("b", 14999));
  assert.match(wanted([odd, lone, backed]), /^Cheapest Beta Booster Box in US stores, .*: US\$149\.00 at Shop A\.$/);
  assert.match(wanted([odd, lone]), /^Cheapest Alpha Booster Box in US stores, /);
  assert.equal(wanted([odd]), "");
  // A restock at US$129.99 is no news to a buyer who finds the box at US$73.99 one shop further.
  const rows = [o("a", 7399), o("b", 7999), o("c", 12999), o("a", 9000, "UK")];
  assert.deepEqual(rows.map((x) => nearLowest(x, rows)), [true, true, false, true]);
});

test("the list pages open with their own first answer", () => {
  const back = [{ name: "Alpha Bundle", cents: 5499, store: "Shop A" }, { name: "Beta Booster Box", cents: 13999, store: "Shop B" }, { name: "X", cents: 1, store: "Shop C" }];
  assert.equal(partsText(restocksAnswer(back, "US", DAY)), "Back in stock in US stores, checked by SWUCompare on 21 December 2026: Alpha Bundle US$54.99 at Shop A, Beta Booster Box US$139.99 at Shop B.");
  assert.equal(partsText(restocksAnswer(back.slice(0, 1), "UK", null)), "Back in stock in UK stores, checked by SWUCompare today: Alpha Bundle £54.99 at Shop A.");
  assert.equal(partsText(dealAnswer({ name: "Beta Booster Box", cents: 4099, store: "Shop A", pct: 22 }, DAY)), "Top US deal, checked by SWUCompare on 21 December 2026: Beta Booster Box, US$40.99 at Shop A, 22% under TCGplayer's market price.");
  const up = { name: "Alpha Deck", cents: 9546, change: 128 }, down = { name: "Beta Pack", cents: 5473, change: -64.44 };
  assert.equal(partsText(moversAnswer(up, down, DAY)), "Biggest riser this week, checked by SWUCompare on 21 December 2026: Alpha Deck, up 128.0% to US$95.46; biggest faller, Beta Pack, down 64.4% to US$54.73 (TCGplayer market price).");
  assert.match(partsText(moversAnswer(up, null, DAY)), /up 128\.0% to US\$95\.46 \(TCGplayer market price\)\.$/);
  for (const none of [restocksAnswer([], "US", DAY), dealAnswer(null, DAY), moversAnswer(null, down, DAY)]) assert.deepEqual(none, []);
});

test("today's own list lines hold a price and a day early, and no product says its set twice", () => {
  const week = movers(7, 300);
  const lines = [dealLine(), week.up.length ? moversLine(week) : [], ...Object.values(restocksLine())].map((l) => partsText(l!)).filter(Boolean);
  for (const line of lines) {
    assert.match(line.slice(0, 160), /checked by SWUCompare on \d{1,2} \w+ 20\d\d: .*\S/);
    assert.match(line, /[$£€]\d/);
    assert.doesNotMatch(line, /(\S.{8,}\S) \1/);
  }
  assert.equal(renderToStaticMarkup(React.createElement(AnswerParts, { parts: ["a ", { price: "US$1.00" }] })), 'a <strong class="tabular text-ink">US$1.00</strong>');
});

test("today's own line holds a price, a store and a day in the first 200 characters, and names no paid row as a store", () => {
  const home = homeLine();
  assert.ok(home.US, "the server HTML carries the US line");
  for (const [m, parts] of Object.entries(home)) {
    assert.match(partsText(parts!).slice(0, 200), /checked by SWUCompare on \d{1,2} \w+ 20\d\d: .*[$£€]\d[\d,.]* at \S/, m);
    assert.doesNotMatch(partsText(parts!), /TCGplayer|eBay|Amazon/);
  }
});

test("a shop whose own name ends in a full stop ends the sentence with it, never two", () => {
  const co = (x: Offer) => (x.source === "a" ? "Geek & Co." : storeName(x));
  const line = byMarket((m) => setAnswer(set([p("Booster Box", [o("a", 10495)]), p("Bundle", [o("a", 3499)])], { storeName: co }), m)).US!;
  assert.equal(partsText(line).split(": ")[1], "Booster Box US$104.95 at Geek & Co., Bundle US$34.99 at Geek & Co.");
  const elsewhere = byMarket((m) => productAnswer({ name: "X...", upcoming: false, day: DAY, dayRead: () => null, storeName: co, offers: [o("a", 15000, "CA")] }, m)).US!;
  assert.match(partsText(elsewhere), /with X\.\.\. in stock on 21 December 2026\. In Canada: C\$150\.00 at Geek & Co\.$/);
});

test("the day is read from the import's time, never made up", () => {
  assert.equal(dayOf("2026-12-21T23:56:51Z"), "21 December 2026");
  for (const bad of [null, undefined, "", "yesterday", "2026-13-41"]) assert.equal(dayOf(bad), null);
});

test("the line is plain text in the HTML, the US one first, and the longest of the six keeps its height", () => {
  const lines = byMarket((m) => setAnswer(set([p("Booster Box", [o("a", 10495), o("b", 11900, "UK")])]), m));
  const html = renderToStaticMarkup(React.createElement(AnswerLine, { lines, tail: "Out 5 February 2027." }));
  assert.match(html, /data-answer=""/);
  assert.match(html, /<strong class="tabular text-ink">US\$104\.95<\/strong> at Shop A\. Out 5 February 2027\.<\/span><\/p>$/);
  assert.doesNotMatch(html, /£119/);
  assert.match(html, /data-hold="TCGplayer.* No Australian store SWUCompare checks .* Out 5 February 2027\."/);
  assert.equal(renderToStaticMarkup(React.createElement(AnswerLine, { lines: {} })), "");
});

test("on every page that has one, nothing but the share button stands between the heading and the line", () => {
  for (const page of ["page", "preorders/page", "preorders/[slug]/page", "sets/page", "sets/[slug]/page", "sealed/page", "sealed/[type]/page", "card/[slug]/page", "restocks/page"]) {
    const src = readFileSync(`src/app/${page}.tsx`, "utf8");
    const between = src.slice(src.indexOf("</h1>") + 5, src.indexOf("<AnswerLine"));
    assert.ok(src.includes("</h1>") && between.length > 0, `${page} has both`);
    assert.doesNotMatch(between.replace(/\{\/\*[\s\S]*?\*\/\}/g, ""), /<(p|h2|ul|dl|section|Link)\b/, page);
  }
  // The pages whose line is the same in every market.
  for (const page of ["movers/page", "tools/deal-finder/page"])
    assert.match(readFileSync(`src/app/${page}.tsx`, "utf8"), /<\/h1>\s*(<ShareButton [^>]*\/>\s*<\/div>\s*)?\{[\w.> 0]+ && <p className="[^"]+" data-answer=""><AnswerParts/, page);
});
