// "The cards worth pulling" on a sealed product's page and its set's page (2026-12-07, owner: "improve the features … make it
// very easy to use"). Someone deciding on a booster box asks what is in it worth money; the singles app holds every card's
// TCGplayer market price, and both sides carry TCGplayer's group id for a set, so the match is exact, never by name. The
// browser asks the singles app's open route `/group/<id>` (CDN-cached a day) and draws its most valuable cards, each linking
// to its own page under /singles. Pure helpers here (tests/chase-cards.test.ts).
import { cardImage, HAS_SINGLES_PAGES, SINGLES_API, tcgplayerProductUrl, type OpenCard } from "@/lib/card-collection";
import { goHref } from "@/lib/affiliate";
import { money } from "@/lib/format";

export interface GroupTop {
  game: string;
  gameName?: string;
  set: { slug: string; name: string; cards: number };
  top: OpenCard[];
}

export const groupTopApi = (groupId: number) => `${SINGLES_API}/group/${groupId}`;

const SLUG = /^[a-z0-9-]+$/;

export interface ChaseRow {
  href: string;
  name: string;
  no: string;
  img: string;
  price: string;
  /** The printing the price is for, when the card has more than one ("Holofoil"). */
  printing: string | null;
}

/** The rows to draw (at most `n`, most valuable first as the API sends them); null when the answer is unusable. */
/** A card's link: its page under /singles where the site has one, else its TCGplayer page through /go (tagged, counted). */
export const chaseHref = (game: string, set: string, c: Pick<OpenCard, "id" | "s">, pages = HAS_SINGLES_PAGES) =>
  pages ? `/singles/${game}/${set}/${c.s}` : goHref({ url: tcgplayerProductUrl(c.id), source: "tcgplayer", market: "US" }, c.id, "chase");

export function chaseRows(d: GroupTop | null | undefined, n = 8, pages = HAS_SINGLES_PAGES): { rows: ChaseRow[]; setHref: string | null; cards: number } | null {
  if (!d || !SLUG.test(d.game ?? "") || !SLUG.test(d.set?.slug ?? "") || !Array.isArray(d.top)) return null;
  const rows: ChaseRow[] = [];
  for (const c of d.top) {
    if (!SLUG.test(c.s)) continue;
    const prices = Object.entries(c.p ?? {}).filter(([, v]) => typeof v === "number" && v > 0);
    if (!prices.length) continue;
    const [printing, cents] = prices.sort((a, b) => b[1] - a[1])[0];
    if (!Number.isInteger(c.id) || c.id <= 0) continue;
    rows.push({ href: chaseHref(d.game, d.set.slug, c, pages), name: c.n, no: c.no, img: cardImage(c.id), price: money(cents), printing: prices.length > 1 ? printing : null });
    if (rows.length >= n) break;
  }
  return rows.length ? { rows, setHref: pages ? `/singles/${d.game}/${d.set.slug}` : null, cards: d.set.cards } : null;
}
