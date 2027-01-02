// Published US list prices (MSRP). RULE: a number goes in only when somebody published it for THAT product, with the page it came from.
// Never guessed, never converted. `worked` marks the one sum we do ourselves: the packs in a box times that pack's published price.
export interface ListPrice {
  /** TCGplayer product id. */
  id: number;
  group: string;
  cents: number;
  source: string;
  worked?: boolean;
}

const SKYWALKER = "https://store.asmodee.com/products/star-wars-unlimited-legacy-of-skywalker-booster-display";
const HOMEWORLDS = "https://store.asmodee.com/collections/star-wars-unlimited/products/star-wars-unlimited-homeworlds-booster-display";
const ASHES = "https://store.asmodee.com/collections/new-releasess/products/star-wars-unlimited-ashes-of-the-empire-booster-display";
const LAWLESS = "https://store.asmodee.com/collections/star-wars-unlimited-a-lawless-time";
const SECRETS = "https://store.asmodee.com/collections/star-wars-unlimited-secrets-of-power";
const ALL = "https://store.asmodee.com/collections/star-wars-unlimited";
const MAUL = "https://store.asmodee.com/products/star-wars-unlimited-legends-of-the-force-spotlight-deck-darth-maul";

export const MSRP: ListPrice[] = [
  { id: 739308, group: "boxes", cents: 11976, source: SKYWALKER },
  { id: 710961, group: "boxes", cents: 11976, source: HOMEWORLDS },
  { id: 693390, group: "boxes", cents: 11976, source: ASHES },
  { id: 672287, group: "boxes", cents: 11976, source: LAWLESS },
  { id: 652036, group: "boxes", cents: 11976, source: SECRETS },
  { id: 578939, group: "boxes", cents: 11976, source: ALL },
  { id: 672294, group: "decks", cents: 2499, source: LAWLESS },
  { id: 672295, group: "decks", cents: 2499, source: LAWLESS },
  { id: 654606, group: "decks", cents: 2499, source: SECRETS },
  { id: 654607, group: "decks", cents: 2499, source: SECRETS },
  { id: 626662, group: "decks", cents: 2499, source: MAUL },
  { id: 581258, group: "decks", cents: 3499, source: ALL },
];
