import test from "node:test";
import assert from "node:assert/strict";
import { posts } from "../src/lib/posts";
import { BLOG_PHOTOS, blogPhotoUrls } from "../src/content/blog/photos";

test("blog thumbnails: every photo entry is a real post with one to three TCGplayer product photos", () => {
  const slugs = new Set(posts().map((p) => p.slug));
  for (const [slug, ids] of Object.entries(BLOG_PHOTOS)) {
    assert.ok(slugs.has(slug), `${slug} is a post`);
    assert.ok(ids.length >= 1 && ids.length <= 3, slug);
    assert.equal(new Set(ids).size, ids.length, `${slug}: no repeated photo`);
  }
  for (const u of Object.keys(BLOG_PHOTOS).flatMap(blogPhotoUrls)) assert.match(u, /^https:\/\/tcgplayer-cdn\.tcgplayer\.com\/product\/\d+_in_1000x1000\.jpg$/);
});

// Owner, 2026-12-18: every guide or blog post has a thumbnail of a real product, from our own catalogue.
test("every post has real product photos, each a product in the catalogue", async () => {
  const { POSTS } = await import("../src/content/blog/index");
  const { products } = await import("../src/lib/data");
  const ids = new Set(products().map((p: { id: number }) => p.id));
  for (const p of POSTS) {
    const photos = BLOG_PHOTOS[p.slug] ?? [];
    assert.ok(photos.length > 0, `${p.slug} has no product photo`);
    for (const id of photos) assert.ok(ids.has(id), `${p.slug}: ${id} is not in the catalogue`);
  }
});
