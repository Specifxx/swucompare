/** @type {import('next').NextConfig} */
// Cost notes (TCG Prices' engine, DECISIONS.md): public pages read committed JSON under data/, never a database, so the
// data files ship with every server function. One CDN copy per catalogue URL: the product, set, sealed, hub and pre-order
// pages are `dynamic = "force-dynamic"` and Vercel's CDN keeps each rendered copy for a day, serving it stale for another
// day while one render refreshes it. No ISR write, nothing prerendered at build. The header never covers /go or /api.
const CDN_CACHE = "public, s-maxage=86400, stale-while-revalidate=86400";
const CDN_PAGES = ["/premium/:tool", "/card/:slug", "/sets/:slug", "/sealed/:type", "/games/:slug", "/games/:slug/:type", "/preorders/:slug", "/stores/:key"];

module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Product photos come straight from TCGplayer's CDN; Vercel image optimisation is billed per image, so it stays off.
    unoptimized: true,
  },
  experimental: {
    outputFileTracingIncludes: {
      // data/amazon: ASINs; data/amazon-live: the prices this build fetched (lib/amazon-live.ts), off until credentials exist.
      // The stores' measured shipping (lib/store-shipping.ts, copied from TCG Prices by the daily sync), only where a price table draws it.
      "/card/**": ["./data/shipping/borrowed.json"],
      "/*/quick/**": ["./data/shipping/borrowed.json"],
      "/**": ["./data/public/**/*", "./data/history/**/*", "./data/store-lows/**/*", "./data/amazon/*.json", "./data/launch/*.json", "./data/amazon-live/*.json", "./data/redirects/*.json"],
    },
  },
  async redirects() {
    return [
      // The Vercel project alias 308s to the real host; /api/* is left alone so a webhook is never sent through a redirect.
      { source: "/", has: [{ type: "host", value: "swucompare.vercel.app" }], destination: "https://swucompare.com/", permanent: true },
      { source: "/:path((?!api/).+)", has: [{ type: "host", value: "swucompare.vercel.app" }], destination: "https://swucompare.com/:path", permanent: true },
      { source: "/deals", destination: "/tools/deal-finder", permanent: true },
      // One game: the game list and the game hub are the home page's job. /games/flesh-and-blood/<type> pages stay.
      { source: "/games", destination: "/", permanent: true },
      { source: "/games/:slug", destination: "/", permanent: true },
      { source: "/games/:slug/:type", destination: "/sealed/:type", permanent: true },
    ];
  },
  // The shared account and alert service, on THIS site's own address (owner, 2026-11-19: sign-in never sends a visitor to another
  // site). Vercel proxies these paths to the service; the browser's address bar never leaves this site.
  async rewrites() {
    const afterFiles = [
      { source: "/account-service/alerts/:path(confirm|manage|unsubscribe)", destination: "https://riftcompare.com/api/sister-alerts/:path" },
      { source: "/account-service/oauth/:provider(google|discord)", destination: "https://riftcompare.com/api/sister-premium/oauth/:provider" },
      { source: "/account-service/oauth/:provider(google|discord)/callback", destination: "https://riftcompare.com/api/auth/oauth/:provider/callback" },
    ];
    return { beforeFiles: [], afterFiles, fallback: [] };
  },
  async headers() {
    return [
      ...CDN_PAGES.map((source) => ({ source, headers: [{ key: "Vercel-CDN-Cache-Control", value: CDN_CACHE }] })),
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

// Traffic gate (owner, 19 Dec 2026): ads and pop-ups by consistent daily visitors, read once at build (traffic-gate.cjs).
const { trafficGateEnv } = require("./traffic-gate.cjs");
const trafficGateBase = module.exports;
module.exports = async (...args) => {
  const base = typeof trafficGateBase === "function" ? await trafficGateBase(...args) : trafficGateBase;
  const env = await trafficGateEnv("swu");
  return { ...base, env: { ...(base.env || {}), ...env } };
};
// Tests and scripts that read the config's fields directly (redirects, headers) still find them.
if (typeof trafficGateBase === "object") Object.assign(module.exports, trafficGateBase);
