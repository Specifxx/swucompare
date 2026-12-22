// SWUCompare's daily price sync (DECISIONS.md 2026-12-18, "Fed by TCG Prices"). This site visits no store: every store
// row comes from TCG Prices' published Star Wars: Unlimited data (Specifxx/tcgcompare data/), joined by TCGplayer product id
// because both sites run the same engine and the same catalogue ids. What is kept:
//   - the Star Wars: Unlimited sets (catalog line "swu") and their sealed products
//   - every store and TCGplayer row of those products, and TCG Prices' eBay listings (owner, 2026-12-18: "we can get the prices
//     for ebay from tcgprices"), re-tagged with this site's customid (swu-<id>); never its Amazon rows. A product TCG Prices' pass
//     found nothing for keeps the tagged search with our labelled estimate (lib/estimate.ts).
//   - the stores that have a row here, each store's import status, the day's exchange rates
//   - price history, store lows, restocks and culled products of those sets (so an old URL still redirects)
// Run: TCGP_DIR=<checkout of Specifxx/tcgcompare> npx tsx scripts/sync-tcgprices.ts
import fs from "node:fs";
import path from "node:path";
import type { SummaryEntry } from "../src/lib/price-store";
import type { OfferTuple } from "../src/lib/offer-codec";

const LINE = "swu";
const DROP_SOURCES = new Set(["amazon"]);

const SRC = path.resolve(process.env.TCGP_DIR ?? "../tcgcompare");
const OUT = path.resolve("data");

const readJson = <T>(p: string, fallback: T): T => {
  try {
    return JSON.parse(fs.readFileSync(p, "utf8")) as T;
  } catch {
    return fallback;
  }
};
const writeJson = (p: string, v: unknown) => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(v));
};

interface SetRow { id: number; line?: string; slug: string }
interface ProductRow { id: number; setId: number; slug: string }
interface Stored { t: Record<string, unknown>; o: OfferTuple[]; c7: number | null; c30: number | null }

export function keepOffer(o: OfferTuple): boolean {
  return Array.isArray(o) && typeof o[0] === "string" && !DROP_SOURCES.has(o[0]);
}

/** An eBay listing from TCG Prices' pass, with EPN's customid switched from `tcgprices-…` to this site's own (`swu-…`). */
export function retagEbay(o: OfferTuple): OfferTuple {
  if (o[0] !== "ebay" || typeof o[3] !== "string") return o;
  const url = (o[3] as string).replace(/([?&]customid=)tcgprices(?=[-&]|$)/, "$1swu");
  const out = [...o] as unknown[];
  out[3] = url;
  return out as unknown as OfferTuple;
}

