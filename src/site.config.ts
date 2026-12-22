// The ONE site-specific configuration file. SWUCompare compares SEALED Star Wars: Unlimited product (booster boxes,
// Carbonite Edition boxes, Spotlight decks, Twin Suns decks, starter boxes, cases) across real card stores in the US,
// Canada, the UK and Australia (owner, 2026-12-18). It is TCG Prices' engine with one line (forked from FabCompare's cut);
// every store row comes from TCG Prices' published Star Wars: Unlimited
// data by TCGplayer product id (scripts/sync-tcgprices.ts). Names, colours and copy live here or in src/content/.
//
// The name is one decision in one place: `name`, `shortName`, `wordmark` and `domain` below. Nothing else in the
// code spells the brand.
import type { GameLine, SiteConfig } from "@/lib/site-types";
import { STORES } from "@/content/stores";

const LINES: GameLine[] = [
  {
    id: "swu",
    tcgcsvCategoryId: 79,
    name: "Star Wars: Unlimited",
    short: "Star Wars Unlimited",
    slug: "star-wars-unlimited",
    tcgplayerSlug: "star-wars-unlimited",
    ebayQuery: "star wars unlimited",
    color: "#c8372d",
    blurb: "Booster boxes, Carbonite Edition boxes, Spotlight decks, Twin Suns decks and starter boxes.",
    amazon: { any: ["star wars unlimited", "swu"] },
    seo: { name: "Star Wars Unlimited" },
    logo: "/games/swu.webp",
  },
];

export const SITE: SiteConfig = {
  // The affiliate sub-id prefix (eBay customid, Impact subId1): `swu-us-card_pinned-1234`.
  key: "swu",
  name: "SWUCompare",
  shortName: "SWUCompare",
  wordmark: ["SWU", "COMPARE"],
  game: "Star Wars: Unlimited",
  gameShort: "Star Wars Unlimited",
  domain: "swucompare.com",
  apexHost: true,
  disclaimer: "Star Wars is a trademark of Lucasfilm Ltd. and Star Wars: Unlimited is published by Fantasy Flight Games. SWUCompare is not affiliated with, endorsed or sponsored by Lucasfilm, Disney or Fantasy Flight Games. Product names are used only to describe what stores sell, and product photos are TCGplayer's and the stores' own.",
  tagline: "Compare Star Wars Unlimited booster box prices",
  searchExamples: ["Homeworlds", "Carbonite", "Spotlight Deck"],
  description:
    "Free Star Wars: Unlimited price comparison: booster boxes, Carbonite Edition boxes, Spotlight decks and cases across card stores in the US, Canada, the UK and Australia, with TCGplayer and eBay beside them. Updated every day.",
  keywords: [
    "star wars unlimited booster box price",
    "star wars unlimited prices",
    "swu booster box",
    "cheapest star wars unlimited booster box",
    "star wars unlimited carbonite box price",
    "star wars unlimited spotlight deck",
    "swu sealed prices",
  ],
  adminEmails: [],
  supportEmail: "compareempire@gmail.com",
  // The Discord hub's invite for this site (lands in #sealed-sniper, the feed this site's prices drive), 2026-11-20.
  discordInvite: "https://discord.gg/s8YRcSgxRy",
  // The card page's game-room box alone (2026-12-01): s8YRcSgxRy is shared with the footer and the emails.
  discordInviteRoomBox: "https://discord.gg/4Yk724J47T",
  // No dealPlanetInvite: Deal Planet is folded into the hub (owner, 2026-12-08), so the footer box shows the hub alone.
  instagram: "https://www.instagram.com/tcgprices.app/",
  ownerEmail: "compareempire@gmail.com",

  // RiftCompare's shared alert service: needs a "swu" row in TCGEmpire's sister-alerts sites list (exact-origin CORS).
  priceAlerts: true,
  storeSpotlight: true,
  // The phone bottom nav (components/BottomNav.tsx, DECISIONS.md 2026-11-18): "optin" = only a visitor who opens any page with ?bn=1 sees it;
  // "off" is the rollback (it ignores ?bn=1 too); "on" = everyone on a phone. Owner tries it on his own phone first.
  bottomNav: "on",
  ask: false,
  // Defaults only: every game has its own category, slug and eBay words (lines).
  tcgcsvCategoryId: 79,
  tcgplayerSlug: "star-wars-unlimited",
  lines: LINES,
  ebay: {
    query: "",
    singlesCategoryId: "183454",
    sealedCategoryId: "183456",
    minPriceUsd: 10,
    // No eBay keyset share yet (owner): the eBay row is a tagged search with our labelled estimate (lib/estimate.ts).
    dailyBudget: 0,
    runHourUtc: 16,
  },

  numberStyle: "code",
  sealedOnly: true,
  // What keeps a page (lib/import/focus.ts): a TCGplayer market price of US$5 or more and a set released in the last
  // 36 months (boxes, cases, trainer boxes, bundles, tins, collections, decks) or 18 months (loose packs and the
  // rest); or two of our sister sites' stores in one market with it in stock today, whatever its age.
  catalogFocus: {
    headlineTypes: ["Booster Box", "Case", "Elite Trainer Box", "Bundle", "Tin", "Collection", "Commander Deck", "Structure Deck", "Starter Deck", "Deck Display", "Deck", "Illumineer's Trove", "Special Edition"],
    headlineMaxAgeMonths: 36,
    otherMaxAgeMonths: 18,
    minCents: 500,
    minStores: 1,
    groupMaxAgeMonths: 60,
    // TCGplayer's catch-all groups, dated by the group, not by their products (lib/import/continuity.ts): Magic's
    // Secret Lair Drop Series, Secret Lair Series and Challenger Decks, Pokemon's Miscellaneous Cards & Products.
    evergreenGroups: [2576, 2632, 2203, 2374],
  },
  rarityOrder: [],
  chaseRarities: [],
  featureMinCents: 4000,

  theme: {
    brand: "#c8372d",
    brandLight: "#e8776f",
    brandDark: "#9a2820",
    accent: "#c8372d",
    pageDark: "#0b0c10",
    inkDark: ["#08090c", "#0f1116", "#151820", "#1d212b", "#2c3240", "#434a5c"],
    wordmarkGradient: "none",
    displayFont: "Plus Jakarta Sans",
    // Dark by default (owner, 2026-12-18: "the default theme for a lot of our compare sites except TCG Prices should be dark").
    // A visitor's saved choice still wins (lib/theme.ts boot script, before first paint).
    defaultMode: "dark",
    pageLight: "#f5f6f8",
  },
  halloween: { headline: "Spooky season pulls", blurb: "Find the cheapest booster boxes before the next drop." },
  christmas: { headline: "Gift a box", blurb: "booster boxes, Spotlight decks and starter boxes to gift, cheapest store first" },

  stores: STORES,
  // Same side of the network (lib/family-network.ts): TCG Prices carries every other game's sealed.
  sisterSites: [
    { name: "TCG Prices", url: "https://tcgprices.app", game: "Every TCG", anchor: "Sealed prices for every trading card game" },
  ],
  family: { id: "sealed", merged: [] },
  social: {},
};
