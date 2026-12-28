// The home page's top (owner, 2026-12-28): the ads right under the hero and inside it, behind the traffic gate, and the falling cards.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { HERO_CARDS } from "../src/content/hero-cards";
import { homeAdTiles } from "../src/lib/card-ads";

const read = (p: string) => readFileSync(new URL(`../src/${p}`, import.meta.url), "utf8");
const page = read("app/page.tsx");
const ads = read("components/HomeAds.tsx");
const kit = read("components/HomeAdsKit.tsx");
const adCss = read("components/home-ads.css");
const css = read("app/globals.css");
const show = css.slice(css.indexOf("/* show:start"), css.indexOf("/* show:end"));

test("behind the ads gate, tiles and all: one ad in the hero, two cards straight under it", () => {
  assert.match(page, /const topAds = ADS_ON \? homeAdTiles\(\) : null;/);
  assert.match(page, /<StoreHero [^\n]*ad=\{topAds && <HeroAd ads=\{topAds\} \/>\}/);
  assert.match(page.slice(page.indexOf("</StoreHero>")), /^<\/StoreHero>\s*\{\/\*[^}]*\*\/\}\s*\{topAds && <BrowseAds /);
  assert.equal((ads.match(/if \(!ADS_ON\) return null;/g) ?? []).length, 2);
});

test("tagged, labelled, browser-only links at a reserved height, never Amazon, never an invented eBay price", () => {
  for (const from of ["home-browse-tcg", "home-browse-ebay", "home-hero-tcg", "home-hero-ebay"]) assert.ok(ads.includes(`"${from}"`), from);
  assert.match(ads, /rel="sponsored nofollow noopener"/);
  assert.match(ads, /tcgAdPrice\(t\.cents, m\)/, "TCGplayer's price stays in US$");
  assert.match(ads, /key: `s\$\{t\.id\}`[^\n]*price: null/, "a search claims no price");
  assert.doesNotMatch((ads + kit).replace(/\/\/.*$/gm, ""), /amazon/i);
  assert.equal((kit.match(/className="ha-ad"/g) ?? []).length, 2, "the small Ad label, on both");
  assert.match(kit, /\{mounted && sides\.map/);
  assert.match(kit, /\{mounted && tcg &&/);
  assert.match(adCss, /\.ha-browse\s*\{[^}]*height: 15rem/);
  assert.match(adCss, /\.ha-hero\s*\{[^}]*height: 3.75rem/);
});

test("the tiles are the data's own: real photos and prices, a product once a shop and market", () => {
  const t = homeAdTiles();
  assert.ok(t.tcgplayer.length >= 3);
  for (const list of [t.tcgplayer, ...Object.values(t.ebay)]) {
    assert.equal(new Set(list.map((x) => x.id)).size, list.length);
    for (const x of list) assert.ok(x.image && x.cents > 0 && /^https:/.test(x.url), x.name);
  }
});

test("the falling cards: eight real ones, three on a phone, transform and filter only, a still picture under reduced motion", () => {
  assert.equal(new Set(HERO_CARDS).size, 8);
  for (const u of HERO_CARDS) assert.match(u, /^https:\/\/tcgplayer-cdn\.tcgplayer\.com\/product\/\d+_400w\.jpg$/);
  assert.match(show, /\.show-drop:nth-child\(n \+ 4\) \{ display: none; \}/);
  for (const k of ["show-fall", "show-rain", "show-rain-focus"]) {
    const kf = new RegExp(`@keyframes ${k} \\{(.*)\\}`).exec(show)?.[1] ?? "";
    assert.ok(kf, k);
    assert.doesNotMatch(kf, /\b(top|left|width|height|margin)\s*:/, k);
  }
  const still = show.slice(0, show.indexOf("@media (prefers-reduced-motion: no-preference)"));
  assert.doesNotMatch(still, /animation:/, "nothing moves outside the no-preference query");
  assert.doesNotMatch(css, /home-give/, "no giveaway band: this site runs none");
});
