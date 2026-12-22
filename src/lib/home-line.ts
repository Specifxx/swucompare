// What the home page opens with (2026-12-22, AEO; DECISIONS.md, "The home page opens with a price"). Across our sites ChatGPT's readers open
// the home page more than any other page, about 570 times in the day we counted, and it said how many stores we read and never a price.
// The words are lib/answer-lines.ts's; this picks the box from today's data, the most opened first.
import { byMarket, dayOf, wantedAnswer, withoutSet, type WantedBox } from "@/lib/answer-lines";
import type { MarketLines } from "@/lib/answer-parts";
import { meta, priceOf, products, setById, worthFeaturing } from "@/lib/data";
import { seoSet, setPhrase } from "@/lib/game-seo";
import { rankProducts } from "@/lib/home-demand";
import { shortName } from "@/lib/names";
import { storeName } from "@/lib/share";
import type { Product } from "@/lib/site-types";

/** "Star Wars Unlimited Homeworlds Booster Display": the set as its players name it, then the product without it. */
function boxOf(p: Product): WantedBox {
  const short = shortName(p.name);
  const s = setById(p.setId);
  const label = s ? withoutSet(short, seoSet(s).name) : short;
  return { name: !s ? short : label === short ? setPhrase({ ...s, name: short, code: "" }) : `${setPhrase(s)} ${label}`, label, offers: priceOf(p.id).offers };
}

/** Twelve boxes, so a market where the first ones are sold out still has one. */
export function homeLine(): MarketLines {
  const boxes = rankProducts(products().filter((p) => p.kind === "sealed" && p.sealedType === "Booster Box" && worthFeaturing(p.id) && !setById(p.setId)?.upcoming));
  const wanted = boxes.slice(0, 12).map(boxOf);
  const day = dayOf(meta()?.updatedAt);
  return byMarket((m) => wantedAnswer(wanted, m, day, storeName));
}
