import type { Launch } from "./launch-cards";

/** The sets with a card gallery now (scripts/launch-cards.ts reads their cards from TCGplayer's list every day). */
export interface SiteLaunch extends Launch {
  /** The set, as the gallery's heading and picture texts say it. */
  name: string;
  colourLabel: string;
  swatches?: Record<string, string>;
}

export const LAUNCHES: readonly SiteLaunch[] = [
  {
    slug: "legacy-of-skywalker",
    name: "Legacy of Skywalker",
    colourLabel: "Aspect",
    swatches: { Vigilance: "#3b82f6", Command: "#22a35a", Aggression: "#e0383e", Cunning: "#eab308", Villainy: "#3f3f46", Heroism: "#d4d4d8" },
    groups: [{ category: 79, group: 24983 }],
    fields: { colour: "Aspect", type: ["CardType"], kind: "rarity", stats: [["Cost", "Cost {}"], ["Power", "Power {}"], ["HP", "HP {}"], ["Arena Type", "{}"], ["Traits", "{}"]], text: ["Description"] },
    top: ["Legendary", "Special", "Rare", "Uncommon"],
    until: "2027-03-12",
  },
];
