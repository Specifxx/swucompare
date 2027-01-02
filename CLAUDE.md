# Working in this repo

SWUCompare (swucompare.com): **Star Wars: Unlimited sealed product only** (owner, 2026-12-18: "create a swucompare as well …
make sure we have good content"). A copy of TCG Prices' engine (`Specifxx/tcgcompare`) with one line
in `SITE.lines` (`swu`, TCGplayer category 79). It is a copy, not a synced sister: port fixes by hand. Read `README.md`,
then the newest entries of `DECISIONS.md` (entries before 2026-12-18 are TCG Prices' and its engine's history).

## Data: TCG Prices' files, by TCGplayer id, never a store

- `scripts/sync-tcgprices.ts` (run daily by `.github/workflows/sync.yml`) copies the `swu` line from TCG Prices' public
  data: catalogue, store offers, history, store lows, culled and restock files. It never visits a store and never matches by
  title. TCG Prices' eBay listings are KEPT, retagged `swu-<id>` (since 2026-12-18); its Amazon rows are dropped. Never edit `data/` by hand; never write anything private to it.
- `data/demand.json` is borrowed from TCG Prices until this site has its own visitors (`borrowed: true`).
- The import, crawl, AI-match, new-games and sniper machinery of TCG Prices is not used here; its files may remain in
  `src/lib/import/` but no workflow runs them.

## One game, so no game hubs

`/games`, `/games/<slug>` 301 to `/` and `/games/<slug>/<type>` to `/sealed/<type>` (`next.config.js`). `gameViews()` is
empty with one line, so the home page uses its one-game branch, and set breadcrumbs go to `/`. Never link `/games`.

## Core update rules (owner, 2026-12-18: "respect the core update and make sure we have good content")

- The sitemap lists only strong pages (`src/app/sitemap.ts`): indexable products and sets, the hubs, guides, about,
  methodology. Weak pages are `noindex, follow` (`cardIndexable`). No templated mass pages.
- Guides (`src/content/blog/`) are SWUCompare's own, each answering one buyer question with live price tokens. Never copy
  a TCG Prices guide. Never invent a pack count, MSRP, release date or deck content: take them from Fantasy Flight Games or
  its distributor and say so.
- **Every guide shows a real product photo (owner, 2026-12-18):** 1-3 TCGplayer product ids per post in
  `src/content/blog/photos.ts` (`BLOG_PHOTOS`), drawn as its thumbnail and into its link preview
  (`blog/[slug]/opengraph-image.tsx`). Never a drawn cover or AI art. `tests/blog-photos.test.ts` fails a post without one.

## Money

- Paid rows (TCGplayer, then eBay) sit at the top of every price table as ordinary rows with a small Ad tag; never "the cheapest".
- Product page (owner, 2026-12-30): the quick view's order. Left photo and name, TCGplayer's listings, the alert; right eBay's listings, price history, then
  the price rows. No best-price box, no jump links. `tests/item-page-order.test.ts`.
- Quick view (owner, 2026-12-28): eBay's live listings top right, TCGplayer's under the photo (both always shown, never behind the
  traffic gate; an empty TCGplayer block is not drawn, eBay's always is), then a short
  price history, then the price rows. `tests/quick-view-order.test.ts`.
- Home (owner, 2026-12-28): hero with real cards falling into focus, then `HomeMoving` ("See what's moving before you buy": only boards with 3+ real rows,
  `lib/home-moving.ts`), then the rest. Behind the ads gate (`ADS_ON`): `HeroAd` in the hero and `BrowseAds` right under it. Behind the pop-up gate
  (`POPUPS_ON`): the "Suggested for you" panel, never on a visit's first page. `lib/suggest-panel.ts` and `SuggestPanel.tsx` are DexCompare's, byte for byte.
  No giveaway here. `tests/home-ads.test.ts`, `tests/home-moving.test.ts`, `tests/suggest-panel.test.ts`.
- eBay: campaign 5339155912, customid prefix `swu` (`SITE.key`). No eBay Browse calls unless the owner gives a keyset share.
- Amazon row on every sealed product: Amazon's API price wins; with none, OUR estimate 2.5% under the cheapest in-stock store
  (`lib/estimate.ts`), labelled "Estimate · not Amazon's price" (owner, 2026-12-18: an exception for this site and FabCompare only).
- No Amazon in pop-ups. The takeover shows sealed only, cases and boxes first; Premium members get no pop-ups.
- Premium and passes come from RiftCompare's shared account (`premium-member.ts`, key `swu`).

## Hidden from Google only, from January (owner, 2026-12-28, "one site per game"; DECISIONS.md)

`lib/google-site.ts` `HIDDEN_FROM_GOOGLE` is off until the read after 4 January 2027, then on: noindex for Google by name, open to every
other engine. TCG Prices then shows Google this game.

## Deploys are gated: never add `[deploy]` to a commit subject

Production builds only a commit whose SUBJECT carries `[deploy]` (`scripts/vercel-ignore-build.sh`). The daily data
commit carries it and always builds (owner, 2026-12-04: daily price releases ignore the limits). Code rides the next data
release. Previews are off; `claude/*` branches never deploy.

## Cost rules

No database, no accounts table, no mail key. No `generateStaticParams` on data-heavy pages; no page revalidates under
21600 seconds; plain `<a>` with `prefetch={false}`; image optimisation off (`tests/cost-rules.test.ts`, `tests/vercel-cost.test.ts`).

## Guides: every post shows real product photos (owner, 2026-12-18)

"make sure all the guides we output have an image thumbnail of an actual product or card or item." Every post in
`src/content/blog/` has an entry in `src/content/blog/photos.ts` (`BLOG_PHOTOS`: up to three TCGplayer product ids from the
catalogue, hotlinked), which is its thumbnail and its og:image. Never a drawn cover or AI art. `tests/blog-photos.test.ts` fails a
post without one. Product pages share `/og/p/<slug>`: the product's own photo and its cheapest in-stock US store price.

## Actions minutes are metered here (owner, 2026-12-28)

This repository is private: every job counts against the account's 2,000 free minutes a month, rounded up per job. When they run out the daily
price job stops too. No checks on a push to `main`, one job per pull request, nothing scheduled more than once a day. `tests/actions-minutes.test.ts`.

## The site watches itself

`ops-monitor.yml` runs `scripts/ops-monitor.ts` once a day (live pages, alert feed, sitemap, sync age, catalogue
size) and publishes to the `ops-status` branch for Empire HQ. A new scheduled job or limit gets a check there.

## URL freeze, and no surprise navigation (owner, 2026-11-17)

- Public URLs are frozen: no mass path change without a 301 map and a test. Hosts never change.
- No pop-unders, no `window.open` on load, no cross-host redirects, no interstitials.
- Trading-card side of the network: at most ONE link to another Compare Empire site, in the footer (`/our-sites`).

## Price history is a Premium feature (owner, 2026-12-30)

Everyone sees 1D and 7D, 7D first; 30D, 3M and All are locked and a press opens a quiet Premium line in place, never by itself
(`lib/history-access.ts`, `components/premium/HistoryGate.tsx`). Never send more than the free week in a page or the quick view's data. A paid
range draws the shops' own prices only, never TCGplayer's, eBay's or Amazon's. `tests/history-access.test.ts`.

## No best-price spotlight (owner, 2026-12-30)

"We should not have like an area ... spotlighting the best price, like buy from, like cheapest at this site ... It should be like a non-biased price row where
you have all the price rows, and we still just have eBay and TCG Play at the very top." No box, sticky bar, button, tile, sentence, title or link picture
names ONE store as the cheapest or the place to buy. Say "From $X · N stores" and link to the rows. Only the rows name stores, with their small tag; a list
of deals on several products may name each row's store. `tests/no-price-spotlight.test.ts`.

## TCGplayer's and eBay's listings lead every page, under its title (owner, 2026-12-30; no side ads since 2027-01-01)

"Why are the TCGPlayer ads listings at the bottom of every page. They should be higher up or on the sides." One strip right UNDER the page's title at every width
(`TitleAds`), never above it, and then no block below the content. A new list or guide page gets `<TitleAds />`. `tests/phone-tcg-ads.test.ts`.
**No side rails (owner, 2027-01-01: "are the ads on the sides doing anything? if not we can get rid of them"):** 4 of ~720 computer buy clicks on five sites.
`GUTTER_ADS_ON` stays false. **TCGplayer first, eBay second, Amazon third (owner, 2027-01-02: "number 1 TCG Player, number 2 would be
eBay, and then number 3 would be Amazon"):** in every strip, ad, pinned row, listing block and buy button. The strip's tiles still take turns, TCGplayer's first. Replaces every older
"eBay first" line. Computer item pages keep their two columns; on a phone TCGplayer's block comes before eBay's. `tests/ebay-attention.test.ts`.

## Three rows first, one button (owner, 2027-01-02)

"CAN WE MAKE THE BUTTON THE SAME - View Deal ... ALL OTHER VIEW DEALS SHOULD BE GREY - BUT THE EBAY AND TCG PLAYER AND AMAZON ONES ARE GREEN"; "EVEN IF THERE ISNT A
PRICE - THE TOP THREE ROWS SHOULD BE 1. TCGPLAYER, 2. EBAY, 3. AMAZON - AND IF THERE IS NO PRICE JUST MAKE THE BUTTON SAY "CHECK ON XXX"". Every price table and quick
view opens with those three rows, always. A price: "View deal". None: a tagged search with "Check on TCGplayer / eBay / Amazon" and no number. Those three buttons are
green, every other store's is grey. With no eBay listing stored, the eBay block shows tagged search tiles (never an API call, never a price). Amazon shows its API's price or our labelled estimate.
Replaces every older line on button words and colours, "an empty block is not drawn" for eBay, and "no Amazon" in price rows. `tests/three-rows.test.ts`.

## Cases first in every ad (owner, 2026-12-31)

"Cases first as well. Big ticket items"; "a big push for big ticket items worth $600+ like cases". Shop ads open with a sealed item at US$600 or more, then cheaper
cases, a box between each (`lib/case-first.ts`, the same file on every card site). A box's page and quick view offer the same set's sealed case between the
price history and the rows (`components/CaseBuy.tsx`): TCGplayer, then eBay (owner, 2027-01-02). Never guess a case's box count. The home, the cases list and set pages open with cases too. `tests/case-first.test.ts`.

## The home page's moving tiles (owner, 2027-01-02)

`components/home/MovingTiles.tsx` (the same file on all eleven card sites: change every one) sits under the price story, never above an ad or a product row. Real products
and today's prices only; motion follows the scroll and no words are hidden. `tests/moving-tiles.test.ts`.

## Visitor counting waits for a person (owner, 2027-01-02)

Vercel bills every page view and event, and a bot flood cost US$25 in a day. `components/HumanAnalytics.tsx` (the same file on every site) sends nothing until the
visitor's first tap, key, scroll or mouse move. Never mount `<Analytics>` itself. `tests/human-analytics.test.ts`.
**Buy clicks only (owner, 2027-01-02: "only the buy-click events"):** `KEEP_EVENTS` in `lib/human-visit.ts` is all Vercel receives, no page views; any other
`track()` is dropped in the browser, and there is no server-side `track()`. Adding one to the list costs money: the owner's call.

## Checks

```
npm run typecheck
npm run lint
npm test
```

Record non-obvious decisions in `DECISIONS.md` (newest at the bottom).
