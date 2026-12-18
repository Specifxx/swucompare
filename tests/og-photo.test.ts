import { test } from "node:test";
import assert from "node:assert/strict";
import { drawablePhoto, plateUrl } from "../src/lib/og-photo-card";

test("the share card draws only TCGplayer's own product photos, at the 1000-pixel rendition", () => {
  assert.ok(drawablePhoto("https://tcgplayer-cdn.tcgplayer.com/product/710961_200w.jpg"));
  assert.ok(!drawablePhoto(null));
  assert.ok(!drawablePhoto("https://example.com/x.webp"));
  assert.equal(plateUrl("https://tcgplayer-cdn.tcgplayer.com/product/710961_200w.jpg"), "https://tcgplayer-cdn.tcgplayer.com/product/710961_in_1000x1000.jpg");
});
