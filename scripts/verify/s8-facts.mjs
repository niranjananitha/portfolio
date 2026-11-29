// S8 0 claims that can't be traced to FACTS.md: automated number trace + banned-claim scan + latest A6 audit.
// Mark structural numbers (sheet labels, reference numerals, claim numbers) with data-structural in the markup.
import fs from "node:fs";
import path from "node:path";
import { BASE, PERSONAL, ROOT, browser, latestDoc, result } from "./lib.mjs";

const STRUCTURAL = [
  /sheet\s+\d+\s+of\s+\d+/gi, /§\s*\d+/g, /fig\.?\s*\d+/gi, /claims?\s+\d+(\s*(–|-|to|and)\s*\d+)?/gi,
  /days?\s+\d+\s*(–|-|to)\s*\d+/gi, /phase\s+\d+/gi, /\(\d{2}\)/g, /ctrl|⌘/gi,
];
const BANNED = [
  [/design patent|patent (granted|holder)|patent i hold|granted patent/i, "registered design called a patent"],
  [/97\.45/, "97.45% confidence"],
  [/medscholar/i, "MedScholar"],
  [/plant disease/i, "plant disease project"],
  [/résumé/i, "Résumé spelling"],
];

export async function run() {
  const facts = fs.readFileSync(path.join(ROOT, "docs/FACTS.md"), "utf8");
  const factNums = new Set((facts.match(/\d[\d,.]*/g) || []).map((n) => n.replace(/[,.]$/, "").replace(/,/g, "")));
  const b = await browser();
  const problems = [];
  try {
    for (const url of ["/", PERSONAL]) {
      const page = await b.newPage({ javaScriptEnabled: url === PERSONAL });
      await page.goto(BASE + url, { waitUntil: "networkidle" });
      let text = await page.evaluate(() => {
        document.querySelectorAll("[data-structural], script, style, noscript").forEach((e) => e.remove());
        return document.body.innerText;
      });
      for (const [re, why] of BANNED) if (re.test(text)) problems.push(why);
      for (const re of STRUCTURAL) text = text.replace(re, " ");
      const nums = (text.match(/\d[\d,.]*/g) || []).map((n) => n.replace(/[,.]$/, "").replace(/,/g, ""));
      const untraced = [...new Set(nums.filter((n) => !factNums.has(n)))];
      if (untraced.length) problems.push(`numbers not in FACTS${url === "/" ? "" : " (?for)"}: ${untraced.slice(0, 10).join(", ")}`);
      await page.close();
    }
  } finally {
    await b.close();
  }
  const audit = latestDoc("FACT_AUDIT");
  const m = [...(audit?.text.matchAll(/UNTRACED:\s*(\d+)/gi) || [])].pop(); // last line = final count
  if (!audit) problems.push("no docs/FACT_AUDIT-n.md yet");
  else if (!m) problems.push(`${audit.name} has no "UNTRACED: n" line`);
  else if (Number(m[1]) > 0) problems.push(`${audit.name}: ${m[1]} untraced claims`);
  return result("S8", "Claims traced to FACTS", problems.length === 0, problems.length ? problems.join(" · ") : `numbers traced; ${audit.name} UNTRACED: 0`);
}
