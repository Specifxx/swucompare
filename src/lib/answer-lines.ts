// The first line under a page's heading: today's answer in one sentence (owner, 2026-12-22, AEO: "we need to focus"). Free ChatGPT
// answers from its own index, which keeps a page's address, its title and about 200 characters from the heading on, and nine in ten of
// those answers open no page at all. So whatever stands here is what an assistant knows of the page. It was "Every store we track with
// a … listing"; now it is what is cheapest, where, on which day, and who checked. Ported from TCG Prices (tcgcompare #487), without its
// single-card lines.
//
// Every number is one the page already shows. A store is a store: never TCGplayer, eBay or Amazon (NOT_A_STORE, lib/hub-snippet.ts), and
// "cheapest" is always "in US stores", never "in the US": a TCGplayer seller often asks less, and the same page's table says so. TCGplayer's
// own price is named as TCGplayer's. A price is in its market's own currency, never converted. Our name stands early in the line of a page
// whose title does not carry it: an answer can only credit a name it was given.
// Pure (tests/answer-lines.test.ts); drawn, in the visitor's own market, by components/AnswerLine.tsx.
import { SITE } from "@/site.config";
import { partsText, type MarketLines, type Part } from "@/lib/answer-parts";
import { money } from "@/lib/format";
import { NOT_A_STORE, type HubItem } from "@/lib/hub-snippet";
import { orderable } from "@/lib/product-page";
import { longDate } from "@/lib/preorders";
import { CURRENCY, MARKETS, type Market, type Offer } from "@/lib/site-types";

type NameOf = (o: Offer) => string;
const PLACE: Record<Market, { place: string; adjective: string }> = {
  US: { place: "the US", adjective: "US" },
  UK: { place: "the UK", adjective: "UK" },
  CA: { place: "Canada", adjective: "Canadian" },
  AU: { place: "Australia", adjective: "Australian" },
  EU: { place: "Europe", adjective: "European" },
  SG: { place: "Singapore", adjective: "Singapore" },
};
/** "US$149.97", "£119.95": the page serves six markets, so a dollar always says whose. */
const amount = (cents: number, currency = "USD") => `${currency === "USD" ? "US" : ""}${money(cents, currency)}`;
const price = (cents: number, currency = "USD"): Part => ({ price: amount(cents, currency) });
/** The day of an ISO time ("2026-12-21T23:56:51Z" -> "21 December 2026"); null when it cannot be read, never guessed. */
export const dayOf = (iso: string | null | undefined): string | null => (iso && /^\d{4}-\d{2}-\d{2}/.test(iso) && Number.isFinite(Date.parse(iso)) ? longDate(iso.slice(0, 10)) : null);
const onDay = (day: string | null): Part[] => (day ? [" on ", { date: day }] : [" today"]);
const checkedBy = (day: string | null): Part[] => [`, checked by ${SITE.name}`, ...onDay(day), ": "];
const list = (items: Part[][]): Part[] => items.flatMap((x, i) => (i ? [", ", ...x] : x));
const count = (n: number) => n.toLocaleString("en-US");

/** The market's orderable store rows, cheapest first: `pre` false = in stock only, true = pre-orders (an unreleased set's every row is one). */
const storeRows = (offers: readonly Offer[], market: Market, pre: boolean): Offer[] =>
  offers.filter((o) => o.market === market && o.currency === CURRENCY[market] && orderable(o) && !!o.preorder === pre && !NOT_A_STORE.has(o.source)).sort((a, b) => a.cents - b.cents);
/** TCGplayer's own row in the market, as the price table shows it: a marketplace, so it is only ever "on TCGplayer". */
const tcgplayerRow = (offers: readonly Offer[], market: Market): Offer | undefined =>
  offers.find((o) => o.source === "tcgplayer" && o.market === market && o.currency === CURRENCY[market] && orderable(o));

/** What people ask for first; every other type (loose packs among them) after these. */
const ASKED_FOR = ["Booster Box", "Elite Trainer Box", "Bundle", "Starter Deck", "Structure Deck", "Commander Deck", "Collection", "Tin", "Deck", "Deck Display", "Case"];
const rank = (type: string): number => ASKED_FOR.indexOf(type) + 1 || ASKED_FOR.length + 1;
/** The product people mean by a type: the booster box, not the Collector, Double Pack or mini one filed beside it. */
const PLAIN = /^(?:play )?(?:booster (?:box|display|pack)|bundle|elite trainer box|starter deck)(?: \[1st edition\])?$/i;

interface Row { type: string; label: string; cents: number; store: string }

