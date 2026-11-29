// Unified hover & touch behaviour for all <figure> frames (.fig) and
// interactive SVG figure nodes ([data-fig-node] + [data-fig-readout]).
import { $, $$ } from "./dom";

export function initFigureHover() {
  const figs = $$<HTMLElement>("figure");
  if (!figs.length) return;

  const clearHover = (except?: HTMLElement) => {
    for (const f of figs) if (f !== except) f.removeAttribute("data-hovered");
  };

  for (const fig of figs) {
    fig.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse") return;
      clearHover(fig);
      fig.setAttribute("data-hovered", "");
    });

    const readout = $<HTMLElement>("[data-fig-readout]", fig);
    const nodes = $$<SVGGElement>("[data-fig-node]", fig);
    if (!readout || !nodes.length) continue;

    const hint = readout.dataset.hint ?? "";
    readout.hidden = false;
    readout.textContent = hint;

    const activate = (node: SVGGElement) => {
      for (const n of nodes) n.removeAttribute("data-active");
      node.setAttribute("data-active", "");
      readout.textContent = node.dataset.info ?? hint;
    };
    const reset = () => {
      for (const n of nodes) n.removeAttribute("data-active");
      readout.textContent = hint;
    };

    for (const node of nodes) {
      node.addEventListener("pointerenter", () => activate(node));
      node.addEventListener("pointerdown", () => activate(node));
      node.addEventListener("pointerleave", reset);
    }
  }

  document.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") return;
    const target = e.target instanceof Element ? e.target.closest("figure") : null;
    if (!target) clearHover();
  });
}
