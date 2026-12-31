// What the home page's moving section reads (lib/home-moving.ts), per market: the prepared Gold file, the deals, TCGplayer's falls and the
// week's restocks. Committed files the site already reads, one call each, no network.
import { SITE } from "@/site.config";
import { deals, movers, productById, setById, storeDealsIn } from "./data";
import { money } from "./format";
import { readGold } from "./gold-file";
import { rankBy } from "./home-demand";
import { movingBoards, MOVING_ROWS, type MovingBoard, type MovingRow } from "./home-moving";
import { imageAt } from "./image";
import { movingCases } from "./moving-cases";
import { shortName } from "./names";
import { readRestocks } from "./restocks";
import { heroItem } from "./sealed-hero";
import { MARKETS, type Market, type Product } from "./site-types";

const row = (p: Product, price: string, badge: string, tone: MovingRow["tone"]): MovingRow => ({ slug: p.slug, title: shortName(p.name), sub: setById(p.setId)?.name ?? null, img: imageAt(p.image, "200w"), price, badge, tone });
const STORE = new Map(SITE.stores.map((s) => [s.key as string, s]));

/** The US: the deals the "Today's top deals" row had (below TCGplayer's market). Elsewhere: below that market's own middle store. */
function savings(m: Market): MovingRow[] {
  if (m !== "US") return storeDealsIn(m, MOVING_ROWS).map((d) => row(d.p, money(d.offer.cents, d.offer.currency), `Save ${d.saving}%`, "down"));
  const seen = new Set<number>();
  const one = deals(24).filter((d) => !seen.has(d.p.id) && seen.add(d.p.id));
  return rankBy(one, (d) => d.p).map((d) => row(d.p, money(d.offer.cents, d.offer.currency), `${d.saving}% under market`, "down"));
}

/** Products a store of this market sold out of and has again, newest first, at the market's cheapest store price today. */
function backs(m: Market): MovingRow[] {
  const seen = new Set<number>();
  return (readRestocks()?.events ?? []).flatMap((e) => {
    const p = STORE.get(e.s)?.market === m && !seen.has(e.p) ? productById(e.p) : null;
    const price = p ? heroItem(p).prices[m] : null;
    if (!p || !price || price.preorder) return [];
    seen.add(e.p);
    return [row(p, money(price.cents, price.currency), "Back in stock", "up")];
  });
}

export function homeMoving(): Partial<Record<Market, MovingBoard[]>> {
  // TCGplayer's own market price is a US price in US$, so its falls are a US board.
  const drops = movers(7, 500).down.slice(0, MOVING_ROWS).map((x) => row(x.p, money(x.cents), `\u2212${Math.max(1, Math.round(Math.abs(x.change)))}%`, "down"));
  const out: Partial<Record<Market, MovingBoard[]>> = {};
  for (const m of MARKETS) {
    const boards = movingBoards(m, { cases: movingCases(m), gold: readGold(m), savings: savings(m), drops: m === "US" ? drops : [], backs: backs(m) });
    if (boards.length) out[m] = boards;
  }
  return out;
}