/** One row per type, what people ask for first: the plain product when the set has it open, else the cheapest. */
export function askedFirst<T extends Pick<Row, "type" | "label" | "cents">>(rows: readonly T[], n = 2): T[] {
  const best = [...new Set(rows.map((x) => x.type))].map((type) => {
    const of = rows.filter((x) => x.type === type);
    const plain = of.filter((x) => PLAIN.test(x.label));
    return [...(plain.length ? plain : of)].sort((a, b) => a.cents - b.cents)[0];
  });
  return best.sort((a, b) => rank(a.type) - rank(b.type) || a.cents - b.cents).slice(0, n);
}

/** A product's name without its set: "Star Trek - Play Booster Display" in Star Trek -> "Play Booster Display". The whole name when in doubt. */
export function withoutSet(name: string, set: string): string {
  const at = set ? name.toLowerCase().indexOf(set.toLowerCase()) : -1;
  if (at < 0 || (at > 0 && !/[:–—-]\s*$/.test(name.slice(0, at)))) return name;
  const rest = name.slice(at + set.length);
  const label = rest.replace(/^[\s:–—-]+/, "").trim();
  return !label || !/^[\s:–—-]/.test(rest) || /^\d/.test(label) ? name : label;
}

/** The set's booster box as people mean it: the plain one, never the Collector or Double Pack beside it; else the cheapest. */
export function plainBox<T extends { name: string; sealedType: string | null; tcgCents: number | null }>(products: readonly T[], set: string): T | null {
  const rows = products.flatMap((p) => (p.sealedType === "Booster Box" && p.tcgCents ? [{ p, type: "Booster Box", label: withoutSet(p.name, set), cents: p.tcgCents }] : []));
  return askedFirst(rows, 1)[0]?.p ?? null;
}

/** What an assistant's index keeps of a page, counted from its heading (the note at the top). */
const KEPT = 200;
/**
 * A line starts by saying again what its page is about, to be quotable alone. Where the heading's name said twice pushes the first price past
 * what an index keeps, `bare` starts it: the heading right above has said the name.
 */
const fitted = (heading: string, named: string, bare: string, rest: Part[]): Part[] => {
  const upToPrice = rest.slice(0, rest.findIndex((x) => typeof x !== "string" && "price" in x) + 1);
  return [`${heading} ${named}${partsText(upToPrice)}`.length <= KEPT ? named : bare, ...rest];
};

export interface AnswerProduct {
  /** The product's short name, as its tile shows it. */
  name: string;
  sealedType: string | null;
  tcgCents: number | null;
  /** The product's offers as its page shows them (lib/product-page.ts productOffers). */
  offers: readonly Offer[];
}
export interface SetInput {
  /** The set in its game's words ("Pokémon Flowing Fists", lib/game-seo.ts setPhrase) and its bare name, as products carry it. */
  phrase: string;
  set: string;
  /** The heading of the page the line is for. */
  heading: string;
  upcoming: boolean;
  products: readonly AnswerProduct[];
  day: string | null;
  storeName: NameOf;
}

/**
 * /sets/<set> and /preorders/<set>: the cheapest booster box and Elite Trainer Box (or what the set has), each with the store that has it.
 * With no store in the market, TCGplayer's market price (what copies lately sold for), and that no store does.
 */
export function setAnswer(i: SetInput, market: Market): Part[] {
  const m = PLACE[market];
  const typed = i.products.flatMap((p) => (p.sealedType && p.sealedType !== "Other" ? [{ ...p, type: p.sealedType }] : []));
  // The type alone ("Booster Box") names a product only when the set has one of it; else its own name does, without the set's.
  const several = new Set(typed.filter((p) => typed.some((q) => q !== p && q.type === p.type)).map((p) => p.type));
  const labelOf = (p: (typeof typed)[number]) => (several.has(p.type) ? withoutSet(p.name, i.set) : p.type);
  const top = askedFirst(
    typed.flatMap((p): Row[] => {
      const o = storeRows(p.offers, market, false)[0] ?? (i.upcoming ? storeRows(p.offers, market, true)[0] : undefined);
      return o ? [{ type: p.type, label: labelOf(p), cents: o.cents, store: i.storeName(o).trim() }] : [];
    }),
  );
  const what = i.upcoming ? "pre-orders" : "prices";
  const state = i.upcoming ? "open for pre-order" : "in stock";
  if (top.length) return fitted(i.heading, `Cheapest ${i.phrase} ${what}`, `Cheapest ${what}`, [` in ${m.adjective} stores`, ...checkedBy(i.day), ...list(top.map((x) => [`${x.label} `, price(x.cents, CURRENCY[market]), ` at ${x.store}`])), "."]);
  const ref = askedFirst(typed.flatMap((p) => (p.tcgCents ? [{ type: p.type, label: labelOf(p), cents: p.tcgCents }] : [])), 1)[0];
  const sold = "TCGplayer's market price";
  if (ref) return fitted(i.heading, `${sold} for ${i.phrase}`, sold, [...onDay(i.day), `: ${ref.label} `, price(ref.cents), `. No ${m.adjective} store ${SITE.name} checks has any of it ${state}.`]);
  return [`${SITE.name} found no ${m.adjective} store with ${i.phrase} ${state}`, ...onDay(i.day), "."];
}

