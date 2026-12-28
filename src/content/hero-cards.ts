// The cards that fall through the home page's hero (owner, 2026-12-28): real cards of this game, TCGplayer's own photos by product id,
// hotlinked, never copied. Decoration only: no name, price or link is drawn. Upright cards only, the shape the hero cuts them to.
const CARDS: [id: number, name: string][] = [
  [732023, "Yoda, A Disturbing Puzzle"],
  [731839, "Ahsoka Tano, Not on My Death Watch"],
  [732030, "Obi-Wan Kenobi, I Sense a Trap"],
  [732108, "Rey, Embracing Destiny"],
  [732094, "Kylo Ren, Relentless"],
  [731881, "Mace Windu, Dropping By"],
  [732143, "Han Solo, Gamblin' Man"],
  [732009, "General Grievous, Four-Armed Menace"],
];

export const HERO_CARDS = CARDS.map(([id]) => `https://tcgplayer-cdn.tcgplayer.com/product/${id}_400w.jpg`);
