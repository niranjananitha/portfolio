// S10 Distinctness vs the reference hero (values from docs/PATTERNS.md). FAIL if ≥2 criteria match.
// Mark the hero element with data-hero.
import { BASE, browser, result } from "./lib.mjs";

function hue(rgb) {
  const [r, g, b] = rgb.match(/[\d.]+/g).slice(0, 3).map((n) => n / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (!d) return null;
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
}
const near = (a, b, tol) => a !== null && b !== null && Math.min(Math.abs(a - b), 360 - Math.abs(a - b)) <= tol;

export async function run() {
  const b = await browser();
  try {
    const page = await b.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    const d = await page.evaluate(() => {
      const hero = document.querySelector("[data-hero]") || document.querySelector("main section, main header");
      const h1 = document.querySelector("h1");
      const primary = hero?.querySelector("a[class*=rimary], button[class*=rimary]") || hero?.querySelector("a[class*=btn], a[class*=utton]");
      const kicker = document.querySelector("[class*=kicker]");
      const link = document.querySelector("main p a") || document.querySelector("main a");
      const logo = document.querySelector("header img, nav img, header svg");
      const grid = hero
        ? [...hero.querySelectorAll("*")].map((el) => getComputedStyle(el).gridTemplateColumns).find((g) => g && g !== "none" && g.split(" ").length === 2)
        : null;
      const underlined = (el) => getComputedStyle(el).textDecorationLine.includes("underline");
      const underline = [...document.querySelectorAll("h1, h2")].some((h) => h.querySelector("svg path") || underlined(h) || [...h.querySelectorAll("*")].some(underlined));
      return {
        bg: getComputedStyle(document.body).backgroundColor,
        accent: kicker ? getComputedStyle(kicker).color : link ? getComputedStyle(link).color : "rgb(0,0,0)",
        font: h1 ? getComputedStyle(h1).fontFamily : "",
        logo: logo ? logo.getAttribute("src") || logo.outerHTML.slice(0, 80) : "",
        logoText: logo?.closest("a")?.innerText?.trim() || "",
        grid,
        shadow: primary ? getComputedStyle(primary).boxShadow : "none",
        underline,
      };
    });
    const matches = [];
    if (near(hue(d.bg), 42, 15) && near(hue(d.accent), 14, 25)) matches.push("bg+accent"); // ref bg ≈42°, accent ≈14°
    if (/bricolage/i.test(d.font)) matches.push("display font");
    if (!/nav-logo|mark/i.test(d.logo) && /^[A-Z][a-z]+ ?[A-Z]?\.?$/.test(d.logoText)) matches.push("logo (letter + dot wordmark)");
    if (d.grid) {
      const [a, c] = d.grid.split(" ").map(parseFloat);
      if (a && c && Math.abs(a / c - 1.174) < 0.08) matches.push("hero layout (1.08fr .92fr)");
    }
    if (d.shadow && d.shadow !== "none" && /\d+px \d+px 0px/.test(d.shadow)) matches.push("button hard shadow");
    if (d.underline) matches.push("heading underline");
    const detail = `${matches.length} match${matches.length === 1 ? "" : "es"}${matches.length ? ": " + matches.join(", ") : ""} · H1 ${d.font.split(",")[0]} · hero grid ${d.grid ?? "n/a"}`;
    return result("S10", "Distinct from reference", matches.length < 2, detail);
  } finally {
    await b.close();
  }
}
