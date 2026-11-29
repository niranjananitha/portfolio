// S5 Initial JS ≤120 KB gzipped (+ LCP from the Lighthouse run: Lighthouse's default mobile throttling is stricter than Fast 4G).
import zlib from "node:zlib";
import { BASE, browser } from "./lib.mjs";

export async function run() {
  const b = await browser();
  try {
    const page = await b.newPage();
    const sizes = [];
    page.on("response", async (r) => { if (r.request().resourceType() === "script") { try { sizes.push([r.url(), zlib.gzipSync(await r.body(), { level: 9 }).length]); } catch {} } });
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const total = sizes.filter(([u]) => u.startsWith(BASE)).reduce((a, [, n]) => a + n, 0);
    return { jsKB: total / 1024, files: sizes.length };
  } finally { await b.close(); }
}
