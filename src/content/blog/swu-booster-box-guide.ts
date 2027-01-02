import type { Post } from "./types";

// SWUCompare launch guide (18 Dec 2026). Buyer questions that win impressions (seo-decision-first rule, 16 Dec guide-shape
// read): how many packs, what is in a pack, which box to buy. Fixed facts are the publisher's own product descriptions
// (Fantasy Flight Games, via Beckett's Ashes of the Empire checklist and Asmodee's product pages); every price is a token.
export const swuBoosterBoxGuide: Post = {
  slug: "star-wars-unlimited-booster-box-guide",
  image: { src: "/blog/star-wars-unlimited-booster-box-guide/opengraph-image", alt: "Homeworlds booster display, Carbonite display and Ashes of the Empire display" },
  title: "How Many Packs in a Star Wars Unlimited Booster Box? (and Which to Buy)",
  description: "A Star Wars Unlimited booster box holds 24 packs of 16 cards; a Carbonite Edition box holds 12. What's in each pack, every set's box price today, and which to buy.",
  date: "2026-12-18",
  keywords: ["how many packs in a star wars unlimited booster box", "star wars unlimited booster box", "swu booster box price", "star wars unlimited carbonite box how many packs", "what is in a star wars unlimited booster pack", "best star wars unlimited booster box to buy"],
  html: `
<p>A standard Star Wars: Unlimited booster box (Fantasy Flight Games calls it a booster display) holds <strong>24 booster packs</strong>, and every pack has <strong>16 cards</strong>. That is 384 cards per box. A <strong>Carbonite Edition</strong> display is smaller: <strong>12 premium packs</strong>, also 16 cards each. The newest standard box, Homeworlds, is <strong>{{price:710961}}</strong> on TCGplayer's market price today. Below: what a pack contains, what every set's box costs right now, and how to pick one.</p>

{{figure:710961}}

<h2>What is inside a standard booster pack</h2>
<p>Every main-set pack since Spark of Rebellion follows the same shape. Fantasy Flight's published breakdown for a 16-card pack is:</p>
<ul>
<li><strong>9 commons</strong> and <strong>3 uncommons</strong>.</li>
<li><strong>1 rare or legendary</strong>. Legendaries are much scarcer than rares.</li>
<li><strong>1 leader</strong>. Every pack has one, which is why a single box gives you plenty of leaders to build around.</li>
<li><strong>1 base or token card</strong>.</li>
<li><strong>1 foil</strong>, which since later sets is a Hyperspace foil of any rarity.</li>
</ul>
<p>On top of that, any slot can be upgraded to an alternate-art version: Hyperspace (borderless art), Showcase leaders (the rarest leader treatment) and, in recent sets such as Ashes of the Empire, Prestige and serialized cards. These are the chase cards collectors open boxes for. We do not publish odds for them, because the publisher does not state exact rates for every set.</p>

<h2>What a Carbonite Edition pack is</h2>
<p>Carbonite Edition packs are a premium, limited print. For Ashes of the Empire the publisher listed a 16-card Carbonite pack as: a Hyperspace or Showcase leader, an exclusive Prestige variant, a Hyperspace rare or legendary, 7 regular foils, 4 Hyperspace cards and 2 Hyperspace foils. In other words, almost every card is a foil or an alternate art, and there are half as many packs in the box. It is a collector's product, not a cheaper way to build decks.</p>
<p>How much more does it cost? For Homeworlds, the Carbonite display is {{price:710968}} against {{price:710961}} for the standard display, or {{ratio:710968:710961}} the price for half the packs.</p>

<h2>Every Star Wars Unlimited booster box, priced today</h2>
<p>TCGplayer's market price (the average of recent completed sales, in US dollars) for every Star Wars Unlimited booster box, standard and Carbonite, with how many stores have it in stock today. Open any box to see those stores sorted by price. The table updates with every daily price import.</p>
{{study:setboxes:swu}}

<h2>Which box should you buy?</h2>
<ul>
<li><strong>You play Premier at your local store:</strong> buy the newest standard box (Homeworlds, {{price:710961}}). New sets are what your opponents are building with, and the newest box is the one most stores stock, so it is the easiest to find below market price.</li>
<li><strong>You want the most cards for your money:</strong> compare price per pack. A standard box is {{price:710961}} for 24 packs; a single Homeworlds pack is {{price:710963}}. Buying 24 loose packs almost always costs more than the box.</li>
<li><strong>You collect alternate arts and Prestige cards:</strong> the Carbonite box is the product made for you. Pay attention to the multiple over the standard box: it changes a lot from set to set.</li>
<li><strong>You want an older set:</strong> older boxes are not automatically cheaper. Spark of Rebellion, the first set, has been reprinted and is often one of the cheaper boxes, while sets with sought-after leaders can climb after release. Read the table for the set you want rather than assuming.</li>
<li><strong>You are brand new:</strong> do not start with a booster box. A Spotlight deck or the Icons starter box gets you a legal, playable deck for far less. See <a href="/blog/best-star-wars-unlimited-product-for-beginners">the best Star Wars Unlimited product for a new player</a>.</li>
</ul>

<h2>Box, case or packs?</h2>
<p>A booster case holds several boxes. It only saves money when its price is below that many boxes bought separately, which is not always true. A case sold by one or two stores has little price competition. Before buying a case, open the case's page and compare it with the box price multiplied by the number of boxes the case holds.</p>
<p>Here is every Homeworlds sealed product side by side, so you can do that sum for the newest set: display, Carbonite display, case and packs, with today's cheapest store price beside TCGplayer's market price.</p>
{{sealed:24812}}
<p>Single packs make sense if you want a taste of a set, or one pack for a prerelease-style night. Check how many stores carry them: a pack stocked by only one store is often priced well above its share of a box.</p>

<h2>How to pay less</h2>
<p>TCGplayer's market price is a benchmark, not the price you have to pay. On any day some stores sell below it. Every product page here lists each store that has the box in stock in your region (US, UK, Canada or Australia), sorted by price, with delivery where the store publishes it. Set a price alert on the box you want and we will email you when a store drops below your number.</p>
<p>What a box should cost in the first place: <a href="/blog/star-wars-unlimited-msrp-box-pack-deck-prices">Star Wars: Unlimited MSRP for boxes, packs and decks</a>.</p>
`,
  faq: [
    { q: "How many packs are in a Star Wars Unlimited booster box?", a: "A standard booster box (booster display) has 24 packs of 16 cards. A Carbonite Edition display has 12 premium packs of 16 cards." },
    { q: "How many cards are in a Star Wars Unlimited booster pack?", a: "16: 9 commons, 3 uncommons, 1 rare or legendary, 1 leader, 1 base or token, and 1 foil." },
    { q: "How much is a Star Wars Unlimited booster box?", a: "The newest standard box, Homeworlds, is {{price:710961}} on TCGplayer's market price today. Every set's box price is in the table on this page." },
    { q: "Is the Carbonite Edition box worth it?", a: "Only if you want the premium cards. It has half the packs of a standard box and almost every card is foil or alternate art, so it costs more per card to build decks with. For Homeworlds it is {{ratio:710968:710961}} the standard box's price." },
  ],
};
