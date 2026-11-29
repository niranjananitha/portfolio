// Scroll fade-up (opacity + --reveal-y, --dur-base). Only blocks that start
// below the fold get the hidden state, so nothing visible ever blinks. A block
// is revealed as soon as its top passes the fold line, including blocks a jump
// (anchor link, palette) scrolls straight past. Off under prefers-reduced-motion.
import { $$, reducedMotion } from "./dom";

export function initReveal() {
  if (reducedMotion()) return;
  let pending = $$("main > section:not([data-hero]):not([hidden]) > .wrap > *").filter((el) => {
    if (el.tagName === "TEMPLATE") return false;
    const r = el.getBoundingClientRect();
    return r.height > 0 && r.top > innerHeight;
  });
  if (!pending.length) return;
  for (const el of pending) el.classList.add("rv");

  let queued = false;
  const check = () => {
    queued = false;
    const line = innerHeight * 0.92;
    pending = pending.filter((el) => {
      if (el.getBoundingClientRect().top >= line) return true;
      el.classList.add("rv-in");
      const done = () => el.classList.remove("rv", "rv-in");
      el.addEventListener("transitionend", done, { once: true });
      setTimeout(done, 600);
      return false;
    });
    if (!pending.length) {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    }
  };
  const onScroll = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(check);
    }
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll, { passive: true });
}
