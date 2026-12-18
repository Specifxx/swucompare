import type { Post } from "./types";

// SWUCompare launch guide (18 Dec 2026). Buyer question: what should a new player buy. Fixed facts: Icons 2027 Edition
// (release 20 Nov 2026, 194 cards, 9-card packs, starter box with 30-card Darth Vader and Leia decks and 2 boosters,
// Premier-legal) from Fantasy Flight's announcement as reported by CardAtlas; Spotlight deck contents from Asmodee's
// product page; Twin Suns is the 3-4 player, two-leader singleton format (publisher reveal, via Zatu). Prices are tokens.
export const swuBeginners: Post = {
  slug: "best-star-wars-unlimited-product-for-beginners",
  image: { src: "/blog/best-star-wars-unlimited-product-for-beginners/opengraph-image", alt: "Icons 2027 starter box, Spotlight Deck Pair and Intro Battle: Hoth" },
  title: "Best Star Wars Unlimited Product for a New Player (Starter Box vs Spotlight Deck)",
  description: "New to Star Wars Unlimited? Icons starter box, Spotlight decks, Intro Battle: Hoth or Twin Suns: what each is for, today's price, and the one to buy first.",
  date: "2026-12-18",
  keywords: ["best star wars unlimited product for beginners", "star wars unlimited starter set", "icons 2027 starter box", "how to start star wars unlimited", "star wars unlimited gift for new player", "intro battle hoth"],
  html: `
<p>If you are starting Star Wars: Unlimited from nothing, buy the <strong>Icons 2027 Edition Starter Box</strong> ({{price:719669}} on TCGplayer's market price today). It was made for exactly this: two ready-to-play decks, Darth Vader and Leia, so two people can learn together, and every card is legal in Premier. If you already have someone to play with and want one full-size deck, a <strong>Spotlight deck</strong> is the next step. Here is what each beginner product is for.</p>

{{figure:719669}}

<h2>The four ways to start</h2>
<table>
<thead><tr><th>Product</th><th>Players</th><th>What you get</th><th>Price today</th></tr></thead>
<tbody>
<tr><td>{{card:719669}}</td><td>2</td><td>Two 30-card decks (Darth Vader, Leia), deckbuilding packs and 2 booster packs</td><td><b>{{price:719669}}</b></td></tr>
<tr><td>{{card:722768}}</td><td>2</td><td>Two full 50-card Premier decks with leader, base, tokens and counters, plus a booster each</td><td><b>{{price:722768}}</b></td></tr>
<tr><td>{{card:659590}}</td><td>2</td><td>Two 50-card decks (Leia, Darth Vader), a game board with rules on it, and a scripted first game</td><td><b>{{price:659590}}</b></td></tr>
<tr><td>{{card:692109}}</td><td>3–4</td><td>Four Twin Suns decks, two leaders each, for the multiplayer format</td><td><b>{{price:692109}}</b></td></tr>
</tbody>
</table>
<p>TCGplayer's market price in US dollars, refreshed daily. Open a product to see every store with stock in your region.</p>

<h2>Icons 2027 Edition: made for new players</h2>
<p>Icons is the game's first mini-set, released on 20 November 2026 with 194 cards, smaller than a normal 250-plus card set. It mixes reprints of familiar cards with new rares and legendaries, and it is Premier-legal from launch. The starter box gives you two 30-card decks to learn with, extra packs to start building, and two boosters. Icons boosters are smaller than main-set boosters (9 cards rather than 16), and the publisher says they are not designed for draft or sealed play, so treat them as a way to grow a collection, not a format.</p>
<p>The Icons booster display ({{price:719671}}) and the 4-pack ({{price:719674}}) are good second purchases if you enjoyed the starter and want more cards from the same pool.</p>

<h2>Intro Battle: Hoth: the mass-market learn-to-play box</h2>
<p>Released on 3 October 2025 for mainstream retailers, Intro Battle: Hoth replaced the old Two-Player Starters. It comes with a board that has short rules printed on it and two 50-card decks set up for a step-by-step first game; after that you shuffle them and play normally. Pick it over Icons if you want the board and the guided game, or if it is the one on the shelf at the store near you. Its board and its two leader cards are exclusive to the box.</p>

<h2>Spotlight decks: one full deck per player</h2>
<p>A Spotlight deck is a fixed 50-card deck with a leader and base, the same size you would play at a store, plus four exclusive cards and a booster. The newest pair is Homeworlds' Chewbacca and Grand Moff Tarkin / Death Star ({{price:722768}}). See <a href="/blog/star-wars-unlimited-spotlight-decks-which-to-buy">every Spotlight deck priced</a> if you would rather pick by character.</p>

<h2>Twin Suns: if your group is three or four</h2>
<p>Twin Suns is the multiplayer format: three or four players, each deck led by two leaders, and no more than one copy of each card. The 2026 Twin Suns decks are built for it. Buy them for a regular group game night, not as a first purchase for a one-on-one learner, because most local events run two-player Premier.</p>

<h2>What not to buy first</h2>
<ul>
<li><strong>A booster box.</strong> 24 random packs is a lot of cards, but you will still need to build a deck from them. Start with a fixed deck, then open packs once you know what you want.</li>
<li><strong>A Carbonite Edition anything.</strong> These are premium collector packs, priced for the alternate-art cards, not for learning.</li>
<li><strong>Old-set products at a high price.</strong> The first three sets have rotated out of Premier. They still play in Eternal and casually, but a new player gets more from current products.</li>
</ul>

<h2>A sensible first month</h2>
<ol>
<li>Icons starter box: learn the rules with a friend.</li>
<li>A Spotlight deck for the character you like: your first full-size deck.</li>
<li>A few packs or a booster box of the newest set, once you know which leader you want to build around. See <a href="/blog/star-wars-unlimited-booster-box-guide">which booster box to buy</a>.</li>
</ol>
`,
  faq: [
    { q: "What should I buy to start playing Star Wars Unlimited?", a: "The Icons 2027 Edition Starter Box ({{price:719669}} on TCGplayer's market price today): two ready-to-play decks so two people can learn together, and every card is Premier-legal." },
    { q: "Is the Icons starter box tournament legal?", a: "Yes. Icons 2027 Edition is legal in Premier from its release on 20 November 2026." },
    { q: "Is a Spotlight deck good for beginners?", a: "Yes. It is a complete 50-card deck with a leader and base, the same size you would play at a store. Buy two, or the pair, so you have an opponent." },
  ],
};
