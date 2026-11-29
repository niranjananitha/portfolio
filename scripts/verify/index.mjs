// `npm run verify`: runs every gate against ./out and prints one PASS/FAIL table.
// `npm run verify:only -- s4 s6` runs a subset without rebuilding.
import { serve, result } from "./lib.mjs";

const gates = ["s1-s5-lighthouse.mjs", "s2-s3-axe.mjs", "s4-nojs.mjs", "s5-jsbudget.mjs", "s6-mobile.mjs", "s7-motion.mjs", "s8-facts.mjs", "s9-critic.mjs", "s10-distinct.mjs"];
const only = process.argv.slice(2);
const server = await serve();
const rows = [];
let lcp = null, js = null;
for (const file of gates) {
  if (only.length && !only.some((o) => file.startsWith(o + "-") || file.includes(o))) continue;
  try {
    const out = [].concat(await (await import(`./${file}`)).run());
    for (const r of out) {
      if (r.lcp !== undefined) lcp = r.lcp;
      else if (r.jsKB !== undefined) js = r;
      else rows.push(r);
    }
  } catch (e) {
    rows.push(result(file.split("-")[0].toUpperCase(), file, false, "ERROR " + String(e.message || e).split("\n")[0]));
  }
}
if (js || lcp !== null) {
  const ok = js && js.jsKB <= 120 && (lcp === null ? only.length > 0 : lcp < 2000);
  const jsTxt = js ? `${js.jsKB.toFixed(1)} KB gz in ${js.files} files` : "JS n/a";
  const lcpTxt = lcp !== null ? `${(lcp / 1000).toFixed(2)}s (Lighthouse mobile throttling, stricter than Fast 4G)` : "n/a (run s1)";
  rows.push(result("S5", "JS ≤120KB gz, LCP <2s", !!ok, `${jsTxt} · LCP ${lcpTxt}`));
}
server.close();
rows.sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)));
const w = Math.max(...rows.map((r) => r.name.length), 5);
const line = "-".repeat(110);
console.log(`\nGate  Result  ${"Check".padEnd(w)}  Detail\n${line}`);
for (const r of rows) console.log(`${r.id.padEnd(5)} ${r.pass ? "PASS" : "FAIL"}    ${r.name.padEnd(w)}  ${r.detail}`);
const failed = rows.filter((r) => !r.pass).length;
console.log(`${line}\n${rows.length - failed}/${rows.length} gates pass\n`);
process.exit(failed ? 1 : 0);
