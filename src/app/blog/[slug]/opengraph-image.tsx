// A guide's link preview (owner, 2026-12-18: every guide's thumbnail shows an actual product). Drawn ONCE per guide at build
// (generateStaticParams over the posts, no revalidate): the post's TCGplayer product photos (BLOG_PHOTOS) on a white plate
// beside its title. A few guides, so a few static PNGs: no ISR writes, no function per visit. A photo that cannot be fetched
// at build is left out rather than failing the build; tests/blog-photos.test.ts makes sure every post names its photos.
import { ImageResponse } from "next/og";
import { photoDataUrl } from "@/lib/og-photo";
import { SITE } from "@/site.config";
import { posts } from "@/lib/posts";
import { blogPhotoUrls } from "@/content/blog/photos";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => posts().map((p) => ({ slug: p.slug }));
export const alt = `A ${SITE.name} guide`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dataUrl = (src: string) => photoDataUrl(src, 15000);

export default async function Image({ params }: { params: { slug: string } }) {
  const p = posts().find((x) => x.slug === params.slug);
  const t = SITE.theme;
  const title = p?.title ?? SITE.name;
  const photos = (await Promise.all(blogPhotoUrls(params.slug).slice(0, 3).map(dataUrl))).filter((x): x is string => !!x);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: t.pageDark, color: "#fff", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: photos.length ? 600 : 1200, padding: "48px 56px" }}>
          <div style={{ fontSize: 28, color: t.brandLight, fontWeight: 700 }}>{`${SITE.name} guide`}</div>
          <div style={{ fontSize: title.length > 70 ? 42 : 50, fontWeight: 800, lineHeight: 1.12, marginTop: 16 }}>{title}</div>
          <div style={{ fontSize: 24, color: "#cfd6e6", marginTop: 22 }}>Live store prices in the US, UK, Canada, Australia and Europe</div>
        </div>
        {photos.length > 0 && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 600, background: "#ffffff", padding: 28, gap: 16 }}>
            {photos.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
              <img key={src.slice(-40)} src={src} style={{ width: Math.floor(520 / photos.length), height: 520, objectFit: "contain" }} />
            ))}
          </div>
        )}
      </div>
    ),
    size,
  );
}