async function main() {
  const catalog = readJson<{ generatedAt: string; sets: SetRow[]; products: ProductRow[] } | null>(path.join(SRC, "data/public/catalog.json"), null);
  if (!catalog) throw new Error(`No TCG Prices catalogue at ${SRC}/data/public/catalog.json`);
  const sets = catalog.sets.filter((s) => s.line === LINE);
  const setIds = new Set(sets.map((s) => s.id));
  const products = catalog.products.filter((p) => setIds.has(p.setId));
  const productIds = new Set(products.map((p) => String(p.id)));
  if (products.length < 20) throw new Error(`Only ${products.length} Star Wars: Unlimited products in TCG Prices' catalogue: refusing to publish a thin site`);

  // The offer codec reads data/public/stores.json through site.config, so the store list is written first, from a raw scan.
  const rawBySet = new Map<number, Record<string, Stored>>();
  const usedStores = new Set<string>();
  for (const s of sets) {
    const raw = readJson<Record<string, Stored>>(path.join(SRC, `data/public/prices/${s.id}.json`), {});
    rawBySet.set(s.id, raw);
    for (const [pid, e] of Object.entries(raw)) if (productIds.has(pid)) for (const t of (e.o ?? []).filter(keepOffer)) if (t[0] !== "ebay" && t[0] !== "tcgplayer") usedStores.add(t[0] as string);
  }
  const stores = readJson<{ key: string }[]>(path.join(SRC, "data/public/stores.json"), []).filter((s) => usedStores.has(s.key));
  writeJson(path.join(OUT, "public/stores.json"), stores);
  const { decodeEntry, summarize } = await import("../src/lib/price-store");

  // Prices: one file per set, eBay and Amazon rows left behind, the summary rebuilt from what is kept.
  const pricesOut = path.join(OUT, "public/prices");
  fs.rmSync(pricesOut, { recursive: true, force: true });
  fs.mkdirSync(pricesOut, { recursive: true });
  const summary: Record<string, SummaryEntry> = {};
  let offers = 0;
  for (const s of sets) {
    const raw = rawBySet.get(s.id) ?? {};
    const kept: Record<string, Stored> = {};
    for (const [pid, e] of Object.entries(raw)) {
      if (!productIds.has(pid)) continue;
      const o = (e.o ?? []).filter(keepOffer).map(retagEbay);
      offers += o.length;
      kept[pid] = { ...e, o };
      summary[pid] = summarize(decodeEntry(kept[pid] as Parameters<typeof decodeEntry>[0]));
    }
    if (Object.keys(kept).length) writeJson(path.join(pricesOut, `${s.id}.json`), kept);
  }

  const meta = readJson<Record<string, unknown> & { stores?: Record<string, unknown> }>(path.join(SRC, "data/public/meta.json"), {});
  const metaStores = Object.fromEntries(Object.entries(meta.stores ?? {}).filter(([k]) => usedStores.has(k)));
  const inStockProducts = Object.values(summary).filter((e) => e.n > 0).length;

  writeJson(path.join(OUT, "public/catalog.json"), { generatedAt: catalog.generatedAt, sets, products });
  writeJson(path.join(OUT, "public/summary.json"), summary);
  writeJson(path.join(OUT, "public/meta.json"), {
    updatedAt: meta.updatedAt ?? new Date().toISOString(),
    fx: meta.fx ?? {},
    stores: metaStores,
    // TCG Prices' eBay pass (its keyset, its cap): the eBay rows above are its listings, so the ops check reads its pass.
    ebay: (meta as { ebay?: unknown }).ebay ?? null,
    counts: { cards: 0, sealed: products.length, offers, sets: sets.length },
    sealedFocused: true,
    source: { site: "tcgprices.app", at: meta.updatedAt ?? null, line: LINE },
  });

  // Culled: keep only this game's, so a product TCG Prices dropped still 301s to its set here.
  const culled = readJson<Record<string, { line?: string }>>(path.join(SRC, "data/public/culled.json"), {});
  writeJson(path.join(OUT, "public/culled.json"), Object.fromEntries(Object.entries(culled).filter(([, v]) => v.line === LINE)));

  const restocks = readJson<{ v: number; updatedAt: string; events: { p: number }[] }>(path.join(SRC, "data/public/restocks.json"), { v: 1, updatedAt: "", events: [] });
  writeJson(path.join(OUT, "public/restocks.json"), { ...restocks, events: restocks.events.filter((e) => productIds.has(String(e.p))) });

  // Hype first: until this site has visitors of its own, the home page and lists rank Star Wars: Unlimited products by what TCG
  // Prices' shoppers opened and clicked (the same slugs and /card/<slug> paths: the same engine). Our own demand replaces it
  // once RiftCompare's /api/demand/swu has data (scripts/pull-demand.sh).
  const own = readJson<{ status?: string; views?: Record<string, unknown> }>(path.join(OUT, "demand.json"), {});
  if (own.status !== "ok" || !Object.keys(own.views ?? {}).length || (own as { borrowed?: boolean }).borrowed) {
    const d = readJson<{ fetchedAt?: string; views?: Record<string, [number, number]>; clicks?: Record<string, [number, number]> }>(path.join(SRC, "data/demand.json"), {});
    const slugs = new Set(products.map((p) => p.slug));
    const views = Object.fromEntries(Object.entries(d.views ?? {}).filter(([k]) => slugs.has(k.split("/").filter(Boolean).pop() ?? "")));
    const clicks = Object.fromEntries(Object.entries(d.clicks ?? {}).filter(([k]) => slugs.has(k)));
    writeJson(path.join(OUT, "demand.json"), { site: "swu", status: "ok", borrowed: true, fetchedAt: d.fetchedAt ?? null, views, clicks });
  }

  // The stores' measured shipping (TCG Prices' copy of DexCompare's and MTG Compare's weekly checkout probes; lib/store-shipping.ts),
  // kept to the stores this site lists. Missing upstream: the old file stays rather than an empty one replacing it.
  const shipping = readJson<{ version?: number; stores?: Record<string, unknown> } | null>(path.join(SRC, "data/shipping/borrowed.json"), null);
  if (shipping?.version === 1 && shipping.stores) {
    const used = new Set(stores.map((s) => s.key));
    writeJson(path.join(OUT, "shipping/borrowed.json"), { ...shipping, stores: Object.fromEntries(Object.entries(shipping.stores).filter(([k]) => used.has(k))) });
  }

  for (const dir of ["history", "store-lows"]) {
    const out = path.join(OUT, dir);
    fs.rmSync(out, { recursive: true, force: true });
    fs.mkdirSync(out, { recursive: true });
    for (const s of sets) {
      const f = path.join(SRC, `data/${dir}/${s.id}.json`);
      if (fs.existsSync(f)) fs.copyFileSync(f, path.join(out, `${s.id}.json`));
    }
  }

  console.log(JSON.stringify({ sets: sets.length, products: products.length, offers, stores: stores.length, inStockProducts }));
}

if (process.argv[1] && /sync-tcgprices/.test(process.argv[1])) void main().catch((e) => { console.error(e); process.exit(1); });
