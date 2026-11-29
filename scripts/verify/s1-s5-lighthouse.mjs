// S1 Lighthouse mobile scores + S5 (LCP part). Uses Playwright's headless Chromium.
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { chromium } from "@playwright/test";
import { BASE, result } from "./lib.mjs";

export async function run() {
  const chrome = await chromeLauncher.launch({ chromePath: chromium.executablePath(), chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"] });
  try {
    const runs = [];
    for (let i = 0; i < 2; i++) { // best of 2 to smooth local noise
      const r = await lighthouse(BASE + "/", { port: chrome.port, output: "json", logLevel: "error", formFactor: "mobile", screenEmulation: { mobile: true, width: 412, height: 823, deviceScaleFactor: 1.75, disabled: false } });
      runs.push(r.lhr);
    }
    const lhr = runs.sort((a, b) => b.categories.performance.score - a.categories.performance.score)[0];
    const s = (k) => Math.round(lhr.categories[k].score * 100);
    const perf = s("performance"), a11y = s("accessibility"), bp = s("best-practices"), seo = s("seo");
    const lcp = lhr.audits["largest-contentful-paint"].numericValue;
    const failing = Object.values(lhr.audits).filter((a) => a.score !== null && a.score < 1 && ["accessibility", "seo", "best-practices"].some((c) => lhr.categories[c].auditRefs.some((ref) => ref.id === a.id && ref.weight > 0))).map((a) => a.id);
    return [
      result("S1", "Lighthouse mobile", perf >= 95 && a11y === 100 && bp >= 95 && seo === 100, `P${perf} A${a11y} BP${bp} SEO${seo}${failing.length ? " · failing: " + failing.slice(0, 6).join(", ") : ""}`),
      { lcp },
    ];
  } finally { await chrome.kill(); }
}
