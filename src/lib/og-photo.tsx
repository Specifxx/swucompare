// The product share card with the product's own photo (owner, 2026-12-18: "good link thumbnails for these new websites"; ported from
// MTG Compare's lib/og/photo-card.tsx, 2026-12-09: Reddit link posts show only the title and this picture). The photo on a white
// plate, the product's name, the cheapest in-stock STORE price in the US (never eBay, TCGplayer or Amazon, never converted) with that
// store's name, and how many stores have it in stock. No real store price: no price at all.
import { ImageResponse } from "next/og";
import { SITE } from "@/site.config";

const PLATE = 534;

/** TCGplayer's 1000-pixel square fills the plate. */
export function plateUrl(url: string): string {
  return url.replace(/_(in_\d+x\d+|\d+w)\.(jpg|png)$/, "_in_1000x1000.jpg");
}

/** Only TCGplayer's own product photos (JPEG): every SWUCompare product photo is one. */
export function drawablePhoto(url: string | null | undefined): boolean {
  return !!url && /^https:\/\/tcgplayer-cdn\.tcgplayer\.com\/product\/\d+_/.test(url);
}

/** The photo as a data URI, or null on a timeout, an error, a huge file or a format satori cannot draw. */
export async function plateData(url: string | null, timeoutMs = 6000): Promise<string | null> {
  if (!url || !drawablePhoto(url)) return null;
  try {
    const res = await fetch(plateUrl(url), { headers: { accept: "image/png,image/jpeg;q=0.9" }, signal: AbortSignal.timeout(timeoutMs) });
    if (!res.ok) return null;
    const type = (res.headers.get("content-type") ?? "").split(";")[0].trim();
    if (type !== "image/png" && type !== "image/jpeg") return null;
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length === 0 || buf.length > 2_500_000) return null;
    return `data:${type};base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

export interface PhotoCard {
  photo: string;
  name: string;
  best: { price: string; store: string } | null;
  compared: string;
}

export function photoCard({ photo, name, best, compared }: PhotoCard): ImageResponse {
  const t = SITE.theme;
  const title = cut(name, 78);
  const size = title.length <= 30 ? 50 : title.length <= 52 ? 44 : 38;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f6f5f3", padding: 48, fontFamily: "sans-serif", color: "#17161a" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: PLATE, height: PLATE, flexShrink: 0, borderRadius: 32, background: "#ffffff", border: "2px solid #e4e1dc" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt="" width={PLATE - 40} height={PLATE - 40} style={{ width: PLATE - 40, height: PLATE - 40, objectFit: "contain" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", marginLeft: 44, width: 1200 - 96 - PLATE - 44 }}>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 800, color: t.brand }}>{SITE.name}</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", fontSize: size, fontWeight: 800, lineHeight: 1.08 }}>{title}</div>
            {best ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ display: "flex", fontSize: 24, fontWeight: 600, color: "#6b6670" }}>Cheapest store price today</div>
                <div style={{ display: "flex" }}>
                  <div style={{ display: "flex", padding: "6px 22px", borderRadius: 20, background: t.brand, color: "#ffffff", fontSize: 76, fontWeight: 800 }}>{best.price}</div>
                </div>
                <div style={{ display: "flex", fontSize: 28, fontWeight: 600 }}>at {cut(best.store, 30)}</div>
              </div>
            ) : (
              <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: "#6b6670" }}>Every store&apos;s price, compared</div>
            )}
          </div>
          <div style={{ display: "flex", fontSize: 26, fontWeight: 600, color: "#6b6670" }}>{compared}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
