import type { Post } from "./types";
import { storyBars, storyFigures, storyShelf, storyTimeline } from "@/lib/story";

// New-year guide, 29 Dec 2026 (owner's ask). One question: pre-order the first 2027 box or wait. Prices are TCGplayer's market price in this site's daily
// history (14 Nov to 28 Dec 2026), written as dated figures. Dates: Fantasy Flight Games, via ICv2 64113 (Legacy of Skywalker 12 Feb, System Overload
// 7 May 2027); Magic's Star Wars set is dated 2027 only (ICv2 64057). No list price or pack count is claimed for Legacy of Skywalker. No forecast.
export const post: Post = {
  slug: "legacy-of-skywalker-booster-box-pre-order-or-wait",
  image: { src: "/blog/legacy-of-skywalker-booster-box-pre-order-or-wait/opengraph-image", alt: "Star Wars Unlimited booster boxes compared before Legacy of Skywalker" },
  title: "Legacy of Skywalker Booster Box: Pre-Order Now or Wait?",
  description: "Legacy of Skywalker is US$90 on pre-order, more than any 2026 main set costs now. What the last Star Wars Unlimited release did, and what to do before 12 February.",
  date: "2026-12-29",
  keywords: ["legacy of skywalker booster box", "legacy of skywalker pre order", "star wars unlimited booster box price", "star wars unlimited 2027", "cheapest star wars unlimited booster box", "icons 2027 edition booster box price"],
  html: `
<p>We would wait. The Legacy of Skywalker booster box was <strong>US$90</strong> on TCGplayer on 23 December 2026, when it was first listed. No 2026 main set costs that much: they are between US$57 and US$76. And the last Star Wars: Unlimited product to come out, Icons 2027 Edition, lost more than a third of its price in the ten days around its release.</p>
${storyShelf([
  { src: 719671, alt: "Icons 2027 Edition booster display", href: "/card/icons-2027-edition-booster-display" },
  { src: 710961, alt: "Homeworlds booster display", href: "/card/homeworlds-booster-display" },
  { src: 693390, alt: "Ashes of the Empire booster display", href: "/card/ashes-of-the-empire-booster-display" },
  { src: 672287, alt: "A Lawless Time booster display", href: "/card/a-lawless-time-booster-display" },
])}

<h2>What Icons 2027 did when it came out</h2>
${storyFigures([
  { show: "$118", label: "14 November, on pre-order" },
  { show: "$94", label: "20 November, release day" },
  { show: "$67", label: "24 November, four days later" },
])}
<p>That is one booster display, tracked every day on TCGplayer's market price. It has not gone back to its pre-order price. From 24 November to 28 December it stayed between US$66 and US$73, and it ended the year at US$68. Anyone who waited one week after release paid about US$50 less than an early pre-order.</p>
<p>It is one release, and Icons is a smaller set than Legacy of Skywalker, so don't read it as a rule. It is still the best evidence there is for this game right now.</p>

<h2>What a Star Wars Unlimited box costs, set by set</h2>
${storyBars("TCGplayer market price of a standard booster display, late December 2026.", [
  { label: "Legacy of Skywalker (pre-order)", value: 90, show: "$90" },
  { label: "A Lawless Time", value: 76, show: "$76", note: "$71 on 14 November" },
  { label: "Spark of Rebellion", value: 70, show: "$70", note: "$62 on 14 November" },
  { label: "Ashes of the Empire", value: 69, show: "$69", note: "$71 on 14 November" },
  { label: "Icons 2027 Edition", value: 68, show: "$68", note: "$118 on 14 November" },
  { label: "Homeworlds", value: 57, show: "$57", note: "$59 on 14 November" },
  { label: "Jump to Lightspeed", value: 46, show: "$46", note: "$47 on 14 November" },
  { label: "Legends of the Force", value: 44, show: "$44", note: "$40 on 14 November" },
  { label: "Shadows of the Galaxy", value: 40, show: "$40", note: "$43 on 14 November" },
  { label: "Secrets of Power", value: 39, show: "$39", note: "$39 on 14 November" },
  { label: "Twilight of the Republic", value: 33, show: "$33", note: "$33 on 14 November" },
])}
<p>Two things stand out. Most boxes barely moved in six weeks, so there is no hurry to buy one. And age alone doesn't make a box dear: Spark of Rebellion, the first set, costs more than Homeworlds, the newest, but the second and third sets are among the cheapest of all.</p>

<h2>Star Wars Unlimited in 2027</h2>
${storyTimeline([
  { when: "12 February 2027", title: `<a href="/card/legacy-of-skywalker-booster-display">Legacy of Skywalker</a>`, text: "Set 10, led by Rey and Kylo Ren. The last set with Spotlight decks.", soon: true },
  { when: "7 May 2027", title: "System Overload", text: "The next main set. Twin Suns decks take over from the Spotlight decks." },
  { when: "Later in 2027", title: "Galaxy at War and Icons 2028 Edition", text: "Named on Fantasy Flight's calendar, with no dates yet." },
])}
<p>Dates are Fantasy Flight's, as reported by <a href="https://icv2.com/articles/news/view/64113/kylo-ren-rey-carry-legacy-skywalker" rel="nofollow">ICv2</a>. The full list, back to the first set, is on our <a href="/blog/star-wars-unlimited-release-dates">release dates page</a>.</p>
<p>One mix-up to avoid: Magic: The Gathering also has a Star Wars set planned for 2027, <a href="https://icv2.com/articles/news/view/64057/can-two-star-wars-tcgs-coexist-wotc-will-release-magic-the-gathering-star-wars" rel="nofollow">with no exact date yet</a>. It is a different game, and its cards don't work in Unlimited. If a listing says "Star Wars booster box 2027" and doesn't say Unlimited, check which one it is before you pay.</p>

<h2>What we'd do</h2>
<ul>
<li><strong>Want it for release weekend:</strong> compare the shops on the <a href="/preorders">pre-orders page</a> and order from the cheapest one you trust. Don't pay more than US$90.</li>
<li><strong>Can wait a week:</strong> look again around 19 February, when every shop has stock.</li>
<li><strong>Want boxes to open now:</strong> {{card:710961}} is the cheapest 2026 main set. See <a href="/blog/ashes-of-the-empire-vs-homeworlds">Ashes of the Empire vs Homeworlds</a> for which suits you.</li>
<li><strong>Buying for a draft night on a budget:</strong> Twilight of the Republic was US$33 a box, the lowest of any set. It has left the Premier format, so buy it to play with friends, not for a tournament deck.</li>
<li><strong>Found a price somewhere else:</strong> our <a href="/tools/is-this-a-good-price">price checker</a> tells you how it compares.</li>
</ul>
`,
  faq: [
    { q: "How much is a Legacy of Skywalker booster box?", a: "US$90 on TCGplayer's market price when it was first listed on 23 December 2026. Shops taking pre-orders are compared on our pre-orders page." },
    { q: "When does Legacy of Skywalker come out?", a: "12 February 2027. System Overload follows on 7 May 2027." },
    { q: "Do Star Wars Unlimited boxes get cheaper after release?", a: "The last one did. Icons 2027 Edition went from US$118 on 14 November 2026 to US$67 on 24 November, four days after release, and has stayed near US$68." },
    { q: "What is the cheapest Star Wars Unlimited booster box?", a: "Twilight of the Republic, at US$33 on 28 December 2026. Of the 2026 main sets it is Homeworlds, at US$57." },
  ],
};
