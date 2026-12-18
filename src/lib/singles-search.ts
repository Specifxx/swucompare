// One search for both halves of the site (2026-12-07, owner: "make it very easy to use"). /search held sealed products only, so a
// visitor typing a card's name ("pikachu ex", "luffy OP01-120") on the main search found nothing to buy and never learned the
// singles half (/singles, 206 views a week) existed. The results page now also asks the singles app's open search
// (SINGLES_API, the same CORS-open, CDN-cached route the collection app reads) and lists the cards it finds, priced at
// TCGplayer's market price and labelled as such. Pure helpers here, so tests/singles-search.test.ts pins them.
import { CARD_GAMES, HAS_SINGLES_PAGES, OWN_GAME, SINGLES_API, tcgplayerProductUrl, type OpenHit } from "@/lib/card-collection";
import { goHref } from "@/lib/affiliate";
import { money } from "@/lib/format";

/** A game's name: the collection app's own label, else its slug in title case ("star-wars-unlimited" -> "Star Wars Unlimited"). */
export const singlesGameName = (slug: string) =>
  CARD_GAMES.find((g) => g.slug === slug)?.name ?? slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

/** How many single cards the sealed results page shows before "See all". */
export const SINGLES_SHOWN = 6;

export const singlesSearchApi = (q: string) => `${SINGLES_API}/search?q=${encodeURIComponent(q.trim().toLowerCase().slice(0, 80))}`;

/** The singles app's own results page for the same words (it reads ?q=). */
export const singlesSearchPage = (q: string, pages = HAS_SINGLES_PAGES): string | null => (pages ? `/singles/search?q=${encodeURIComponent(q.trim().slice(0, 80))}` : null);

/** A card's page in the singles app: /singles/<game>/<set>/<card>. Null when a part is missing or not a slug. */
export function singlesCardHref(h: Pick<OpenHit, "game" | "set" | "s">): string | null {
  const ok = (x: string) => /^[a-z0-9-]+$/.test(x);
  return ok(h.game) && ok(h.set) && ok(h.s) ? `/singles/${h.game}/${h.set}/${h.s}` : null;
}

export interface SingleRow {
  href: string;
  name: string;
  sub: string;
  img: string;
  /** TCGplayer's market price, said as such; null when the card has none. */
  price: string | null;
}

/** The rows to draw: linkable hits only, at most `n`, in the singles app's own order (best match, then value). */
export function singleRows(hits: readonly OpenHit[], n = SINGLES_SHOWN, pages = HAS_SINGLES_PAGES): SingleRow[] {
  const out: SingleRow[] = [];
  for (const h of hits) {
    // With no singles pages this is a one-game site: only its own game's cards, each to its TCGplayer page through /go.
    if (!pages && h.game !== OWN_GAME) continue;
    const href = pages ? singlesCardHref(h) : singlesCardHref(h) && Number.isInteger(h.id) && h.id > 0 ? goHref({ url: tcgplayerProductUrl(h.id), source: "tcgplayer", market: "US" }, h.id, "search-single") : null;
    if (!href) continue;
    out.push({
      href,
      name: h.no ? `${h.n} (${h.no})` : h.n,
      sub: pages ? `${h.setName} · ${singlesGameName(h.game)}` : h.setName,
      img: h.img,
      price: h.v > 0 ? money(h.v) : null,
    });
    if (out.length >= n) break;
  }
  return out;
}
