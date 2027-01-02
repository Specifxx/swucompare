import type { Post } from "./types";

// Buyer question: what should Star Wars: Unlimited product cost? Box and deck prices are the prices in the US store of Asmodee, the game's distributor; the pack price is ICv2's launch report.
// The list prices and their sources are src/content/msrp.ts; the tables and the counts are drawn from today's shop prices (lib/msrp-table.ts).
export const post: Post = {
  slug: "star-wars-unlimited-msrp-box-pack-deck-prices",
  title: "Star Wars: Unlimited MSRP: Booster Box, Pack and Spotlight Deck Prices",
  description: "A Star Wars: Unlimited booster box lists at $119.76, a pack at $4.99 and a Spotlight deck at $24.99. Each list price beside what US stores charge today.",
  date: "2027-01-02",
  image: { src: "/blog/star-wars-unlimited-msrp-box-pack-deck-prices/opengraph-image", alt: "Star Wars: Unlimited Homeworlds and Ashes of the Empire booster displays and a Spotlight deck" },
  keywords: ["star wars unlimited msrp", "star wars unlimited booster box msrp", "star wars unlimited booster pack price", "spotlight deck msrp", "legacy of skywalker msrp", "swu msrp"],
  html: `
<p>A Star Wars: Unlimited booster box has a US list price of <strong>$119.76</strong>: 24 packs at <strong>$4.99</strong> each. A Spotlight deck is <strong>$24.99</strong> and a Two-Player Starter <strong>$34.99</strong>. The box price has not moved from one set to the next, but what you pay has: of the booster boxes below, {{msrpcount:boxes}}.</p>

{{figure:710961}}

<h2>Booster boxes: list price and today's price</h2>
<p>"In stock from" is the lowest price at a US store that has the box today, before shipping, with how far that is from list. Newest set first.</p>
{{msrp:boxes}}
<p>Read down the prices and you can see what list price means in this game. It is where a box starts. Sets a year or two old have often been cleared at a fraction of it, which makes them the cheapest way to open packs for fun. Newer sets are closer to list, because those are the packs people are playing with.</p>

<h2>Spotlight decks and Two-Player Starters</h2>
<p>A Spotlight deck is a finished 50-card deck with a leader, a base and a booster pack. The Two-Player Starter has two ready-made decks in one box and is the one to get if nobody at your table has played before.</p>
{{msrp:decks}}
<p>Which leader to pick is a separate question: <a href="/blog/star-wars-unlimited-spotlight-decks-which-to-buy">every Spotlight deck, compared</a>.</p>

<h2>Products with no list price we can stand behind</h2>
<p>We could not find a published US price for Carbonite Edition displays, the Icons starter box, the Gift Box or the Twin Suns decks, so they are not in the tables. Any figure you see called "MSRP" for those deserves a second look. Our <a href="/blog/star-wars-unlimited-booster-box-guide">booster box guide</a> shows what Carbonite boxes sell for instead.</p>

<h2>Is the price in front of you a good one?</h2>
<ul>
<li><strong>Set not out yet:</strong> under $119.76 is normal for a pre-order. <a href="/blog/legacy-of-skywalker-booster-box-pre-order-or-wait">Pre-order Legacy of Skywalker or wait?</a> looks at what earlier sets did after release.</li>
<li><strong>Set out now:</strong> check three or four stores before you pay list. There is nearly always one below it.</li>
<li><strong>Loose packs:</strong> a pack at $4.99 is only fair if the box is at $119.76. When the box is discounted, divide its price by 24 and compare.</li>
</ul>

<h2>Where these prices come from</h2>
<p>The box and deck prices are the regular prices in the US store of Asmodee, which distributes the game for Fantasy Flight Games: <a href="https://store.asmodee.com/products/star-wars-unlimited-legacy-of-skywalker-booster-display" rel="nofollow">Legacy of Skywalker</a>, <a href="https://store.asmodee.com/collections/star-wars-unlimited-a-lawless-time" rel="nofollow">A Lawless Time</a>, <a href="https://store.asmodee.com/collections/star-wars-unlimited-secrets-of-power" rel="nofollow">Secrets of Power</a> and <a href="https://store.asmodee.com/collections/star-wars-unlimited" rel="nofollow">the rest of the line</a>. The $4.99 pack price was <a href="https://icv2.com/articles/news/view/55192/fantasy-flight-games-reveals-star-wars-unlimited-product-line-deets" rel="nofollow">reported by ICv2</a> at the game's launch and matches the box price. US dollars, before tax.</p>
`,
  faq: [
    { q: "What is the MSRP of a Star Wars: Unlimited booster box?", a: "$119.76 in the US for a display of 24 packs, for every main set we could check from Twilight of the Republic to Legacy of Skywalker." },
    { q: "How much is a Star Wars: Unlimited booster pack?", a: "$4.99 in the US. A pack has 16 cards." },
    { q: "How much is a Spotlight deck?", a: "$24.99 in the US at list price. Many stores sell older ones for less." },
    { q: "What is the MSRP of a Carbonite Edition box?", a: "We have not found one published, so we do not give one. The product pages show what stores charge today." },
  ],
};
