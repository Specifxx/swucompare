import type { Post } from "./types";

// SWUCompare launch guide (18 Dec 2026). Buyer question: which ready-to-play deck. Contents are Asmodee's own product
// description of a Spotlight deck (A Lawless Time, Leia Organa): a 50-card fixed deck, leader, base, 3 tokens, counters,
// 1 booster pack, four exclusive cards x4. Leaders are TCGplayer's product names. Every price is a token.
export const swuSpotlightDecks: Post = {
  slug: "star-wars-unlimited-spotlight-decks-which-to-buy",
  image: { src: "/blog/star-wars-unlimited-spotlight-decks-which-to-buy/opengraph-image", alt: "Homeworlds and Ashes of the Empire Spotlight decks" },
  title: "Star Wars Unlimited Spotlight Decks: Which One to Buy (Every Deck Priced)",
  description: "Every Star Wars Unlimited Spotlight deck from Jump to Lightspeed to Homeworlds, priced today: what's in the box, single deck or pair, and which leader suits you.",
  date: "2026-12-18",
  keywords: ["star wars unlimited spotlight deck", "best star wars unlimited spotlight deck", "swu spotlight deck price", "homeworlds spotlight deck", "star wars unlimited preconstructed deck", "spotlight deck pair"],
  html: `
<p>A Spotlight deck is Star Wars: Unlimited's ready-to-play deck: one leader, one base and a fixed 50-card deck you can shuffle up and play straight out of the box. Every set since Jump to Lightspeed has had two, one hero and one villain, and they are the cheapest way to own a legal Premier deck. The newest pair, Homeworlds' Chewbacca and Grand Moff Tarkin / Death Star, is <strong>{{price:722768}}</strong> for both decks on TCGplayer's market price today.</p>

{{figure:721888}}

<h2>What is in a Spotlight deck</h2>
<p>From the publisher's own product listing for a Spotlight deck:</p>
<ul>
<li>A <strong>50-card fixed deck</strong>, plus <strong>1 leader</strong> and <strong>1 base</strong>.</li>
<li><strong>Four exclusive cards, four copies of each</strong>, that are not in booster packs.</li>
<li>3 double-sided token cards and 31 counters, so you need nothing else to play.</li>
<li><strong>1 booster pack</strong> of the set.</li>
</ul>
<p>The exclusive cards are why Spotlight decks keep some value after their set is gone: if a deck's exclusives get played, the only way to get them is the deck.</p>

<h2>Every Spotlight deck, priced today</h2>
<table>
<thead><tr><th>Set</th><th>Hero deck</th><th>Villain deck</th><th>Pair</th></tr></thead>
<tbody>
<tr><td>Homeworlds (Oct 2026)</td><td>{{card:721888}} {{price:721888}}</td><td>{{card:722196}} {{price:722196}}</td><td>{{price:722768}}</td></tr>
<tr><td>Ashes of the Empire (Jul 2026)</td><td>{{card:693638}} {{price:693638}}</td><td>{{card:693639}} {{price:693639}}</td><td>{{price:702605}}</td></tr>
<tr><td>A Lawless Time (Mar 2026)</td><td>{{card:672294}} {{price:672294}}</td><td>{{card:672295}} {{price:672295}}</td><td>{{price:674839}}</td></tr>
<tr><td>Secrets of Power (Nov 2025)</td><td>{{card:654606}} {{price:654606}}</td><td>{{card:654607}} {{price:654607}}</td><td>{{price:656661}}</td></tr>
<tr><td>Legends of the Force (Jul 2025)</td><td>{{card:626661}} {{price:626661}}</td><td>{{card:626662}} {{price:626662}}</td><td>{{price:626664}}</td></tr>
<tr><td>Jump to Lightspeed (Mar 2025)</td><td>{{card:614672}} {{price:614672}}</td><td>{{card:614673}} {{price:614673}}</td><td>{{price:620026}}</td></tr>
</tbody>
</table>
<p>TCGplayer's market price in US dollars, refreshed daily. A blank price means too few recent sales to give one; open the deck to see store prices.</p>

<h2>Single deck or the pair?</h2>
<p>The pair is the two decks in one box. It only saves money when its price is below the two single decks added together, and that is not true for every set: check the row for the set you want. Buy the pair if you are teaching a friend, because you each get a deck that is built to play against the other. Buy one deck if you already have an opponent or you only want one leader.</p>

<h2>Which leader to pick</h2>
<ul>
<li><strong>For a new player:</strong> the newest pair. Its cards are all Premier-legal, the included booster is from the current set, and stores restock it, so it is the easiest to find at a fair price.</li>
<li><strong>For a favourite character:</strong> pick by character. Every Spotlight deck is a complete, legal deck, so there is no wrong choice for casual play. Luke, Palpatine, Leia, Jabba, Padmé, Qui-Gon, Maul, Han and Boba are all here.</li>
<li><strong>For upgrading into a tournament deck:</strong> a Spotlight deck is a starting point, not a finished competitive list. Its leader and exclusive cards are the useful core; expect to add cards from booster packs or singles.</li>
<li><strong>Check rotation for older decks:</strong> Premier only uses recent sets. The first three sets rotated out in March 2026, and later sets will follow in future rotations. Older decks stay legal forever in the Eternal format.</li>
</ul>

<h2>Where to go next</h2>
<p>Brand new? Compare Spotlight decks with the Icons starter box in <a href="/blog/best-star-wars-unlimited-product-for-beginners">the best Star Wars Unlimited product for a new player</a>. Ready to open packs? See <a href="/blog/star-wars-unlimited-booster-box-guide">how many packs are in a booster box and which to buy</a>.</p>
<p>List prices beside today's store prices are on <a href="/blog/star-wars-unlimited-msrp-box-pack-deck-prices">the Star Wars: Unlimited MSRP page</a>.</p>
`,
  faq: [
    { q: "What comes in a Star Wars Unlimited Spotlight deck?", a: "A 50-card fixed deck, a leader and a base, four exclusive cards (four copies each) that are not in packs, 3 tokens, 31 counters and 1 booster pack." },
    { q: "Are Spotlight decks tournament legal?", a: "Yes, as long as their set is in Premier rotation. Every Spotlight deck stays legal in the Eternal format." },
    { q: "Which is the newest Star Wars Unlimited Spotlight deck?", a: "Homeworlds' Chewbacca and Grand Moff Tarkin / Death Star decks. The pair is {{price:722768}} on TCGplayer's market price today." },
  ],
};