/** /preorders: the three releases the most stores take orders for, each at its cheapest booster box; with no box open anywhere, at what it has. */
export function preordersAnswer(sets: readonly SetInput[], market: Market): Part[] {
  const rowsOf = (p: AnswerProduct) => [...storeRows(p.offers, market, false), ...storeRows(p.offers, market, true)];
  const releases = (boxesOnly: boolean) =>
    sets
      .flatMap((s) => {
        const open = s.products.flatMap((p) => (p.sealedType && (!boxesOnly || p.sealedType === "Booster Box") && rowsOf(p).length ? [{ type: p.sealedType, label: withoutSet(p.name, s.set), cents: rowsOf(p)[0].cents }] : []));
        const first = askedFirst(open, 1)[0];
        // A release that is one product ("Armory Deck: Min") is named once.
        const name = boxesOnly || !first || first.label === s.set ? s.phrase : `${s.phrase} ${first.label}`;
        return first ? [{ name, cents: first.cents, stores: new Set(s.products.flatMap((p) => rowsOf(p).map((o) => o.source))).size }] : [];
      })
      .sort((a, b) => b.stores - a.stores)
      .slice(0, 3);
  const boxes = releases(true);
  const top = boxes.length ? boxes : releases(false);
  if (!top.length) return [];
  return [`Cheapest ${boxes.length ? "booster box " : ""}pre-orders in ${PLACE[market].adjective} stores`, ...checkedBy(sets[0].day), ...list(top.map((r) => [`${r.name} `, price(r.cents, CURRENCY[market])])), "."];
}

