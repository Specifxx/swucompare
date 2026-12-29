// "See what's moving before you buy" (owner, 2026-12-28): the home page's one section of moving prices.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { productBySlug } from "../src/lib/data";
import { boardAt, movingBoards, MOVING_MIN, MOVING_ROWS, type MovingRow } from "../src/lib/home-moving";
import { homeMoving } from "../src/lib/home-moving-data";

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), "utf8");
const boards = read("components/home/MovingBoards.tsx");
const css = read("app/globals.css");
const block = css.slice(css.indexOf("/* moving:start"), css.indexOf("/* moving:end"));
const rows = (n: number): MovingRow[] => Array.from({ length: n }, (_, i) => ({ slug: `box-${i}`, title: `Box ${i}`, sub: null, img: null, price: "$10.00", badge: "Save 10%", tone: "down" }));

test("a board under three real rows is not drawn, one over four is cut", () => {
  assert.deepEqual(movingBoards("US", { gold: null, savings: rows(2), drops: rows(2), backs: [] }), []);
  const all = movingBoards("UK", { gold: null, savings: rows(3), drops: [], backs: rows(9) });
  assert.deepEqual(all.map((b) => [b.id, b.rows.length, b.free]), [["savings", 3, null], ["back", MOVING_ROWS, null]]);
});

test("today's data: the US has at least two boards, every row is a real product with a price and a reason", () => {
  const by = homeMoving();
  assert.ok((by.US ?? []).length >= 2);
  for (const list of Object.values(by)) {
    for (const b of list) {
      assert.ok(b.rows.length >= MOVING_MIN && b.rows.length <= MOVING_ROWS, b.id);
      assert.equal(b.free, ["movers", "vanishing-stock", "price-gaps"].includes(b.id) ? 2 : null, "the Premium boards read two rows without a plan");
      assert.equal(new Set(b.rows.map((r) => r.slug)).size, b.rows.length, "a product once a board");
      for (const r of b.rows) {
        assert.ok(productBySlug(r.slug), r.slug);
        assert.ok(r.price && r.badge && !/undefined|NaN|\u2014/.test(r.price + r.badge), r.slug);
      }
    }
  }
});

test("the boards change calmly on one still stage: in place, one change at a time, none played on a fast flick (owner, 2026-12-29)", () => {
  const stage = read("components/home/use-moving-stage.ts");
  assert.deepEqual([-1, 0, 0.2, 0.5, 0.99, 3].map((p) => boardAt(p, 6)), [0, 0, 1, 3, 5, 5]);
  assert.match(boards, /useMovingStage\(count, /);
  assert.doesNotMatch(boards + stage, /setInterval|scrollIntoView|preventDefault\(\);\s*scroll/);
  assert.match(stage, /const GAP_MS = 900;/, "a board stays long enough to be seen");
  assert.match(stage, /set\(want\)/, "straight to the board the scroll rests on, never through the ones between");
  assert.match(stage, /prefers-reduced-motion: reduce/, "plain tabs, nothing pinned");
  for (const re of [/role="tablist"/, /role="tab"/, /role="tabpanel"/, /aria-selected=/, /ArrowRight/, /ArrowLeft/]) assert.match(boards, re);
  assert.ok(block.length > 500);
  assert.match(block, /\.mv-pin\[data-pin="on"\] > \.mv-stage \{ position: sticky/);
  assert.match(block, /@media \(scripting: none\)/, "every board shows without scripts");
  assert.doesNotMatch(block, /position: fixed|infinite|@keyframes|animation|rotate/);
});

test("it is the home page's only one, and what it replaced is still a link away", () => {
  const page = read("app/page.tsx");
  assert.equal(page.split("<HomeMoving").length, 2);
  for (const href of ["/tools/deal-finder", "/movers", "/restocks"]) assert.ok(read("lib/home-moving.ts").includes(`"${href}"`), href);
  assert.match(page, /\["booster-box", "box"\]/, "every booster box, from the hero's ways in");
  for (const f of ["HomePeek", "PeekSwitch", "PremiumPeek"]) assert.ok(!existsSync(new URL(`../src/components/plans/${f}.tsx`, import.meta.url)), f);
});
