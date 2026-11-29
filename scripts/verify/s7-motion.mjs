// S7 prefers-reduced-motion disables non-essential motion.
import { BASE, browser, result } from "./lib.mjs";

export async function run() {
  const b = await browser();
  try {
    const page = await b.newPage({ reducedMotion: "reduce", viewport: { width: 1280, height: 900 } });
    await page.goto(BASE + "/", { waitUntil: "networkidle" });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } });
    const moving = await page.evaluate(() => {
      const secs = (v) => Math.max(...v.split(",").map((s) => (s.trim().endsWith("ms") ? parseFloat(s) / 1000 : parseFloat(s)) || 0));
      const bad = [];
      for (const el of document.querySelectorAll("*")) for (const pseudo of [null, "::before", "::after"]) {
        const cs = getComputedStyle(el, pseudo);
        const t = secs(cs.transitionDuration), a = cs.animationName !== "none" ? secs(cs.animationDuration) : 0;
        if (t > 0.01 || a > 0.01) bad.push(`${el.tagName.toLowerCase()}${pseudo || ""}.${(typeof el.className === "string" ? el.className : "").split(" ")[0]} t=${t}s a=${a}s`);
      }
      if (getComputedStyle(document.documentElement).scrollBehavior === "smooth") bad.push("html scroll-behavior: smooth");
      return bad;
    });
    const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length);
    const ok = moving.length === 0 && running === 0;
    return result("S7", "Reduced motion", ok, ok ? "no transitions/animations under reduce" : `${moving.length} moving, ${running} running: ${moving.slice(0, 3).join("; ")}`);
  } finally { await b.close(); }
}
