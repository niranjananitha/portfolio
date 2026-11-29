// S4 All content readable with JS disabled.
import { BASE, browser, readContent, result } from "./lib.mjs";

const SKIP_FILES = new Set(["ninety-days.json", "summary.json", "ask.json"]); // §7 only with ?for=; dialogs/UI strings
const KEYS = new Set(["title", "name", "heading", "label", "role", "org", "claim", "text", "positioning", "status", "lede"]);
const norm = (s) => s.replace(/\s+/g, " ").replace(/[’‘]/g, "'").replace(/[“”]/g, '"').trim().toLowerCase();

function collect(node, file, acc, key = "") {
  if (typeof node === "string") { if (KEYS.has(key) && node.length >= 4 && !node.startsWith("/") && !node.startsWith("http")) acc.push([file, node]); }
  else if (Array.isArray(node)) node.forEach((n) => collect(n, file, acc, key));
  else if (node && typeof node === "object") for (const [k, v] of Object.entries(node)) if (!["missing", "cut", "excluded", "keywords", "sources", "alt", "id", "href", "anchor", "usedIn", "evidence"].includes(k)) collect(v, file, acc, k);
}

export async function run() {
  const b = await browser();
  try {
    const ctx = await b.newContext({ javaScriptEnabled: false, viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(BASE + "/", { waitUntil: "load" });
    const text = norm(await page.evaluate(() => document.body.innerText));
    const problems = [];
    const sections = ["work", "experience", "claims", "history", "contact"];
    for (const id of sections) {
      const len = await page.evaluate((id) => document.getElementById(id)?.innerText.trim().length ?? -1, id);
      if (len < 80) problems.push(`#${id} ${len < 0 ? "missing" : "empty"}`);
    }
    const hiddenByOpacity = await page.evaluate(() => [...document.querySelectorAll("main *")].filter((el) => {
      const cs = getComputedStyle(el); return el.innerText?.trim() && (cs.opacity === "0" || cs.visibility === "hidden");
    }).length);
    if (hiddenByOpacity) problems.push(`${hiddenByOpacity} text elements invisible without JS`);
    const strings = []; const content = readContent();
    for (const [f, data] of Object.entries(content)) if (!SKIP_FILES.has(f)) collect(data, f, strings);
    const missing = strings.filter(([, s]) => !text.includes(norm(s)));
    if (missing.length) problems.push(`${missing.length}/${strings.length} content strings not visible, e.g. ${missing.slice(0, 3).map(([f, s]) => `${f}:"${s.slice(0, 40)}"`).join("; ")}`);
    if (!Object.keys(content).length) problems.push("no /content/*.json found");
    return result("S4", "Readable with JS disabled", problems.length === 0, problems.length ? problems.join(" · ") : `${strings.length} content strings visible`);
  } finally { await b.close(); }
}
