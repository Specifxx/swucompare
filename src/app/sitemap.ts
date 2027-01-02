import type { MetadataRoute } from "next";
import { historyOf, indexSignals, meta, products, productsInSet, setById, setIndexable } from "@/lib/data";
import { productLastmod } from "@/lib/sitemap-lastmod";
import { posts } from "@/lib/posts";
import { preorderSetList, sealedHubIndexable, sealedHubs, sealedSets } from "@/lib/hubs";
import { preorderPath } from "@/lib/preorders";
import { SITE_URL } from "@/lib/site";
import type { Product } from "@/lib/site-types";
import { newestDate, offeredToGoogle } from "@/lib/sitemap-rules";
import { creatorsOn } from "@/lib/creators";
import { cardIndexable, rankForSitemap, sitemapProductCap } from "@/lib/indexing";
import { typeHubIndexable, gameTypeHubs, gameViews } from "@/lib/game-hubs";
import { saleIndexable } from "@/lib/sale-seasons";
import { SITE } from "@/site.config";
import { storeIndexable, storePath, storeStats } from "@/lib/store-pages";

export const revalidate = 86400;

// Sealed only (owner, 2026-11-06): the sitemap lists the strong pages and nothing else. The home page, the sealed
// hubs, every set that has sealed product, the pre-order pages, the guides and the few pages people search for, and
// each sealed product page that asks to be indexed (a reference price or a listing, or an upcoming set; never a pack
// insert: lib/indexing.ts). No card URL, no card hub and no retired tool: those 301 (next.config.js,
// lib/card-redirects.ts).
// Pages whose words do not change with the day's prices carry no lastmod: dating them "today" on every build is the
// re-dating to look fresh that Google's guidance calls search-engine-first (search-engine-first audit, 2026-11-19).
const PROSE_PAGES = new Set(["/about", "/methodology", "/list-your-store", "/advertise", "/how-we-pick-stores", "/creators", "/embed", "/tools/selling-fees"]);

export default function sitemap(): MetadataRoute.Sitemap {
  const at = meta()?.updatedAt ? new Date(meta()!.updatedAt) : new Date();
  const today = new Date().toISOString().slice(0, 10);
  // A product is dated the day its price last moved, a set or a kind of product by its newest product (lib/sitemap-rules.ts).
  const changed = (p: Product) => productLastmod(historyOf(p), at);
  const dated = (items: readonly Product[]) => {
    const d = newestDate(items.map(changed));
    return d ? { lastModified: d } : {};
  };
  // A new site (2026-12-18, Google's core update): only pages with something of their own. No tool, movers or seasonal page
  // until it has history and visitors; store pages only past storeIndexable.
  const fixed = ["", "/sealed", "/sets", "/releases", "/market", "/preorders", "/events", ...(saleIndexable("boxing-day", today) ? ["/boxing-day"] : []), ...(posts().length ? ["/blog"] : []), "/stores", "/about", "/methodology", "/tools/is-this-a-good-price", "/list-your-store", ...(creatorsOn() ? ["/creators"] : [])];
  return [
    ...fixed.map((p) => ({ url: `${SITE_URL}${p}`, ...(PROSE_PAGES.has(p) ? {} : { lastModified: at }), changeFrequency: "daily" as const, priority: p === "" ? 1 : 0.8 })),
    // Every game with a product today, and each of its product types with enough products to be a page worth finding.
    ...(gameViews().length ? ["/games", ...gameViews().map((v) => `/games/${v.line.slug}`)] : []).map((p) => ({ url: `${SITE_URL}${p}`, lastModified: at, changeFrequency: "daily" as const, priority: 0.9 })),
    ...gameViews().flatMap((v) => gameTypeHubs(v.line).filter((h) => typeHubIndexable(v.line.id, h.items.length)).map((h) => ({ url: `${SITE_URL}/games/${v.line.slug}/${h.slug}`, ...dated(h.items), changeFrequency: "daily" as const, priority: 0.8 }))),
    ...sealedHubs().filter((h) => sealedHubIndexable(h.slug)).map((h) => ({ url: `${SITE_URL}/sealed/${h.slug}`, ...dated(h.items), changeFrequency: "daily" as const, priority: 0.8 })),
    ...preorderSetList().map((s) => ({ url: `${SITE_URL}${preorderPath(s)}`, ...dated(productsInSet(s.id)), changeFrequency: "daily" as const, priority: 0.8 })),
    ...sealedSets().filter((s) => setIndexable(s.id)).map((s) => ({ url: `${SITE_URL}/sets/${s.slug}`, ...dated(productsInSet(s.id)), priority: 0.7 })),
    // Store pages with enough in stock to say something of their own (lib/store-pages.ts, DECISIONS.md 2026-11-28).
    ...SITE.stores.filter((st) => storeIndexable(storeStats().get(st.key))).map((st) => ({ url: `${SITE_URL}${storePath(st.key)}`, priority: 0.5 })),
    ...posts().map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: new Date(p.updated ?? p.date), priority: 0.6 })),
    ...rankForSitemap(
      products()
        .filter((p) => p.kind === "sealed")
        .map((p) => ({ p, s: indexSignals(p) }))
        .filter(({ p, s }) => cardIndexable(p, s, setById(p.setId))),
      sitemapProductCap(),
    ).map((p) => {
      // The day this product's reference price last moved, never "today" for every URL (lib/sitemap-lastmod.ts); no history, no lastmod.
      const lm = productLastmod(historyOf(p), at);
      return { url: `${SITE_URL}/card/${p.slug}`, ...(lm ? { lastModified: lm } : {}), priority: 0.6 };
    }),
  ].filter((e) => offeredToGoogle(new URL(e.url).pathname, today));
}
