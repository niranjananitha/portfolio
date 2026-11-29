// S2 axe-core violations (0) and S3 WCAG AA contrast (axe color-contrast rule), default + personalised page.
import AxeBuilder from "@axe-core/playwright";
import { BASE, PERSONAL, browser, result } from "./lib.mjs";

export async function run() {
  const b = await browser();
  const all = [], contrast = [];
  try {
    for (const url of ["/", PERSONAL]) {
      for (const width of [360, 1280]) {
        const ctx = await b.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
        const page = await ctx.newPage();
        await page.goto(BASE + url, { waitUntil: "networkidle" });
        const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
        for (const v of r.violations) (v.id === "color-contrast" ? contrast : all).push(`${v.id}@${width}${url === "/" ? "" : "?for"} (${v.nodes.length}): ${v.nodes[0]?.target?.join(" ")}`);
        await ctx.close();
      }
    }
  } finally { await b.close(); }
  return [
    result("S2", "axe-core violations", all.length === 0 && contrast.length === 0, all.length + contrast.length === 0 ? "0" : [...all, ...contrast].slice(0, 5).join(" | ")),
    result("S3", "WCAG AA contrast", contrast.length === 0, contrast.length ? contrast.slice(0, 4).join(" | ") : "all text passes"),
  ];
}
