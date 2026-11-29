// Headless smoke test of the JS islands against ./out. Run: node scripts/verify/smoke-islands.mjs
import { serve, browser, BASE } from "./lib.mjs";

const server = await serve();
const b = await browser();
const out = [];
const check = (name, ok, detail = "") => out.push(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? "  · " + detail : ""}`);
try {
  const page = await b.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  const ghStatus = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => { if (r.url().includes("api.github.com")) ghStatus.push(r.status()); else if (r.status() >= 400 && !r.url().includes("/_vercel/")) errors.push(`${r.status()} ${r.url()}`); }); // /_vercel/* only exists on Vercel
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1200); // a person takes a moment before pressing Ctrl+K
  check("html.js class set", await page.evaluate(() => document.documentElement.classList.contains("js")));

  // Command palette
  await page.keyboard.press("Control+k");
  await page.waitForTimeout(500);
  const pal = await page.evaluate(() => {
    const d = [...document.querySelectorAll("dialog")].find((x) => x.open);
    return d ? { id: d.id || d.className, opacity: getComputedStyle(d).opacity } : null;
  });
  check("Ctrl+K opens palette", !!pal, pal ? `opacity ${pal.opacity}` : "no open dialog");
  check("palette fully opaque after 500ms", pal && Number(pal.opacity) === 1, pal ? `opacity ${pal.opacity}` : "");
  if (pal) {
    await page.keyboard.type("what is AI Powered Claim Assist?");
    await page.waitForTimeout(600);
    const rows = await page.evaluate(() => [...document.querySelectorAll("dialog[open] [role=option]")].map((o) => o.textContent.trim().slice(0, 70)));
    check("palette answers 'what is AI Powered Claim Assist?'", rows.length > 0 && /answer|claim assist/i.test(rows[0]), rows[0] || "no rows");
    await page.keyboard.press("Escape");
    await page.waitForTimeout(300);
    check("Escape closes palette", await page.evaluate(() => ![...document.querySelectorAll("dialog")].some((x) => x.open)));
  }

  // Summary dialog
  const summaryLink = page.locator('a[href="#summary"]').first();
  await summaryLink.click();
  await page.waitForTimeout(500);
  const sum = await page.evaluate(() => { const d = [...document.querySelectorAll("dialog")].find((x) => x.open); return d ? { bullets: d.querySelectorAll("li").length, opacity: getComputedStyle(d).opacity } : null; });
  check("summary dialog opens", !!sum, sum ? `${sum.bullets} bullets, opacity ${sum.opacity}` : "");
  check("summary ≤5 bullets", sum && sum.bullets > 0 && sum.bullets <= 5);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(300);

  // Ask the filing
  const input = page.locator("#ask input[type=search], #ask input[type=text], #ask input").first();
  if (await input.count()) {
    await input.fill("what tests does AI Powered Claim Assist have");
    await input.press("Enter");
    await page.waitForTimeout(1000);
    const ans = await page.evaluate(() => document.querySelector("#ask [aria-live], #ask output, #ask [role=status]")?.textContent.trim().slice(0, 120) || "");
    check("Ask answers a real question", /75|pytest|test/i.test(ans), ans.slice(0, 80));
    await input.fill("zxqv blorp frobnicate");
    await input.press("Enter");
    await page.waitForTimeout(800);
    const fb = await page.evaluate(() => !!document.querySelector('#ask a[href^="mailto:"]'));
    check("Ask falls back to mailto for nonsense", fb);
  } else check("Ask input exists", false);

  // Waterfall click scrolls to evidence
  await page.evaluate(() => window.scrollTo(0, 0));
  const bar = page.locator("#fig1 a[href^='#']:visible").first();
  const href = await bar.getAttribute("href");
  await bar.click();
  await page.waitForTimeout(900);
  const inView = await page.evaluate((h) => { const r = document.querySelector(h)?.getBoundingClientRect(); return r ? r.top < innerHeight && r.bottom > 0 : false; }, href);
  check("FIG. 1 bar scrolls to its evidence", inView, href);
  check("no JS errors on /", errors.length === 0, errors.slice(0, 2).join(" | "));
  // GitHub's anonymous API allows 60 requests/hour; on failure the panel must stay hidden.
  const ghHidden = await page.evaluate(() => document.getElementById("github-panel")?.hidden);
  const ghOk = ghStatus.length > 0 && ghStatus.every((st) => st < 400);
  check(ghOk ? "GitHub panel shows live data" : "GitHub panel hidden when the API fails", ghOk ? !ghHidden : ghHidden === true, `API status ${ghStatus.join(",") || "none (cached)"}`);

  // Personalisation
  const p2 = await b.newPage({ viewport: { width: 1280, height: 900 } });
  await p2.goto(BASE + "/?for=Acme%20Health&role=ML%20Engineer", { waitUntil: "networkidle" });
  const pers = await p2.evaluate(() => ({
    banner: document.body.innerText.match(/Prepared for[^\n]*/)?.[0] || "",
    s7: !document.getElementById("first-90-days")?.hidden,
    title: document.title,
    xss: document.querySelectorAll("img[src=x]").length,
  }));
  check("?for= shows Prepared for banner", /Acme Health/.test(pers.banner), pers.banner);
  check("?for= reveals §7", pers.s7);
  const p3 = await b.newPage();
  await p3.goto(BASE + '/?for=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E&role=x', { waitUntil: "networkidle" });
  check("?for= is XSS-safe", (await p3.evaluate(() => document.querySelectorAll("img[src=x]").length)) === 0);

  // FIG. 4 dot cloud
  const p4 = await b.newPage({ viewport: { width: 1280, height: 900 } });
  await p4.bringToFront();
  await p4.goto(BASE + "/", { waitUntil: "networkidle" });
  await p4.locator("figure:has([data-chair-cloud])").evaluate((el) => el.scrollIntoView({ block: "center" }));
  await p4.waitForTimeout(1200);
  const cc = await p4.evaluate(() => { const c = document.querySelector("[data-chair-cloud]"); const i = c.parentElement.querySelector("img"); const bt = document.querySelector("[data-chair-toggle]"); return { c: !c.hidden && c.getBoundingClientRect().height > 50 && getComputedStyle(c).opacity === "1", i: i.hidden || getComputedStyle(i).display === "none", b: bt.getBoundingClientRect().height >= 44 }; });
  check("FIG. 4 canvas visible, img hidden", cc.c && cc.i, JSON.stringify(cc));
  check("FIG. 4 toggle >= 44px", cc.b);
  await p4.locator("[data-chair-toggle]").click();
  check("FIG. 4 toggle flips aria-pressed", (await p4.locator("[data-chair-toggle]").getAttribute("aria-pressed")) === "true");
  const p5 = await b.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
  await p5.bringToFront();
  await p5.goto(BASE + "/", { waitUntil: "networkidle" });
  await p5.locator("figure:has([data-chair-cloud])").evaluate((el) => el.scrollIntoView({ block: "center" }));
  await p5.waitForTimeout(800);
  const rmc = await p5.evaluate(() => ({ b: document.querySelector("[data-chair-toggle]").hidden, c: !document.querySelector("[data-chair-cloud]").hidden }));
  check("FIG. 4 reduced motion: button hidden, canvas visible", rmc.b && rmc.c, JSON.stringify(rmc));
} catch (e) {
  out.push("FAIL  smoke aborted · " + String(e.message).split(" ")[0]);
} finally {
  await b.close();
  server.close();
}
console.log(out.join(String.fromCharCode(10)));
