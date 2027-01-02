import type { Post } from "./types";
import { swuBoosterBoxGuide } from "./swu-booster-box-guide";
import { swuAshesVsHomeworlds } from "./swu-ashes-vs-homeworlds";
import { swuSpotlightDecks } from "./swu-spotlight-decks";
import { swuBeginners } from "./swu-beginners";
import { swuReleaseDates } from "./swu-release-dates";
import { swuLegacyCards } from "./swu-legacy-of-skywalker-cards";
import { swuTwinSuns } from "./swu-twin-suns";

// A post here answers one Star Wars Unlimited buyer's question that the day's prices answer, written around real numbers
// (tokens, lib/game-study.ts). Every post is SWUCompare's own: never a copy of a TCG Prices guide (one network, two hosts).
import { post as legacyPreorder } from "./swu-legacy-preorder";
import { post as msrpGuide } from "./msrp";
export const POSTS: Post[] = [msrpGuide, swuLegacyCards, legacyPreorder, swuBoosterBoxGuide, swuAshesVsHomeworlds, swuSpotlightDecks, swuBeginners, swuReleaseDates, swuTwinSuns];