export interface GameInput {
  short: string;
  items: readonly HubItem[];
  /** The one product type the page is about (/sealed/<type>); left out, the first type people ask for that is in stock. */
  type?: string;
  day: string | null;
  today: string;
  storeName: NameOf;
}
/** "booster box", "prerelease kit"; "Illumineer's Trove" keeps its capitals. */
const typeWord = (type: string) => (type === "Prerelease" ? "prerelease kit" : /[A-Z].*'/.test(type) ? type : type.toLowerCase());

/** /sealed and /sealed/<type>: the cheapest booster box in stock (or the type asked for), and how many there are. */
export function gameAnswer(i: GameInput, market: Market): Part[] {
  const m = PLACE[market];
  const out = i.items.filter((x) => !x.upcoming && !!x.releasedOn && x.releasedOn <= i.today && !!x.sealedType && (i.type ? x.sealedType === i.type : x.sealedType !== "Other"));
  const open = out.flatMap((x): Row[] => {
    const o = storeRows(x.best, market, false)[0];
    return o ? [{ type: x.sealedType as string, label: x.name, cents: o.cents, store: i.storeName(o).trim() }] : [];
  });
  const first = askedFirst(open, 1)[0];
  if (!first) {
    if (!i.type) return [];
    const newest = out.filter((x) => x.tcgCents).sort((a, b) => b.releasedOn!.localeCompare(a.releasedOn!))[0];
    return [
      `${SITE.name} found no ${i.short} ${typeWord(i.type)} in stock at a store in ${m.place}`,
      ...onDay(i.day),
      ".",
      ...(newest ? [` TCGplayer's market price for the newest, ${newest.name}: `, price(newest.tcgCents!), "."] : []),
    ];
  }
  const same = open.filter((x) => x.type === first.type).sort((a, b) => a.cents - b.cents);
  const low = same[0];
  return [
    `Cheapest ${i.short} ${typeWord(low.type)} in stock in ${m.adjective} stores`,
    ...checkedBy(i.day),
    `${low.label}, `,
    price(low.cents, CURRENCY[market]),
    ` at ${low.store}.`,
    ...(same.length > 1 ? [` ${count(same.length)} are in stock, up to `, price(same[same.length - 1].cents, CURRENCY[market]), "."] : []),
  ];
}

export interface ProductInput {
  name: string;
  upcoming: boolean;
  offers: readonly Offer[];
  day: string | null;
  /** The day a store was last read, when known (lib/store-checked.ts). */
  dayRead: (o: Offer) => string | null;
  storeName: NameOf;
}

/**
 * /card/<product>: the cheapest store that can send it now (else its cheapest pre-order), on the day that store was read, with TCGplayer's
 * price beside it when that is lower: the table below calls that row the best price, and one page never says two things. With no store in
 * the market it is TCGplayer's price that answers, and only then a store abroad.
 *
 * The heading ("<name> price") stands right above and the line says the name again, to be quotable alone. A long name said twice pushes
 * the price out of what an index keeps (1,180 of TCG Prices' 5,051 products, 2026-12-22), so then the heading's is enough.
 */
export function productAnswer(i: ProductInput, market: Market): Part[] {
  const best = (m: Market) => storeRows(i.offers, m, false)[0] ?? storeRows(i.offers, m, true)[0];
  const heading = `${i.name} price`;
  const o = best(market);
  const tcg = tcgplayerRow(i.offers, market);
  if (o) {
    const cheapest = `Cheapest ${o.preorder ? "pre-order" : "in-stock"} price`;
    const under: Part[] = tcg && tcg.cents < o.cents ? [" (", price(tcg.cents, tcg.currency), " on TCGplayer)"] : [];
    return fitted(heading, `${cheapest} for ${i.name}`, cheapest, [` in ${PLACE[market].adjective} stores`, ...checkedBy(i.dayRead(o) ?? i.day), price(o.cents, o.currency), ` at ${i.storeName(o).trim()}`, ...under, ", before shipping."]);
  }
  const state = i.upcoming ? "open for pre-order" : "in stock";
  const other = MARKETS.flatMap((m) => best(m) ?? [])[0];
  const abroad: Part[] = other ? [` In ${PLACE[other.market].place}: `, price(other.cents, other.currency), ` at ${i.storeName(other).trim()}.`] : [];
  if (tcg) return fitted(heading, `${i.name} on TCGplayer`, "On TCGplayer", [...checkedBy(i.dayRead(tcg) ?? i.day), price(tcg.cents, tcg.currency), `, before shipping. No ${PLACE[market].adjective} store we check has it ${state}.`, ...abroad]);
  const none = (whose: string) => `${SITE.name} found no ${whose}store with ${i.name} ${state}`;
  if (other) return [none(`${PLACE[market].adjective} `), ...onDay(i.day), ".", ...abroad];
  return [none(""), ...onDay(i.day), i.offers.some(orderable) ? ", only marketplace sellers." : "."];
}

/** A booster box as the home page weighs it (lib/home-line.ts): its whole name, its name without the set, its offers. */
export interface WantedBox { name: string; label: string; offers: readonly Offer[] }

/**
 * The home page: the booster box people open most that a store in the market has in stock, and that store. Of the three they open most the
 * plain one speaks for the game. Never "the cheapest box": that is often a listing filed as the wrong product.
 */
export function wantedAnswer(boxes: readonly WantedBox[], market: Market, day: string | null, storeName: NameOf): Part[] {
  const open = boxes.flatMap((b) => storeRows(b.offers, market, false).slice(0, 1).map((o) => ({ ...b, o }))).slice(0, 3);
  const box = open.find((b) => PLAIN.test(b.label)) ?? open[0];
  return box ? [`Cheapest ${box.name} in ${PLACE[market].adjective} stores`, ...checkedBy(day), price(box.o.cents, CURRENCY[market]), ` at ${storeName(box.o).trim()}.`] : [];
}

/** A shop whose own name ends in a full stop ("Geek & Co.") ends the sentence with it: one, never two. */
function oneStop(parts: readonly Part[]): Part[] {
  const joined: Part[] = [];
  for (const p of parts) {
    const last = joined[joined.length - 1];
    if (typeof p === "string" && typeof last === "string") joined[joined.length - 1] = last + p;
    else joined.push(p);
  }
  return joined.map((p) => (typeof p === "string" ? p.replace(/(?<!\.)\.\.(?=\s|$)/g, ".") : p));
}

/** One line per market, for components/AnswerLine.tsx to pick from. A market with nothing to say is left out. */
export function byMarket(line: (market: Market) => Part[]): MarketLines {
  return Object.fromEntries(MARKETS.map((m) => [m, oneStop(line(m))] as const).filter(([, parts]) => parts.length > 0));
}
