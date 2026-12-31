"use client";
// This site's tiles for "Suggested for you" (components/SuggestPanel.tsx; rules in lib/suggest-panel.ts, owner 2026-12-27 and 28: every
// visitor who isn't Premium, TCGplayer and eBay together). Behind the pop-up gate (lib/traffic-gate.ts): nothing runs until the site has
// the visitors for it. The daily data's own sealed tiles (/api/takeover, CDN-held, no eBay call): the rest of the set this visitor opened,
// then the most popular; never the product whose page this is. TCGplayer is always US$. eBay: the listings held for the visitor's own
// eBay, with their prices; with none, tagged searches with no price of ours. Every link goes through /go (from=suggest-tcg | suggest-ebay).
import { usePathname } from "next/navigation";
import { track } from "@vercel/analytics";
import { ebaySearchUrl, goHref } from "@/lib/affiliate";
import { casesFirst } from "@/lib/case-first";
import { tcgAdPrice } from "@/lib/ad-price";
import { money } from "@/lib/format";
import { claimPromptSlot } from "@/lib/prompt-slot";
import { CURRENCY, type Market } from "@/lib/site-types";
import { mixStores, slugsOf } from "@/lib/suggest-panel";
import { POPUPS_ON } from "@/lib/traffic-gate";
import { SITE } from "@/site.config";
import { NoPopupsForPremium } from "@/components/premium/NoPopupsForPremium";
import { useMarket } from "./ClientPrefs";
import { SuggestPanel, useSuggest, type SuggestItem } from "./SuggestPanel";

interface Tile { key: string; from: "page" | "viewed" | "set" | "hot"; href: string; image: string; name: string; cents: number; currency: string }

/** The product id in a pool tile's key ("e705070-0", "t705070"): one key a product, so the two shops never show the same one. */
const idOf = (t: Tile) => /^[et](\d+)/.exec(t.key)?.[1] ?? t.key;

async function load(path: string, seen: readonly string[], market: Market): Promise<{ items: SuggestItem[]; personal: boolean }> {
  const q = new URLSearchParams({ m: market });
  // The page's own product or set, else the newest one opened here (the route takes whichever of the two the slug names).
  const last = slugsOf(path)[0] ?? seen[0];
  if (last) {
    q.set("p", last);
    q.set("s", last);
    if (!slugsOf(path).length) q.set("v", "1");
  }
  const j = await fetch(`/api/takeover?${q}`)
    .then((r) => (r.ok ? (r.json() as Promise<{ ebay?: Tile[]; tcg?: Tile[] }>) : null))
    .catch(() => null);
  // Cases first, a box between each (owner, 2026-12-31; lib/case-first.ts).
  const pool = casesFirst((j?.tcg ?? []).filter((t) => t.from !== "page"), (t) => t.name, (t) => t.cents);
  const tcg = pool.map((t) => ({ key: idOf(t), href: t.href.replace("from=takeover-tcg", "from=suggest-tcg"), image: t.image, name: t.name, price: tcgAdPrice(t.cents, market) as string | null }));
  // Listings on the visitor's own eBay only: elsewhere the pool falls back to US ones, which charge US$ and may not ship.
  const live = casesFirst((j?.ebay ?? []).filter((t) => t.from !== "page" && t.currency === CURRENCY[market]), (t) => t.name, (t) => t.cents);
  const home = market === "UK" || market === "AU" || market === "CA" ? market : "US";
  const ebay = live.length
    ? live.map((t) => ({ key: idOf(t), href: t.href.replace("from=takeover-ebay", "from=suggest-ebay"), image: t.image, name: t.name, price: money(t.cents, t.currency) as string | null }))
    : pool.map((t) => ({ key: idOf(t), href: goHref({ url: ebaySearchUrl(`${SITE.gameShort} ${t.name}`, home), source: "ebay", market: home }, Number(idOf(t)) || undefined, "suggest-ebay"), image: t.image, name: t.name, price: null }));
  return { personal: [...pool, ...live].some((t) => t.from !== "hot"), items: mixStores(tcg, ebay) };
}

function Suggested() {
  const path = usePathname() || "/";
  const { market } = useMarket();
  const s = useSuggest(path);
  if (!s) return null;
  return (
    <SuggestPanel
      key={`${path}:${market}`}
      site="swu"
      path={path}
      view={s.view}
      claim={() => claimPromptSlot("suggest")}
      load={() => load(path, s.seen, market)}
      onEvent={(k, v) => {
        try {
          track("suggest", { k, v });
        } catch {
          /* analytics never gets in the way */
        }
      }}
    />
  );
}

/** Never for Premium members (owner, 2026-12-13): see NoPopupsForPremium. */
export function SuggestedForYou() {
  if (!POPUPS_ON) return null;
  return (
    <NoPopupsForPremium>
      <Suggested />
    </NoPopupsForPremium>
  );
}
