// "See what's moving before you buy" (owner, 2026-12-28; components/home/HomeMoving.tsx): the home page's one section of moving prices, up to
// seven boards of real products. Pure: the page hands in the market's prepared Gold file, its deals, its price drops and its restocks, and
// nothing here reads or computes a price. A visitor without a plan reads the first two rows of each Gold tool, as in the Premium block this
// replaced; deals, drops and restocks are free pages and stay free. Ported from DexCompare's lib/home-moving.ts.
import { previewOf, type GoldFile, type ToolId } from "./gold-tools";
import { PLAN_SITE } from "./plan-config";
import type { Market } from "./site-types";

export const MOVING_ROWS = 4;
/** A board with fewer real products than this is not drawn. */
export const MOVING_MIN = 3;

export type MovingId = "cases" | "movers" | "vanishing-stock" | "price-gaps" | "savings" | "price-drops" | "back";
export interface MovingRow {
  slug: string;
  title: string;
  sub: string | null;
  img: string | null;
  price: string;
  /** What moved, in two or three words: "+34%", "9 → 4 stores", "44% under typical". */
  badge: string;
  tone: "up" | "down" | "warn" | "plain";
}
export interface MovingBoard {
  id: MovingId;
  label: string;
  line: string;
  /** Rows readable without the Gold plan; null = free, every row. */
  free: number | null;
  all: { href: string; text: string };
  rows: MovingRow[];
}
export interface MovingData {
  gold: GoldFile | null;
  /** This market's cases (lib/moving-cases.ts). */
  cases?: readonly MovingRow[];
  savings: readonly MovingRow[];
  drops: readonly MovingRow[];
  backs: readonly MovingRow[];
}

const FREE_ROWS = 2;
const GOLD: { id: ToolId & MovingId; label: string; line: string; text: string; row: (cells: string[]) => Pick<MovingRow, "price" | "badge" | "tone"> }[] = [
  { id: "movers", label: "Movers", line: "Up the most in the last 7 days", text: "Open Movers", row: ([now, week]) => ({ price: now, badge: week.replace(/\.\d+%$/, "%"), tone: "up" }) },
  { id: "vanishing-stock", label: "Vanishing stock", line: "Selling out across stores in the last 14 days", text: "Open Vanishing Stock", row: ([stores, , now]) => ({ price: now, badge: `${stores} stores`, tone: "warn" }) },
  { id: "price-gaps", label: "Price gaps", line: "One store far below all the others", text: "Open Price Gaps", row: ([now, , under]) => ({ price: now, badge: `${under} under typical`, tone: "down" }) },
];

/** The slug in a prepared row's address ("/card/<slug>"), or null. */
const slugOf = (href: string | null) => /^\/card\/([a-z0-9-]+)$/.exec(href ?? "")?.[1] ?? null;

export function movingBoards(market: Market, d: MovingData): MovingBoard[] {
  const out: MovingBoard[] = [];
  // First (owner, 2026-12-31: "Cases first as well. Big ticket items").
  out.push({ id: "cases", label: "Cases", line: "Sealed cases you can order today", free: null, all: { href: "/sealed/case", text: "All cases" }, rows: [...(d.cases ?? [])] });
  for (const g of d.gold ? GOLD : []) {
    // The prepared file writes "US$"; US prices say "$" everywhere else.
    const cell = (v: string) => (market === "US" ? v.replace(/^US\$/, "$") : v);
    const rows = previewOf(g.id, d.gold!).rows.flatMap((x): MovingRow[] => {
      const slug = slugOf(x.href);
      return slug ? [{ slug, title: x.title, sub: x.sub, img: x.img, ...g.row(x.cells.map((c) => cell(c.v))) }] : [];
    });
    out.push({ id: g.id, label: g.label, line: g.line, free: FREE_ROWS, all: { href: PLAN_SITE.toolHref(g.id), text: g.text }, rows });
  }
  const board = (id: MovingId, label: string, line: string, href: string, text: string, rows: readonly MovingRow[]) => out.push({ id, label, line, free: null, all: { href, text }, rows: [...rows] });
  board("savings", "Biggest savings", market === "US" ? "In stock below TCGplayer's market price" : "Below what the other stores ask", "/tools/deal-finder", "All deals", d.savings);
  board("price-drops", "Price drops", "TCGplayer's market price, down on a week ago", "/movers", "All price moves", d.drops);
  board("back", "Back in stock", "Sold out at a store this week, open again", "/restocks", "Everything back in stock", d.backs);
  return out.map((b) => ({ ...b, rows: b.rows.slice(0, MOVING_ROWS) })).filter((b) => b.rows.length >= MOVING_MIN);
}

/** Which board stands in the middle for how far the section has travelled up the window: 0 as it comes into view, 1 as it leaves. */
export function boardAt(progress: number, count: number): number {
  return Math.max(0, Math.min(count - 1, Math.floor(progress * count)));
}
