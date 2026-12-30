import type { Post } from "./types";

// SWUCompare launch guide (18 Dec 2026). Buyer question: when is the next set. Dates of released sets are TCGplayer's
// listed release dates (catalog) and match Fantasy Flight's. Legacy of Skywalker: revealed by Fantasy Flight, release
// 12 February 2027 (ICv2, CardGamer). System Overload: 7 May 2027, by Fantasy Flight's 2026 In-Flight Report recap, which
// also names Icons 2028 Edition and Galaxy at War with no date. Later sets are left out until the publisher dates them: never invent a date.
// UPDATE this post when a set releases or a new one is dated (bump `updated`).
export const swuReleaseDates: Post = {
  slug: "star-wars-unlimited-release-dates",
  image: { src: "/blog/star-wars-unlimited-release-dates/opengraph-image", alt: "Homeworlds, Ashes of the Empire and A Lawless Time booster displays" },
  title: "Star Wars Unlimited Release Dates: Every Set and What's Next (2027)",
  description: "Every Star Wars Unlimited set and release date from Spark of Rebellion to Homeworlds, plus Legacy of Skywalker on 12 February 2027 and how to pre-order it for less.",
  date: "2026-12-18",
  updated: "2026-12-30",
  keywords: ["star wars unlimited release dates", "star wars unlimited next set", "legacy of skywalker release date", "star wars unlimited set 10", "star wars unlimited sets in order", "swu release schedule 2027"],
  html: `
<p>The next Star Wars: Unlimited set is <strong>Legacy of Skywalker</strong>, set 10, releasing on <strong>12 February 2027</strong>. It covers the nine mainline films and the Skywalker family, with Rey and Kylo Ren as its headline leaders and two new mechanics, inherit and purge. Before that, the newest products are Homeworlds (October 2026) and the Icons 2027 Edition mini-set (November 2026). Every set in order is below, with what its booster box costs today.</p>

<h2>Coming next</h2>
<table>
<thead><tr><th>Set</th><th>Release date</th><th>What we know</th></tr></thead>
<tbody>
<tr><td><b>Legacy of Skywalker</b> (set 10)</td><td>12 February 2027</td><td>Rey and Kylo Ren leaders (<a href="/blog/legacy-of-skywalker-card-list-spoilers">every card shown so far</a>); new keywords inherit and purge; prerelease events the week before launch; the last set with Spotlight decks</td></tr>
<tr><td><b>System Overload</b></td><td>7 May 2027</td><td>The next core set, dated by Fantasy Flight; Twin Suns decks replace the Spotlight decks from here on</td></tr>
<tr><td><b>Icons 2028 Edition</b> and <b>Galaxy at War</b></td><td>2027, no date yet</td><td>Named on Fantasy Flight's 2027 calendar</td></tr>
</tbody>
</table>
<p>Legacy of Skywalker's booster box is on pre-order now: TCGplayer's market price is {{price:739308}}, and every store taking orders is on the <a href="/preorders">pre-orders page</a>. A pre-order price is not always the best price: compare it with each set's price history on its product page, and look again once every store has stock. Our own answer is in <a href="/blog/legacy-of-skywalker-booster-box-pre-order-or-wait">pre-order now or wait?</a> Set a price alert on the box and we will email you when a store drops below your number.</p>

<h2>Every Star Wars Unlimited set in order</h2>
<table>
<thead><tr><th>#</th><th>Set</th><th>Released</th><th>Booster box today</th></tr></thead>
<tbody>
<tr><td>9</td><td>Homeworlds</td><td>9 Oct 2026</td><td>{{price:710961}}</td></tr>
<tr><td>8</td><td>Ashes of the Empire</td><td>17 Jul 2026</td><td>{{price:693390}}</td></tr>
<tr><td>7</td><td>A Lawless Time</td><td>13 Mar 2026</td><td>{{price:672287}}</td></tr>
<tr><td>6</td><td>Secrets of Power</td><td>7 Nov 2025</td><td>{{price:652036}}</td></tr>
<tr><td>5</td><td>Legends of the Force</td><td>11 Jul 2025</td><td>{{price:626543}}</td></tr>
<tr><td>4</td><td>Jump to Lightspeed</td><td>14 Mar 2025</td><td>{{price:610308}}</td></tr>
<tr><td>3</td><td>Twilight of the Republic</td><td>8 Nov 2024</td><td>{{price:578939}}</td></tr>
<tr><td>2</td><td>Shadows of the Galaxy</td><td>12 Jul 2024</td><td>{{price:549696}}</td></tr>
<tr><td>1</td><td>Spark of Rebellion</td><td>8 Mar 2024</td><td>{{price:533897}}</td></tr>
</tbody>
</table>
<p>Booster box prices are TCGplayer's market price in US dollars, refreshed daily. Click through from the <a href="/">Star Wars Unlimited hub</a> to any set for every product and store.</p>

<h2>Other releases between sets</h2>
<ul>
<li><strong>Icons 2027 Edition</strong> (20 November 2026): a 194-card mini-set for new and returning players, with a starter box ({{price:719669}}) and 9-card boosters. See <a href="/blog/best-star-wars-unlimited-product-for-beginners">the best product for a new player</a>.</li>
<li><strong>2026 Twin Suns decks</strong> (May 2026): four preconstructed decks for the three-to-four player format. See <a href="/blog/star-wars-unlimited-twin-suns-decks">which Twin Suns deck to buy</a>.</li>
<li><strong>Intro Battle: Hoth</strong> (3 October 2025): the learn-to-play box sold at mainstream retailers.</li>
<li><strong>Gift boxes</strong> (late October / November each year): the 2025 and 2026 Gift Boxes.</li>
</ul>

<h2>The rhythm: three sets a year</h2>
<p>Since launch, main sets have come out in March, July and November (October for Homeworlds), each with a standard booster display, a Carbonite Edition display, a prerelease kit and two Spotlight decks. In 2027 they start in February and May, and Twin Suns decks take the Spotlight decks' place from System Overload. Premier also rotates: the first three sets left Premier in March 2026, and later sets will follow in future rotations, so buying for tournament play means buying recent sets.</p>
`,
  faq: [
    { q: "When is the next Star Wars Unlimited set?", a: "Legacy of Skywalker, set 10, releases on 12 February 2027. System Overload follows on 7 May 2027." },
    { q: "What is the newest Star Wars Unlimited set?", a: "Homeworlds, set 9, released on 9 October 2026. Icons 2027 Edition, a smaller set for new players, followed on 20 November 2026." },
    { q: "How often do Star Wars Unlimited sets come out?", a: "About three main sets a year, in March, July and the autumn (October or November)." },
  ],
};
