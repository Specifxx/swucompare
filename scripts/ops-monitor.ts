// Runs in GitHub Actions every three hours (ops-monitor.yml). Each check
// returns ok / warn / fail. Every result is written to ops-status.json, which the
// workflow publishes on this repo's `ops-status` branch for Empire HQ
// (riftcompare.com/admin/hq) and the one Monday report (owner, 2026-11-02:
// "one Monday email", amber only on the dashboard). Only a FAIL fails the run,
// and a failed run is GitHub's email to the owner: red is the only thing that
// mails. Add a check here for every new scheduled job, API or limit.
import fs from "node:fs";
import path from "node:path";
import { SITE_HOST } from "@/lib/site";

type Result = { name: string; status: "ok" | "warn" | "fail"; detail: string };
const site = (process.env.NEXT_PUBLIC_SITE_URL || `https://${SITE_HOST}`).replace(/\/$/, "");
// Until the site is live (the SITE_URL repository variable is set at launch),
// the live checks warn instead of failing every three hours.
const live = !!process.env.NEXT_PUBLIC_SITE_URL;

async function check(name: string, fn: () => Promise<Omit<Result, "name">>): Promise<Result> {
  try {
    return { name, ...(await fn()) };
  } catch (e) {
    return { name, status: "fail", detail: (e as Error).message };
  }
}

const page = (p: string) => async (): Promise<Omit<Result, "name">> => {
  if (!live) return { status: "warn", detail: "SITE_URL repository variable not set — live checks skipped" };
  const r = await fetch(`${site}${p}`, { signal: AbortSignal.timeout(20000) });
  return r.ok ? { status: "ok", detail: `${r.status}` } : { status: "fail", detail: `HTTP ${r.status}` };
};

async function main() {
  const meta = JSON.parse(fs.readFileSync(path.join(process.cwd(), "data/public/meta.json"), "utf8")) as {
    updatedAt: string;
    counts?: { sealed?: number; offers?: number; sets?: number };
    source?: { at?: string };
  };
  const results = await Promise.all([
    // The Gold and Diamond tools (lib/gold-file.ts, 2026-12-25): people pay for them, so files that stopped being written are red.
    check("Premium tool files", async () => {
      const { readGold } = await import("@/lib/gold-file");
      const f = readGold("US");
      if (!f) return { status: "fail", detail: "no US file: the Premium tool files step of the price job is failing" };
      const days = (Date.now() - Date.parse(f.through)) / 86_400_000;
      return { status: days > 4 ? "fail" : days > 2.5 ? "warn" : "ok", detail: `${f.rows.length} US rows, ${f.through}` };
    }),
    check("Live site", page("/")),
    check("The sealed hub", page("/sealed")),
    check("Alert feed", page("/alert-feed.json")),
    check("Sitemap", page("/sitemap.xml")),
    // SWUCompare visits no store: sync.yml copies TCG Prices' Star Wars: Unlimited rows once a day (DECISIONS.md, 2026-12-18).
    check("Daily price sync", async () => {
      const ageH = (Date.now() - new Date(meta.source?.at ?? meta.updatedAt).getTime()) / 3_600_000;
      if (ageH > 50) return { status: "fail", detail: `prices are ${ageH.toFixed(0)}h old (TCG Prices' data or sync.yml stopped)` };
      return { status: ageH > 30 ? "warn" : "ok", detail: `${ageH.toFixed(1)}h old` };
    }),
    // Bing (and Copilot, Yahoo and DuckDuckGo, which read its index) hears of changed pages after each release (scripts/indexnow-submit.ts).
    // Amber, never red: a wait that never sees the release live, or a key IndexNow refuses, only slows those engines down.
    check("Bing ping", async () => {
      let at = "";
      try {
        at = (JSON.parse(fs.readFileSync(path.join(process.cwd(), "data/state/indexnow.json"), "utf8")) as { at: string }).at;
      } catch {}
      const h = (Date.now() - Date.parse(at)) / 3_600_000;
      return h < 72 ? { status: "ok", detail: `last accepted ${h.toFixed(1)}h ago` } : { status: "warn", detail: `no ping accepted ${at ? `since ${at}` : "yet"}: check the IndexNow steps of sync.yml` };
    }),
    check("Catalogue size", async () => {
      const n = meta.counts?.sealed ?? 0;
      if (n < 20) return { status: "fail", detail: `only ${n} products` };
      return { status: n < 80 ? "warn" : "ok", detail: `${n} products, ${meta.counts?.offers ?? 0} offers, ${meta.counts?.sets ?? 0} sets` };
    }),
  ]);
  for (const r of results) console.log(`${r.status.toUpperCase().padEnd(4)} ${r.name}: ${r.detail}`);
  // Empire HQ's copy (status and our own sentences only: the branch is public, like this log).
  const overall = results.some((r) => r.status === "fail") ? "fail" : results.some((r) => r.status === "warn") ? "warn" : "ok";
  const status = { v: 1, site: SITE_HOST, at: new Date().toISOString(), overall, checks: results };
  fs.writeFileSync(process.env.OPS_STATUS_FILE || "ops-status.json", JSON.stringify(status, null, 1) + "\n");
  const bad = results.filter((r) => r.status === "fail");
  if (bad.length) {
    // A failed run makes GitHub email the repo owner (no email service needed). Warnings
    // wait for Empire HQ and the Monday report.
    console.error(`
${bad.length} check(s) failed: ${bad.map((r) => r.name).join(", ")}`);
    process.exit(1);
  }
}
main();
