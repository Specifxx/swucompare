import type { Post } from "./types";

// Legacy of Skywalker's cards while they are being shown (2026-12-30, owner: a card gallery of every reveal for each game launching from 29
// January, in Google). Names and numbers from Twin Suns Hub's list of the public reveals (25 Dec 2026), mechanics from ICv2. The
// gallery (lib/launches.ts) draws itself in once TCGplayer lists cards with pictures.
export const swuLegacyCards: Post = {
  slug: "legacy-of-skywalker-card-list-spoilers",
  gallery: "legacy-of-skywalker",
  image: { src: "/blog/legacy-of-skywalker-card-list-spoilers/opengraph-image", alt: "Homeworlds booster display, the Star Wars Unlimited set before Legacy of Skywalker" },
  title: "Legacy of Skywalker Card List: Every Star Wars Unlimited Spoiler So Far",
  description: "Every Legacy of Skywalker card shown so far, by number: Rey and Kylo Ren leaders, bases, units and lightsabers, and how inherit and purge work. Out 12 February 2027.",
  date: "2026-12-30",
  keywords: ["legacy of skywalker card list", "legacy of skywalker spoilers", "star wars unlimited legacy of skywalker cards", "star wars unlimited set 10 spoilers", "legacy of skywalker card gallery", "star wars unlimited leaks"],
  html: `
<p><strong>33 of the 267 cards</strong> in <strong>Legacy of Skywalker</strong>, Star Wars: Unlimited's tenth set, had been shown by 25 December 2026. The set releases on <strong>12 February 2027</strong>. The two leaders are <strong>Rey, All the Jedi</strong> and <strong>Kylo Ren, Force Majeure</strong>. Every card shown is below, by number.</p>
<!--launch-gallery-->
<h2>Leaders</h2>
<ul>
<li><b>003</b> Kylo Ren, Force Majeure</li>
<li><b>014</b> Rey, All the Jedi</li>
</ul>
<h2>Bases</h2>
<ul>
<li><b>021</b> Tomb of Bane, Moraband</li>
<li><b>022</b> Coven Enclave, Brendok</li>
<li><b>027</b> The Imperial Palace, Coruscant</li>
<li><b>028</b> Caretaker Village, Ahch-To</li>
</ul>
<h2>Units</h2>
<ul>
<li><b>035</b> Grogu, Child of Two Worlds</li>
<li><b>044</b> Thrawn's Legionnaire</li>
<li><b>046</b> Albrekh, Sith Alchemist</li>
<li><b>049</b> Supporting UA-TT</li>
<li><b>058</b> Anakin Skywalker, Small Fry</li>
<li><b>067</b> Luke Skywalker, Like My Father Before Me</li>
<li><b>097</b> Trudgen, Trophy Collector</li>
<li><b>098</b> General Hux, Malicious Compliance</li>
<li><b>103</b> Night Buzzard, Floating Dungeon</li>
<li><b>107</b> Shmi Skywalker, Don't Look Back</li>
<li><b>115</b> Rose Tico, I Saved You, Dummy</li>
<li><b>149</b> Darth Vader, Fueled by Hate</li>
<li><b>154</b> Anakin Skywalker, I'm Taking Him Now!</li>
<li><b>162</b> Adi Gallia, Rise</li>
<li><b>165</b> Mace Windu, Double Whammy</li>
<li><b>194</b> Shu Mai, Commerce Guild Presidente</li>
<li><b>195</b> Admiral Ozzel, In the Hot Seat</li>
<li><b>206</b> Aayla Secura, Let It Guide You</li>
<li><b>210</b> Ezra Bridger, Follow the Light</li>
<li><b>212</b> Luke Skywalker, See You Around, Kid</li>
<li><b>215</b> Leia Organa, Strong in the Force</li>
<li><b>257</b> Osha, Reluctant Detective</li>
</ul>
<h2>Upgrades and events</h2>
<ul>
<li><b>053</b> Kylo Ren's Lightsaber, Watch Your Fingers</li>
<li><b>167</b> The Skywalker Lightsaber, Legacy Ignited</li>
<li><b>219</b> Leia's Lightsaber, Finish My Journey</li>
<li><b>250</b> Kylo Ren's Helmet, Reforged</li>
<li><b>139</b> Bash (event)</li>
</ul>

<h2>How inherit and purge work</h2>
<p><strong>Inherit</strong> lets a card use its ability if you <strong>purge</strong> a card with the named keyword from your discard pile. Purging takes that card out of the discard pile for good, so your discard pile becomes something to spend. It suits the set's theme: a new hero draws on the ones who came before. The two leaders were introduced by <a href="https://icv2.com/articles/news/view/64113/kylo-ren-rey-carry-legacy-skywalker" rel="nofollow">ICv2</a> on 15 December 2026.</p>

<h2>Anakin and Luke, twice each</h2>
<p>Two Skywalkers have two cards each already: Anakin as Small Fry (058) and I'm Taking Him Now! (154), Luke as Like My Father Before Me (067) and See You Around, Kid (212). Darth Vader, Leia and Shmi are in too, and the lightsabers are cards of their own.</p>

<h2>Where this list comes from</h2>
<p>Names and numbers are from the public reveals collected by <a href="https://twinsunshub.com/sets/legacy-of-skywalker/" rel="nofollow">Twin Suns Hub</a>, read on 29 December 2026. The missing numbers have not been shown. Card pictures join this page as soon as TCGplayer lists them. For the box price and every other date, see <a href="/blog/star-wars-unlimited-release-dates">Star Wars Unlimited release dates</a>.</p>
`,
  faq: [
    { q: "How many cards are in Legacy of Skywalker?", a: "267 numbered cards. 33 had been shown by 25 December 2026." },
    { q: "Who are the leaders in Legacy of Skywalker?", a: "Two have been shown so far: Rey, All the Jedi and Kylo Ren, Force Majeure." },
    { q: "When does Legacy of Skywalker release?", a: "12 February 2027." },
  ],
};
