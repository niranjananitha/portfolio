// FIG. 2 progressive enhancement: hover/touch stage nodes (1–9) or score boxes
// to highlight them and show their step description in the readout below.
import { $, $$ } from "./dom";

export function initFig2() {
  const readout = $<HTMLElement>("[data-fig2-readout]");
  if (!readout) return;
  const fig = readout.closest("figure");
  if (!fig) return;

  const hint = readout.dataset.hint ?? "";
  readout.hidden = false;
  readout.textContent = hint;

  const nodes = $$<SVGGElement>("[data-fig2-node]", fig);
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
    node.addEventListener("pointerleave", () => reset());
  }
}
