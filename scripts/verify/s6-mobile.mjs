// S6 No horizontal scroll at 360px; touch targets ≥44px (inline text links inside sentences are exempt, per WCAG 2.5.8).
import { BASE, PERSONAL, browser, result } from "./lib.mjs";

export async function run() {
  const b = await browser();
  const problems = [];
  try {
    for (const url of ["/", PERSONAL]) {
      const page = await b.newPage({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true });
      await page.goto(BASE + url, { waitUntil: "networkidle" });
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (over > 0) {
        const culprits = await page.evaluate(() => [...document.querySelectorAll("body *")].filter((el) => el.getBoundingClientRect().right > document.documentElement.clientWidth + 1).slice(0, 3).map((el) => el.tagName.toLowerCase() + (el.className && typeof el.className === "string" ? "." + el.className.split(" ")[0] : "")));
        problems.push(`h-scroll ${over}px${url === "/" ? "" : " (?for)"}: ${culprits.join(", ")}`);
      }
      const small = await page.evaluate(() => {
        const isInline = (el) => {
          if (el.tagName !== "A") return false;
          const p = el.closest("p, li, dd, td, figcaption, blockquote");
          if (!p) return false;
          const own = (el.textContent || "").trim().length, all = (p.textContent || "").trim().length;
          return all - own > 12; // link sits inside running text
        };
        return [...document.querySelectorAll("a[href], button, input, select, textarea, summary, [role=button], [tabindex]:not([tabindex='-1'])")]
          .filter((el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && !el.closest("[hidden], dialog:not([open])"); })
          .filter((el) => !isInline(el) && !el.classList.contains("skip"))
          .map((el) => { const r = el.getBoundingClientRect(); return { r, label: (el.getAttribute("aria-label") || el.textContent || el.tagName).trim().slice(0, 24) }; })
          .filter(({ r }) => r.width < 44 || r.height < 44)
          .map(({ r, label }) => `"${label}" ${Math.round(r.width)}×${Math.round(r.height)}`);
      });
      if (small.length) problems.push(`${small.length} small targets${url === "/" ? "" : " (?for)"}: ${small.slice(0, 4).join(", ")}`);
      await page.close();
    }
  } finally { await b.close(); }
  return result("S6", "360px, 44px targets", problems.length === 0, problems.length ? problems.join(" · ") : "no h-scroll, all targets ≥44px");
}
