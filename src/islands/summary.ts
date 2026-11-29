// SummaryModal: native <dialog> built from the static Abstract card
// (#summary, rendered from content/summary.json). Without JS the nav and hero
// links still go to #summary.
import { $, $$, closeButton, h, openDialog, wireBackdropClose } from "./dom";

let dlg: HTMLDialogElement | null = null;

function build(): HTMLDialogElement | null {
  const card = $("[data-summary-card]");
  if (!card) return null;
  const heading = $("#summary-h", card);
  const closeLabel = heading?.dataset.closeLabel ?? "Close";
  const resume = $<HTMLAnchorElement>("a[download]", card);
  const bullets = h("ul", {}, ...$$("li", card).map((li) => h("li", {}, li.textContent ?? "")));
  const work = h("a", { class: "i-btn", href: "#work" }, "View work");
  work.addEventListener("click", () => d.close());
  const d = h(
    "dialog",
    { class: "dlg summary-dlg", "aria-labelledby": "sum-dlg-h" },
    h("div", { class: "dlg-top" }, h("p", { class: "dlg-kicker" }, "30-second summary"), closeButton(closeLabel)),
    h("h2", { id: "sum-dlg-h" }, heading?.textContent ?? "Summary"),
    bullets,
    h(
      "div",
      { class: "summary-actions" },
      resume
        ? h("a", { class: "i-btn i-btn--primary", href: resume.getAttribute("href") ?? "", download: resume.getAttribute("download") ?? "" }, resume.textContent ?? "Resume")
        : null,
      work,
    ),
  );
  document.body.append(d);
  wireBackdropClose(d);
  return d;
}

export function openSummary(trigger?: Element | null) {
  dlg ??= build();
  if (dlg) openDialog(dlg, trigger);
}

export function initSummary() {
  for (const t of $$("[data-summary-open]")) {
    t.addEventListener("click", (e) => {
      e.preventDefault();
      openSummary(t);
    });
  }
}
