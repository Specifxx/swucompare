// What the home page, the Deal Finder, /movers and /restocks open with (2026-12-22, AEO; DECISIONS.md, "The home page opens with a price" and
// "The list pages open with their answer"). Across our sites ChatGPT's readers open the home page more than any other page, about 570 times
// in the day we counted, and it said how many stores we read and never a price.
// The words are lib/answer-lines.ts's; this picks the products from today's data, the most opened first.
import { byMarket, dayOf, dealAnswer, lowest, moversAnswer, nearLowest, restocksAnswer, wantedAnswer, withoutSet, type Moved, type WantedBox } from "@/lib/answer-lines";
import type { MarketLines, Part } from "@/lib/answer-parts";
import { deals, meta, priceOf, productById, products, setById, worthFeaturing, type Mover } from "@/lib/data";
import { seoSet, setPhrase } from "@/lib/game-seo";
import { rankBy, rankProducts } from "@/lib/home-demand";
import { shortName } from "@/lib/names";
import { readRestocks } from "@/lib/restocks";
import { storeName } from "@/lib/share";
import { CURRENCY, type Product } from "@/lib/site-types";

/** "Star Wars Unlimited Homeworlds Booster Display": the set as its players name it, then the product without it. */
function boxOf(p: Product): WantedBox {
  const short = shortName(p.name);
  const s = setById(p.setId);
  const label = s ? withoutSet(short, seoSet(s).name) : short;
  return { name: !s ? short : label === short ? setPhrase({ ...s, name: short, code: "" }) : `${setPhrase(s)} ${label}`, label, offers: priceOf(p.id).offers };
}

const spoken = (p: Product): string => boxOf(p).name;
const checkedDay = () => dayOf(meta()?.updatedAt);

/** Twelve boxes, so a market where the first ones are sold out still has one. */
export function homeLine(): MarketLines {
  const boxes = rankProducts(products().filter((p) => p.kind === "sealed" && p.sealedType === "Booster Box" && worthFeaturing(p.id) && !setById(p.setId)?.upcoming));
  const wanted = boxes.slice(0, 12).map(boxOf);
  const day = checkedDay();
  return byMarket((m) => wantedAnswer(wanted, m, day, storeName));
}

/** Past 45% under, a listing is far likelier the wrong product than a deal (lib/data.ts storeDealsIn). */
const MOST_UNDER = 45;
/** The Deal Finder: the US store deal people want most. It is its product's cheapest store, a second store asks about the same, and TCGplayer's
 *  own row, in the same table, does not ask less. */
export function dealLine(): Part[] {
  const open = deals(400).filter((d) => d.offer.market === "US" && d.saving <= MOST_UNDER && !setById(d.p.setId)?.upcoming);
  const d = rankBy(open, (x) => x.p).find(({ p, offer }) => {
    const { offers } = priceOf(p.id);
    const low = lowest(offers, "US");
    return !!low?.sure && low.o.cents === offer.cents && !offers.some((o) => o.source === "tcgplayer" && o.market === "US" && o.inStock && o.currency === "USD" && o.cents < offer.cents);
  });
  return dealAnswer(d ? { name: spoken(d.p), cents: d.offer.cents, store: storeName(d.offer).trim(), pct: d.saving } : null, checkedDay());
}

const asMoved = (m: Mover): Moved => ({ name: spoken(m.p), cents: m.cents, change: m.change });
/** /movers: the week's first riser and first faller, as its lists show them. */
export const moversLine = (w: { up: readonly Mover[]; down: readonly Mover[] }): Part[] => moversAnswer(w.up[0] ? asMoved(w.up[0]) : null, w.down[0] ? asMoved(w.down[0]) : null, checkedDay());

const TWO_DAYS = 2 * 86_400_000;
/** /restocks: of the last two days' rows, what people open most and the same store still has at the same price. Two in five came back far
 *  dearer than another store sells them (2026-12-22: a US$129.99 box of US$73.99): the list has them, the line does not. */
export function restocksLine(): MarketLines {
  const file = readRestocks();
  if (!file) return {};
  const since = Date.parse(file.updatedAt) - TWO_DAYS;
  const back = file.events.flatMap((e) => {
    const p = Date.parse(e.t) >= since ? productById(e.p) : undefined;
    const offers = p ? priceOf(p.id).offers : [];
    const o = offers.find((x) => x.source === e.s && x.cents === e.c && x.inStock && !x.stale && !x.preorder && x.currency === CURRENCY[x.market]);
    return p && o && nearLowest(o, offers) ? [{ p, o }] : [];
  });
  const ranked = rankBy(back, (b) => b.p).filter((b, k, all) => all.findIndex((x) => x.p.id === b.p.id && x.o.market === b.o.market) === k);
  const day = checkedDay();
  return byMarket((m) => restocksAnswer(ranked.filter((b) => b.o.market === m).map((b) => ({ name: spoken(b.p), cents: b.o.cents, store: storeName(b.o).trim() })), m, day));
}
