"use client";

import type { CardAds, AdTile as Product } from "@/lib/card-ads";
import { ebaySearchUrl, goHref } from "@/lib/affiliate";
import { tcgAdPrice } from "@/lib/ad-price";
import { money } from "@/lib/format";
import { casesFirst, isCaseName, leadCase } from "@/lib/case-first";
import { BROWSE_MAX } from "@/lib/home-ads";
import { imageAt } from "@/lib/image";
import type { Market } from "@/lib/site-types";
import { ADS_ON } from "@/lib/traffic-gate";
import { SITE } from "@/site.config";
import { useMarket } from "./ClientPrefs";
import { BrowseAdsView, HeroAdView, type AdLink, type AdSide, type AdTile } from "./HomeAdsKit";

// This site's half of the home ads (HomeAdsKit.tsx draws them; owner, 2026-12-28). The tiles come with the page (lib/card-ads.ts homeAdTiles):
// TCGplayer's market price, always US$, and the eBay listings the daily data holds for the visitor's own market. With under three, the eBay
// card shows the same products as plain eBay searches, no price. Never Amazon, never a store row or a best price. Behind the ads gate:
// nothing is drawn or sent until the site has the visitors for it (lib/traffic-gate.ts).

const GAME = SITE.gameShort;
const home = (m: Market): "US" | "UK" | "AU" | "CA" => (m === "UK" || m === "AU" || m === "CA" ? m : "US");
const photo = (t: Product) => imageAt(t.image, "400w") ?? "";

const tcgTile = (t: Product, m: Market, from: string): AdTile => ({ key: `t${t.id}`, href: goHref({ url: t.url, source: "tcgplayer", market: "US" }, t.id, from), img: photo(t), name: t.name, price: tcgAdPrice(t.cents, m) });
const ebaySearch = (words: string, m: Market, from: string, id?: number) => goHref({ url: ebaySearchUrl(words, home(m)), source: "ebay", market: home(m) }, id, from);

/** eBay's tiles for one market: its live listings, else (under three) a search a product. */
function ebayTiles(ads: CardAds, m: Market, from: string): { live: boolean; tiles: AdTile[] } {
  const own = casesFirst(ads.ebay[m] ?? [], name, (t) => t.cents);
  if (own.length >= 3) return { live: true, tiles: own.map((t) => ({ key: `e${t.id}`, href: goHref({ url: t.url, source: "ebay", market: m }, t.id, from), img: photo(t), name: t.name, price: t.currency === "USD" ? tcgAdPrice(t.cents, m) : money(t.cents, t.currency) })) };
  return { live: false, tiles: casesFirst(ads.tcgplayer, name, (t) => t.cents).map((t) => ({ key: `s${t.id}`, href: ebaySearch(`${GAME} ${t.name}`, m, from, t.id), img: photo(t), name: t.name, price: null })) };
}

const name = (t: { name: string }) => t.name;
/** eBay's product in the hero: its first case, else its first product. */
const heroEbay = (tiles: readonly AdTile[]): AdTile | null => leadCase(tiles, name) ?? tiles[0] ?? null;

const Buy: AdLink = ({ href, className, label, children }) => (
  <a href={href} target="_blank" rel="sponsored nofollow noopener" className={className} aria-label={label}>
    {children}
  </a>
);

export function BrowseAds({ ads, tcgUrl }: { ads: CardAds; /** the game on TCGplayer */ tcgUrl: string }) {
  const { market } = useMarket();
  if (!ADS_ON) return null;
  const e = ebayTiles(ads, market, "home-browse-ebay");
  const tcg: AdSide = {
    title: `Browse ${GAME} on TCGplayer`,
    sub: market === "US" ? "Market prices today" : "Prices in US$",
    cta: "Shop TCGplayer",
    href: goHref({ url: tcgUrl, source: "tcgplayer", market: "US" }, undefined, "home-browse-tcg"),
    // Cases first, a box between each (owner, 2026-12-31; lib/case-first.ts).
    tiles: casesFirst(ads.tcgplayer, name, (t) => t.cents).map((t) => tcgTile(t, market, "home-browse-tcg")).slice(0, BROWSE_MAX),
  };
  const ebay: AdSide = {
    title: e.live ? `Live ${GAME} listings on eBay` : `${GAME} on eBay`,
    sub: e.live ? "Buy It Now prices" : "Sealed boxes, packs and more",
    cta: "Shop eBay",
    href: ebaySearch(`${GAME} booster box`, market, "home-browse-ebay"),
    tiles: e.tiles.filter((t) => t.key !== heroEbay(e.tiles)?.key),
  };
  return <BrowseAdsView tcg={tcg} ebay={ebay} A={Buy} />;
}

export function HeroAd({ ads }: { ads: CardAds }) {
  const { market } = useMarket();
  if (!ADS_ON) return null;
  // eBay shows a sealed case (owner, 2026-12-31: "Cases first … Big ticket items"), TCGplayer the most opened box at US$40 to US$500.
  const other = heroEbay(ebayTiles(ads, market, "home-hero-ebay").tiles);
  const boxes = ads.tcgplayer.filter((t) => !isCaseName(t.name) && String(t.id) !== other?.key.slice(1));
  const box = boxes.find((t) => t.cents >= 4000 && t.cents <= 50000) ?? boxes[0] ?? null;
  return <HeroAdView tcg={box ? tcgTile(box, market, "home-hero-tcg") : null} ebay={other} A={Buy} />;
}
