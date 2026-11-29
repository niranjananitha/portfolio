// Headless functional check of every island against the built ./out
// (DECISIONS #11: headless only). Not a gate; run after `npm run build`:
//   node scripts/check-islands.mjs            (set SP=<dir> to also save screenshots)
import { serve, BASE, browser } from "./verify/lib.mjs";
const SP = process.env.SP;
const shot = async (target, name) => { if (SP) await target.screenshot({ path: `${SP}/${name}.png` }); };
const server = await serve();
const b = await browser();
const results = [];
const ok = (name, pass, detail = "") => results.push(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? "  · " + detail : ""}`);
const errors = [];
try {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(BASE + "/", { waitUntil: "networkidle" });

  ok("html.js set", await page.evaluate(() => document.documentElement.classList.contains("js")));
  ok("kbd hint visible with JS", await page.locator("nav .kbd-hint, header .kbd-hint").first().isVisible());

  // Palette: Ctrl+K, "what is AI Powered Claim Assist?"
  await page.keyboard.press("Control+k");
  await page.waitForSelector("dialog.palette[open]");
  ok("palette opens on Ctrl+K", true);
  await page.keyboard.type("what is AI Powered Claim Assist?");
  await page.waitForSelector(".palette-answer", { timeout: 4000 }).catch(() => {});
  const ans = await page.locator(".palette-answer").first().textContent().catch(() => null);
  ok("palette Answer row for 'what is AI Powered Claim Assist?'", !!ans && /AI Powered Claim Assist/.test(ans), ans?.slice(0, 80));
  const firstIsAnswer = await page.evaluate(() => document.querySelector("#pl-list [role=option]")?.id === "pl-answer");
  ok("Answer row comes first", firstIsAnswer);
  const ad = await page.getAttribute("#pl-input", "aria-activedescendant");
  ok("combobox aria-activedescendant set", ad === "pl-answer", ad);
  await shot(page, "palette");
  await page.keyboard.press("Escape");
  ok("palette closes on Escape", !(await page.locator("dialog.palette[open]").count()));
  // "/" opens, typing "claims" + Enter navigates
  await page.keyboard.press("/");
  await page.waitForSelector("dialog.palette[open]");
  await page.keyboard.type("claims");
  await page.keyboard.press("Enter");
  await page.waitForTimeout(400);
  ok("'/' opens palette, Enter on 'claims' navigates", (await page.evaluate(() => location.hash)) === "#claims");

  // Summary dialog from nav
  await page.evaluate(() => scrollTo(0, 0));
  const navSum = page.locator("header [data-summary-open]").first();
  await navSum.click();
  await page.waitForSelector("dialog.summary-dlg[open]");
  const bullets = await page.locator("dialog.summary-dlg li").count();
  ok("summary dialog opens from nav", bullets > 0 && bullets <= 5, `${bullets} bullets`);
  await shot(page, "summary");
  await page.mouse.click(5, 450); // backdrop
  await page.waitForTimeout(100);
  ok("backdrop click closes summary", !(await page.locator("dialog.summary-dlg[open]").count()));
  ok("focus returns to trigger", await page.evaluate(() => document.activeElement?.hasAttribute("data-summary-open")));
  await page.locator("#top [data-summary-open]").click();
  ok("summary dialog opens from hero link", !!(await page.locator("dialog.summary-dlg[open]").count()));
  const closeBox = await page.locator("dialog.summary-dlg .dlg-close").boundingBox();
  ok("close button 44px", closeBox && closeBox.width >= 44 && closeBox.height >= 44);
  await page.keyboard.press("Escape");

  // Ask
  await page.locator("#ask-q").scrollIntoViewIfNeeded();
  await page.fill("#ask-q", "When can you start?");
  await page.press("#ask-q", "Enter");
  await page.waitForSelector("[data-ask-result] .ask-card", { timeout: 4000 });
  const askTxt = await page.locator("[data-ask-result]").textContent();
  ok("Ask answers 'When can you start?'", /May 2027/.test(askTxt ?? ""), askTxt?.slice(0, 120));
  ok("Ask meta line", /Ranked \d+ notes in [\d.]+ ms/.test(askTxt ?? ""));
  ok("Ask evidence row", (await page.locator("[data-ask-result] .ask-evidence a").count()) > 0);
  await shot(page.locator("[data-ask-result]"), "ask-answer");
  await page.fill("#ask-q", "zxqv blorptastic frobnicate");
  await page.press("#ask-q", "Enter");
  await page.waitForTimeout(300);
  const mailHref = await page.locator("[data-ask-result] a[href^='mailto:']").getAttribute("href").catch(() => null);
  ok("Ask nonsense -> prefilled mailto", !!mailHref && mailHref.includes("blorptastic"), mailHref?.slice(0, 90));
  const chips = await page.locator("[data-ask-chip]").count();
  ok("6 suggestion chips", chips === 6);
  await page.locator("[data-ask-chip]").nth(1).click();
  await page.waitForTimeout(300);
  ok("chip runs a query", /Medical Equipment Predictive Maintenance/.test((await page.locator("[data-ask-result]").textContent()) ?? ""));

  // Waterfall: click a bar scrolls to evidence
  await page.evaluate(() => scrollTo(0, 0));
  await page.locator("#fig1").scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  const row = page.locator("svg:visible [data-fig1-row]").nth(3);
  await row.hover();
  const readout = await page.locator("[data-fig1-readout]").textContent();
  ok("waterfall hover shows evidence", /Cognizant/.test(readout ?? ""), readout?.slice(0, 80));
  const y0 = await page.evaluate(() => scrollY);
  await row.click();
  await page.waitForTimeout(1200);
  const y1 = await page.evaluate(() => scrollY);
  const flash = await page.evaluate(() => document.querySelector(".is-flash")?.id);
  ok("waterfall click scrolls + highlights", y1 > y0 + 200 && flash === "project-medequip", `scrollY ${y0}->${y1}, flash ${flash}`);
  const drawn = await page.evaluate(() => !document.querySelector("[data-fig1].will-draw"));
  ok("waterfall bars drawn after intersection", drawn);
  await ctx.close();

  // Personalised
  const ctx2 = await b.newContext({ viewport: { width: 1280, height: 900 } });
  const p2 = await ctx2.newPage();
  p2.on("pageerror", (e) => errors.push(String(e)));
  await p2.goto(BASE + "/?for=Acme&role=ML%20Engineer", { waitUntil: "networkidle" });
  await p2.locator("#work").scrollIntoViewIfNeeded(); // GitHub panel loads when §2 nears the viewport
  await p2.waitForTimeout(2500);
  await p2.evaluate(() => scrollTo(0, 0));
  const banner = await p2.locator("[data-prepared]").textContent();
  ok("banner text", banner?.trim() === "Prepared for: Acme · Role: ML Engineer", banner?.trim());
  ok("§7 visible", await p2.locator("#first-90-days").isVisible());
  const mlVisible = await p2.locator('#first-90-days [data-variant="ml"]').isVisible();
  const fsHidden = !(await p2.locator('#first-90-days [data-variant="fullstack"]').isVisible());
  ok("§7 ML variant chosen", mlVisible && fsHidden);
  ok("§7 heading personalised", (await p2.locator("#ninety-h").textContent()) === "First 90 days at Acme");
  ok("form prefilled", (await p2.inputValue("#f-company")) === "Acme" && (await p2.inputValue("#f-role")) === "ML Engineer");
  ok("document.title", (await p2.title()).startsWith("Prepared for Acme"));
  await shot(p2, "personal-top");
  await shot(p2.locator("#first-90-days"), "personal-90");
  const gh = await p2.locator("#github-panel").isVisible();
  ok("GitHub panel (visible only if API reachable)", true, gh ? "shown" : "hidden (fetch failed or rate-limited)");
  if (gh) await shot(p2.locator("#github-panel"), "github");
  // XSS-ish input
  await p2.goto(BASE + '/?for=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E%7BEvil%7D&role=Full%20Stack', { waitUntil: "networkidle" });
  const b2 = await p2.locator("[data-prepared]").textContent();
  ok("sanitised banner", !/[<>{}]/.test(b2 ?? "") && !(await p2.locator("[data-prepared] img").count()), b2?.trim());
  ok("fullstack variant for Full Stack", await p2.locator('#first-90-days [data-variant="fullstack"]').isVisible());
  await ctx2.close();

  // Reduced motion: nothing hidden
  const ctx3 = await b.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  const p3 = await ctx3.newPage();
  await p3.goto(BASE + "/", { waitUntil: "networkidle" });
  ok("reduce: no reveal/draw classes", await p3.evaluate(() => !document.querySelector(".rv, .will-draw")));
  await ctx3.close();

  // Mobile: hints hidden on coarse pointer
  const ctx4 = await b.newContext({ viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true });
  const p4 = await ctx4.newPage();
  await p4.goto(BASE + "/", { waitUntil: "networkidle" });
  ok("coarse pointer hides kbd hints", !(await p4.locator(".kbd-hint").first().isVisible()));
  await shot(p4, "m-hero");
  await ctx4.close();
} finally {
  await b.close();
  server.close();
}
console.log(results.join("\n"));
console.log(errors.length ? "page errors:\n  " + errors.join("\n  ") : "no page errors");
