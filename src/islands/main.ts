// Island bundle entry. Bundled by scripts/postexport.mjs (esbuild, ESM,
// es2020, minified) into out/_islands/islands.[hash].js. Every island is
// progressive enhancement over the static HTML: the page is complete without
// this file.
import { $$, isMac } from "./dom";
import { initAsk } from "./ask";
import { initChairCloud } from "./chair-cloud";
import { initContact } from "./contact";
import { initFigureHover } from "./figure-hover";
import { initGitHub } from "./github";
import { initPalette } from "./palette";
import { initPersonal } from "./personal";
import { initReveal } from "./reveal";
import { initSummary } from "./summary";
import { initWaterfall } from "./waterfall";

const root = document.documentElement;
root.classList.add("js");

if (isMac()) for (const k of $$("[data-kbd]")) k.textContent = "⌘K";

for (const init of [initPersonal, initSummary, initPalette, initAsk, initContact, initWaterfall, initChairCloud, initFigureHover, initGitHub, initReveal]) {
  try {
    init();
  } catch (e) {
    console.warn("island failed", init.name, e);
  }
}
