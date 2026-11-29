// ShapWaterfall: progressive enhancement over the static FIG. 1 SVG.
// - Bars draw in (scaleX, --dur-slow, staggered) on first intersection, only if
//   the figure starts below the fold and motion is allowed.
// - Hover/focus highlights a row and shows its evidence text in the readout.
// - Click keeps the native anchor jump and briefly highlights the target.
import { $, $$, reducedMotion } from "./dom";

export function initWaterfall() {
  const draw = $("[data-fig1]");
  if (!draw) return;

  if (!reducedMotion() && draw.getBoundingClientRect().top > innerHeight && "IntersectionObserver" in window) {
    draw.classList.add("will-draw");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          draw.classList.remove("will-draw");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(draw);
  }

  const readout = $<HTMLElement>("[data-fig1-readout]");
  const hint = readout?.dataset.hint ?? "";
  if (readout) {
    readout.hidden = false;
    readout.textContent = hint;
  }
  let flashTimer = 0;
  for (const row of $$<SVGAElement>("[data-fig1-row]", draw)) {
    const on = () => {
      for (const r of $$("[data-fig1-row].is-active", draw)) r.classList.remove("is-active");
      row.classList.add("is-active");
      if (readout) readout.textContent = row.dataset.evidence ?? "";
    };
    const off = () => {
      row.classList.remove("is-active");
      if (readout) readout.textContent = hint;
    };
    row.addEventListener("pointerenter", on);
    row.addEventListener("pointerdown", on);
    row.addEventListener("focus", on);
    row.addEventListener("pointerleave", off);
    row.addEventListener("blur", off);
    row.addEventListener("click", () => {
      const id = (row.getAttribute("href") ?? "").slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;
      for (const el of $$(".is-flash")) el.classList.remove("is-flash");
      target.classList.add("is-flash");
      clearTimeout(flashTimer);
      flashTimer = window.setTimeout(() => target.classList.remove("is-flash"), 1600);
    });
  }
}
