"use client";
// The product page's headline price (owner, 2026-12-22: "clean and easy to understand"): the cheapest store in the visitor's own market,
// the same row the table marks "Best price" (lib/price-rows.ts, worked out on the server for every market), with who sells it and whether
// shipping is in it. It used to be TCGplayer's market price, a reference nobody can buy at; that now sits on a small line below. With no
// store in stock here, the reference stays the headline.
import { money } from "@/lib/format";
import type { Market } from "@/lib/site-types";
import { useMarket } from "./ClientPrefs";

export interface Best {
  cents: number;
  currency: string;
  store: string;
  basis: "delivered" | "item";
  /** The shipping depends on the address: a "from" price. */
  from: boolean;
  preorder: boolean;
}

export function BestNow({ best, reference }: { best: Partial<Record<Market, Best>>; reference: string }) {
  const { market } = useMarket();
  const b = best[market];
  if (!b)
    return (
      <p>
        <span className="tabular font-display text-3xl font-bold text-ink">{reference}</span> <span className="text-sm text-muted">TCGplayer market</span>
      </p>
    );
  return (
    <p data-best-now={b.basis}>
      {b.from && <span className="mr-1.5 text-sm text-muted">from</span>}
      <span className="tabular font-display text-3xl font-bold text-ink">{money(b.cents, b.currency)}</span>{" "}
      <span className="text-sm text-muted">
        {b.preorder ? "pre-order " : ""}
        {b.basis === "delivered" ? "with shipping" : "before shipping"}, at <span className="font-medium text-ink">{b.store}</span>
      </span>
    </p>
  );
}
