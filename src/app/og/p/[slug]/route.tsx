import { ImageResponse } from "next/og";
import { SITE } from "@/site.config";
import { priceOf, productBySlug } from "@/lib/data";
import { money } from "@/lib/format";
import { storeName } from "@/lib/share";
import { photoCard, plateData } from "@/lib/og-photo-card";

// /og/p/<slug>: a product page's og:image with the product's own photo and the cheapest in-stock US store price (owner, 2026-12-18:
// "good link thumbnails"; MTG Compare's /og/p, 2026-12-09). Drawn per request from the public data files and kept by Vercel's CDN
// for a week, never ISR, nothing prerendered: only links someone shares are ever fetched. No photo or an unknown product falls back
// to the site's plain card. A photo that failed (timeout, 403) is held one minute, so Reddit's crawler gets the photo next time.
export const dynamic = "force-dynamic";

const CDN = "public, s-maxage=604800, stale-while-revalidate=86400";
const MISSED = "public, s-maxage=60";

export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  const p = /^[a-z0-9][a-z0-9-]{0,119}$/.test(params.slug) ? productBySlug(params.slug) : null;
  const photo = p ? await plateData(p.image) : null;
  const open = p
    ? priceOf(p.id).offers.filter((o) => o.market === "US" && o.inStock && o.cents > 0 && o.source !== "ebay" && o.source !== "tcgplayer" && o.source !== "amazon")
    : [];
  const cheapest = open.slice().sort((a, b) => a.cents - b.cents)[0];
  const stores = new Set(open.map((o) => o.source)).size;
  const res =
    p && photo
      ? photoCard({
          photo,
          name: p.name,
          best: cheapest ? { price: money(cheapest.cents, cheapest.currency), store: storeName(cheapest) } : null,
          compared: stores ? `${stores} US ${stores === 1 ? "store" : "stores"} in stock · checked daily` : "US, UK, Canada and Australia stores compared",
        })
      : new ImageResponse(
          (
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", background: SITE.theme.brand, color: "#fff", padding: 80, fontFamily: "sans-serif" }}>
              <div style={{ display: "flex", fontSize: 88, fontWeight: 800 }}>{SITE.name}</div>
              <div style={{ display: "flex", fontSize: 40, marginTop: 20 }}>{SITE.tagline}</div>
            </div>
          ),
          { width: 1200, height: 630 },
        );
  const missed = !!p && !!p.image && !photo;
  res.headers.set("Cache-Control", missed ? "public, max-age=60" : "public, max-age=3600");
  res.headers.set("CDN-Cache-Control", missed ? MISSED : CDN);
  res.headers.set("Vercel-CDN-Cache-Control", missed ? MISSED : CDN);
  return res;
}
