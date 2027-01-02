// Guide thumbnails show real products and cards (owner, 2026-12-17: "thumbnails should feature actual products and characters"):
// up to three TCGplayer product photos per post, hotlinked (images are TCGplayer's own, never copied). Ids are TCGplayer product ids
// from the catalogue. A post with no entry keeps its drawn cover (public/blog).
// Owner, 2026-12-18: EVERY guide carries real product photos (tests/blog-photos.test.ts fails on a post without an entry).
export const BLOG_PHOTOS: Record<string, number[]> = {
  "star-wars-unlimited-msrp-box-pack-deck-prices": [710961, 693390, 672295],
  "legacy-of-skywalker-booster-box-pre-order-or-wait": [719671, 710961, 693390],
  "legacy-of-skywalker-card-list-spoilers": [710961],
  "star-wars-unlimited-booster-box-guide": [710961, 710968, 693390],
  "ashes-of-the-empire-vs-homeworlds": [693390, 710961],
  "star-wars-unlimited-spotlight-decks-which-to-buy": [721888, 722196, 693638],
  "best-star-wars-unlimited-product-for-beginners": [719669, 722768, 659590],
  "star-wars-unlimited-release-dates": [710961, 693390, 672287],
  "star-wars-unlimited-twin-suns-decks": [692109, 680635, 680637],
};

export function blogPhotoUrls(slug: string): string[] {
  return (BLOG_PHOTOS[slug] ?? []).map((id) => `https://tcgplayer-cdn.tcgplayer.com/product/${id}_in_1000x1000.jpg`);
}
