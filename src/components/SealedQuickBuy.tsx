"use client";
// A set's booster boxes and sealed with a buy button each, at the top of its
// set page. Reddit posts and searches land on set pages, which listed sealed
// only as tiles: YGO Compare's set page took most of its visitors in October
// and turned 4% of them into a store click. DexCompare (~44%) puts the best
// price and its button on the first screen; this does the same per product,
// in the visitor's market, through /go like every buy button (from=set_quickbuy).
import { useEffect, useState } from "react";
import Link from "@/components/Link";
import { goHref, subId, tagged } from "@/lib/affiliate";
import { CartAddButton } from "./cart/CartAddButton";
import { orderable } from "@/lib/product-page";
import { money } from "@/lib/format";
import { MARKET_LABEL, type Market, type Offer } from "@/lib/site-types";
import type { HeldEbay } from "@/lib/ebay-turn";
import { useMarket } from "./ClientPrefs";
import { ebayTurnLink } from "./ebay-turn-link";
import { sourceName } from "./PriceTable";

export interface QuickBuyItem {
  id: number;
  slug: string;
  name: string;
  image: string | null;
  /** summaryOf(id).best: the cheapest in-stock offer per market, plus TCGplayer. */
  best: Offer[];
  stores: number;
  /** A case or a US$600+ row (lib/case-list.ts ebayButtonOf): eBay's own button beside the other one. */
  ebay?: { held?: HeldEbay } | null;
  /** The booster box's single pack (lib/packs.ts), when the set has one: what one pack costs. */
  pack?: { slug: string; best: Offer[] } | null;
}

/**
 * `paidFirst` (singles card pages, owner 2026-12-17: boxes and cases, TCGplayer and eBay rows first): the button is TCGplayer's when
 * it can be ordered, and a cheaper local store in the same currency is named beside it. Without it: the cheapest local store.
 */
export function SealedQuickBuy({ items, title, from = "set_quickbuy", paidFirst = false }: { items: QuickBuyItem[]; title: string; from?: string; paidFirst?: boolean }) {
  const { market } = useMarket();
  if (!items.length) return null;
  return (
    <section className="card-surface overflow-hidden" data-quickbuy>
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink-800 bg-ink-850 px-4 py-2.5">
        <h2 className="text-base font-bold">{title}</h2>
        <span className="text-xs text-muted">Prices for {MARKET_LABEL[market]} · change market at the top</span>
      </div>
      <ul className="divide-y divide-ink-800">
        {items.map((p) => {
          const local = p.best.find((o) => o.market === market && orderable(o) && o.source !== "tcgplayer");
          const tcg = p.best.find((o) => o.source === "tcgplayer" && orderable(o));
          // Every row leads with TCGplayer's button when it can be ordered there, in any market, with the shops' price named beside it when
          // that is lower or in the visitor's own money (owner, 2027-01-02: "number 1 TCG Player, number 2 would be eBay").
          const paid = paidFirst || !!tcg;
          const o = paid ? tcg ?? local ?? null : local ?? tcg ?? null;
          const cheaper = tcg && o === tcg && local && (local.currency !== tcg.currency || local.cents < tcg.cents) ? local : null;
          return (
            <li key={p.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 px-3 py-3 sm:px-4">
              {p.image ? <img src={p.image} alt={p.name} className="qb-photo object-contain sm:row-span-2" loading="lazy" /> : <span className="qb-photo sm:row-span-2" />}
              <Link href={`/card/${p.slug}`} className="col-span-2 text-sm font-semibold [overflow-wrap:anywhere] hover:underline sm:col-span-1">{p.name}</Link>
              <div className="col-span-2 min-w-0 [overflow-wrap:anywhere] sm:col-span-1 sm:col-start-2 sm:row-start-2">
                <p className="text-xs text-muted">
                  {o ? <>{o.source === "tcgplayer" ? "" : "From "}<b className="text-base text-fg tabular-nums">{o.currency === "USD" && market !== "US" ? "US" : ""}{money(o.cents, o.currency)}</b>{o.source === "tcgplayer" && <> on TCGplayer <span className="ad-pill">Ad</span></>}</> : "No live price in your market yet"}
                  {cheaper && <> · from {money(cheaper.cents, cheaper.currency)} at a store</>}
                  <Link href={`/card/${p.slug}`} className="link block py-1">{p.stores > 1 ? `Compare ${p.stores} stores` : "Price history"}</Link>
                </p>
                {p.pack && <PackLine pack={p.pack} market={market} />}
              </div>
              <div className="col-start-3 row-start-2 flex flex-col items-end gap-2 sm:row-span-2 sm:row-start-1">
              {o?.source === "tcgplayer" ? (
                <span className="inline-flex items-center gap-1 sm:gap-2">
                  <CartAddButton href={tagged(o.url, subId(o.market, "set_quickbuy_cart", p.id), { checkout: true })} productUrl={o.url} storeName={sourceName(o)} title={p.name} priceCents={o.cents} currency={o.currency} image={p.image} className="text-muted" />
                  <a href={goHref(o, p.id, from)} rel="sponsored nofollow noopener" target="_blank" aria-label={`${o.preorder ? "Pre-order" : "Buy now"} ${p.name} at ${sourceName(o)}`} className="btn-soft min-h-11 shrink-0 whitespace-nowrap">
                    {o.preorder ? "Pre-order" : "Buy now"} <span aria-hidden="true">↗</span>
                  </a>
                </span>
              ) : (
                <Link href={`/card/${p.slug}`} className={`${o ? "btn-soft" : "btn-ghost"} min-h-11 px-3 py-1.5`}>{o ? "See prices" : "Compare"}</Link>
              )}
                {p.ebay && <EbayButton id={p.id} slug={p.slug} name={p.name} held={p.ebay.held} from={from} />}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** "Single pack from $4.49": the pack's cheapest in-stock price in the visitor's market, else TCGplayer's. */
function PackLine({ pack, market }: { pack: NonNullable<QuickBuyItem["pack"]>; market: Market }) {
  const local = pack.best.find((o) => o.market === market && orderable(o) && o.source !== "tcgplayer");
  const tcg = pack.best.find((o) => o.source === "tcgplayer" && orderable(o));
  const o = local ?? tcg;
  if (!o) return null;
  return (
    <p className="text-xs text-muted">
      Single pack{o.preorder ? " pre-order" : ""} from <b className="tabular-nums text-fg">{o.currency === "USD" && market !== "US" ? "US" : ""}{money(o.cents, o.currency)}</b>
      {" · "}
      <Link href={`/card/${pack.slug}`} className="link">compare pack prices</Link>
    </p>
  );
}

/** A case's way to eBay: the held listing with its price while fresh, else a tagged search and no price. */
function EbayButton({ id, slug, name, held, from }: { id: number; slug: string; name: string; held?: HeldEbay; from: string }) {
  const { market } = useMarket();
  // The clock is read in the browser: the page is one cached copy, and an eBay price is shown for 26 hours only.
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => setNow(Date.now()), []);
  const link = ebayTurnLink({ id, slug, name, image: null, cents: 0, currency: "USD", url: "", ref: null, eb: held }, market, now ?? Number.MAX_SAFE_INTEGER, `${from}_ebay`);
  return (
    <a href={link.href} rel="sponsored nofollow noopener" target="_blank" aria-label={`${name} on eBay${link.price ? `, ${link.price}` : ""}`} className="btn-soft min-h-11 shrink-0 justify-center whitespace-nowrap">
      eBay{link.price && <b className="tabular-nums">{link.price}</b>} <span aria-hidden="true">↗</span>
    </a>
  );
}
