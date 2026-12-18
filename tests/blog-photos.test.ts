import { test } from "node:test";
import assert from "node:assert/strict";
import { POSTS } from "@/content/blog";
import { BLOG_PHOTOS } from "@/content/blog/photos";
import { products } from "@/lib/data";

// Owner, 2026-12-18: "make sure all the guides we output have an image thumbnail of an actual product or card or item".
// Every post names 1-3 real catalogue products for its thumbnail and link preview, and its image is the drawn preview.
test("every guide has a real product photo thumbnail", () => {
  const ids = new Set(products().map((p) => p.id));
  for (const p of POSTS) {
    const photos = BLOG_PHOTOS[p.slug] ?? [];
    assert.ok(photos.length >= 1 && photos.length <= 3, `${p.slug} needs 1-3 product photos in content/blog/photos.ts`);
    for (const id of photos) assert.ok(ids.has(id), `${p.slug}: ${id} is not in the catalogue`);
    assert.equal(p.image?.src, `/blog/${p.slug}/opengraph-image`, `${p.slug}: image is its photo preview`);
    assert.ok(p.image?.alt, `${p.slug}: image alt`);
  }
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
