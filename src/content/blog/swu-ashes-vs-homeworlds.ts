import type { Post } from "./types";

// SWUCompare launch guide (18 Dec 2026). "<A> vs <B>" is the guide shape that wins impressions (16 Dec read). Fixed facts:
// release dates (Fantasy Flight / TCGplayer), leaders of each set's Spotlight decks (TCGplayer product names), and the
// mechanics each set added (publisher reveals). Every price is a token.
export const swuAshesVsHomeworlds: Post = {
  slug: "ashes-of-the-empire-vs-homeworlds",
  image: { src: "/blog/ashes-of-the-empire-vs-homeworlds/opengraph-image", alt: "Ashes of the Empire and Homeworlds booster displays" },
  title: "Ashes of the Empire vs Homeworlds: Which Star Wars Unlimited Box to Buy",
  description: "Ashes of the Empire or Homeworlds? Box prices today, what each set changed, which Spotlight decks come with each, and which box fits a player or a collector.",
  date: "2026-12-18",
  keywords: ["ashes of the empire vs homeworlds", "homeworlds or ashes of the empire booster box", "star wars unlimited set 8 vs set 9", "homeworlds booster box worth it", "ashes of the empire booster box price"],
  html: `
<p>Ashes of the Empire (set 8, July 2026) and Homeworlds (set 9, October 2026) are the two newest full Star Wars: Unlimited sets, and most players deciding on a box this winter are choosing between them. Today the Homeworlds booster display is <strong>{{price:710961}}</strong> and the Ashes of the Empire display is <strong>{{price:693390}}</strong> on TCGplayer's market price. Short answer: buy <strong>Homeworlds</strong> if you play now and want the newest cards, and look hard at <strong>Ashes of the Empire</strong> if it is the cheaper box where you live and you want its leaders or its Prestige chase cards.</p>

{{figure:710961}}

<h2>The two boxes side by side</h2>
<table>
<thead><tr><th></th><th>Ashes of the Empire</th><th>Homeworlds</th></tr></thead>
<tbody>
<tr><td>Set number</td><td>8</td><td>9</td></tr>
<tr><td>Released</td><td>17 July 2026</td><td>9 October 2026</td></tr>
<tr><td>Booster display (24 packs)</td><td><b>{{price:693390}}</b></td><td><b>{{price:710961}}</b></td></tr>
<tr><td>Booster pack</td><td>{{price:693392}}</td><td>{{price:710963}}</td></tr>
<tr><td>Carbonite Edition display</td><td>{{price:693388}}</td><td>{{price:710968}}</td></tr>
<tr><td>Spotlight decks</td><td>Luke Skywalker, Emperor Palpatine</td><td>Chewbacca, Grand Moff Tarkin / Death Star</td></tr>
<tr><td>Spotlight deck pair</td><td>{{price:702605}}</td><td>{{price:722768}}</td></tr>
</tbody>
</table>
<p>Prices are TCGplayer's market price in US dollars, from the last daily import. Open a product to see every store with it in stock in your region.</p>

<h2>What each set brought to the game</h2>
<p><strong>Ashes of the Empire</strong> is set around the fall of the Empire, with Luke Skywalker and Emperor Palpatine leading its Spotlight decks. Its checklist includes Prestige and serialized versions alongside Hyperspace and Showcase, so a lot of its collector value sits in a small number of rare versions rather than spread across the box.</p>
<p><strong>Homeworlds</strong> is built around the planets and peoples of the saga, led by Chewbacca and Grand Moff Tarkin with the Death Star. It added the Fortify keyword, Beast token units and Weakness tokens, so if you want the newest mechanics in your Premier decks, it is the set to open. At 272 cards it is also slightly larger than Ashes (264).</p>

<h2>Which to buy</h2>
<ul>
<li><strong>To play Premier now:</strong> Homeworlds. Newer cards tend to show up in more current decks, and the newest box is the one stores restock, which keeps its price competitive.</li>
<li><strong>To get the most packs for the money:</strong> whichever box is cheaper in your region today. Both hold 24 packs of 16 cards. Compare the two display prices in the table; a difference of a few dollars is a difference of a few dollars per box, not per pack.</li>
<li><strong>To chase collector cards:</strong> compare the Carbonite displays, not the standard ones. Ashes' Carbonite display is {{ratio:693388:693390}} its standard box; Homeworlds' is {{ratio:710968:710961}}. The smaller multiple means the premium is relatively cheaper for that set.</li>
<li><strong>To start a friend in the game:</strong> neither box. A Spotlight deck pair from either set gives two players a ready-to-play deck each. The Homeworlds pair is {{price:722768}}; the Ashes pair is {{price:702605}}.</li>
</ul>

<h2>Will either box go up or down?</h2>
<p>We don't forecast prices. What we can say from the history on each product page is how the price has moved since release, and whether today's cheapest store is above or below the last 30 days. Both sets are in their first months of sale, when prices usually move most, and both will rotate out of Premier together with A Lawless Time in a future rotation, according to the publisher's rotation plan. If you're buying for play, that matters more than short-term price moves.</p>

<h2>Where to go next</h2>
<p>For every set's box in one table, see <a href="/blog/star-wars-unlimited-booster-box-guide">how many packs are in a Star Wars Unlimited booster box (and which to buy)</a>. For ready-made decks, see <a href="/blog/star-wars-unlimited-spotlight-decks-which-to-buy">which Spotlight deck to buy</a>. And for what is coming next, the <a href="/blog/star-wars-unlimited-release-dates">Star Wars Unlimited release calendar</a>.</p>
`,
  faq: [
    { q: "Is Homeworlds or Ashes of the Empire the better booster box?", a: "For playing Premier now, Homeworlds, the newer set. For value, whichever is cheaper in your region today: both boxes hold 24 packs of 16 cards. Homeworlds is {{price:710961}} and Ashes of the Empire {{price:693390}} on TCGplayer's market price." },
    { q: "When did Homeworlds and Ashes of the Empire come out?", a: "Ashes of the Empire released on 17 July 2026 and Homeworlds on 9 October 2026." },
    { q: "Which Spotlight decks come with each set?", a: "Ashes of the Empire: Luke Skywalker and Emperor Palpatine. Homeworlds: Chewbacca and Grand Moff Tarkin with the Death Star." },
  ],
};
