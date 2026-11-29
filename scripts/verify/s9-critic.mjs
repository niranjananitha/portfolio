// S9 Critic's anti-AI score ≥90 (latest docs/CRITIQUE-n.md, line "SCORE: NN/100") + automated copy lint from §9.
import { BASE, browser, latestDoc, readContent, result } from "./lib.mjs";

const BANNED = ["passionate", "leverage", "seamless", "cutting-edge", "robust", "innovative", "delve", "journey", "unlock", "elevate", "harness", "highly motivated", "results-driven", "fast-paced world"];
const SMALL = new Set(["a", "an", "and", "as", "at", "but", "by", "for", "in", "of", "on", "or", "the", "to", "vs", "with"]);

export async function run() {
  const b = await browser();
  const lint = [];
  try {
    const page = await b.newPage({ javaScriptEnabled: false });
    await page.goto(BASE + "/", { waitUntil: "load" });
    const { text, headings, paras } = await page.evaluate(() => ({
      text: document.body.innerText,
      headings: [...document.querySelectorAll("h1,h2,h3,h4")].map((h) => h.innerText.trim()),
      paras: [...document.querySelectorAll("main p, main li, main dd")].map((p) => p.innerText.trim()).filter(Boolean),
    }));
    for (const w of BANNED) if (new RegExp(`\\b${w}\\b`, "i").test(text)) lint.push(`banned word "${w}"`);
    // Proper nouns from content (project and org names) are exempt from the Title Case check.
    const names = new Set(JSON.stringify(readContent()).match(/"(?:name|title|org)":"([^"]+)"/g)?.map((m) => m.split('":"')[1].slice(0, -1).toLowerCase()) || []);
    for (const h of headings) {
      if (names.has(h.toLowerCase())) continue;
      const words = h.replace(/[^\p{L}\s'-]/gu, " ").split(/\s+/).filter(Boolean);
      const caps = words.slice(1).filter((w) => !SMALL.has(w.toLowerCase()) && /^\p{Lu}\p{Ll}/u.test(w));
      if (words.length >= 3 && caps.length >= 2 && caps.length >= Math.ceil((words.length - 1) * 0.6)) lint.push(`Title Case heading "${h.slice(0, 40)}"`);
    }
    for (const p of paras) {
      if ((p.match(/—/g) || []).length > 1) lint.push(`>1 em dash: "${p.slice(0, 40)}"`);
      for (const s of p.split(/(?<=[.!?])\s+/)) if (s.split(/\s+/).length > 22) lint.push(`sentence >22 words: "${s.slice(0, 40)}…"`);
      if (p.split(/(?<=[.!?])\s+(?=[A-Z])/).length > 3) lint.push(`paragraph >3 sentences: "${p.slice(0, 40)}"`);
    }
    await page.close();
  } finally {
    await b.close();
  }
  const c = latestDoc("CRITIQUE");
  const m = c?.text.match(/SCORE:\s*(\d+)\s*\/\s*100/i);
  const score = m ? Number(m[1]) : null;
  const ok = score !== null && score >= 90 && lint.length === 0;
  const critic = c ? `${c.name}: ${score ?? "no SCORE line"}` : "no CRITIQUE yet";
  return result("S9", "Anti-AI score ≥90", ok, `${critic} · copy lint: ${lint.length ? `${lint.length}: ${lint.slice(0, 3).join("; ")}` : "clean"}`);
}
