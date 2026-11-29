// CommandPalette: Ctrl/Cmd+K and "/" open it. Native <dialog>, combobox +
// listbox ARIA (PATTERNS.md pattern 8). Rows come from the page itself:
// sections from the footer contents list, links from Correspondence. For
// questions, a BM25 "Answer" row (same index as Ask) comes first.
import { answer, loadIndex, looksLikeQuestion } from "./ask";
import { $, $$, closeButton, h, mailto, openDialog, wireBackdropClose } from "./dom";
import { copyEmail } from "./contact";
import { openSummary } from "./summary";

type Item = {
  id: string;
  group: string;
  glyph: string; // text glyph only, never emoji
  label: string;
  sub?: string;
  keywords?: string;
  run: () => void;
};

let dlg: HTMLDialogElement | null = null;
let trigger: Element | null = null;

function go(href: string) {
  if (href === "#summary") {
    openSummary(trigger);
  } else if (href.startsWith("#")) {
    location.hash = href;
  } else if (/^https?:/.test(href)) {
    window.open(href, "_blank", "noopener");
  } else {
    location.href = href;
  }
}

function collect(): Item[] {
  const items: Item[] = [];
  let n = 0;
  const id = () => `pl-${n++}`;
  for (const a of $$<HTMLAnchorElement>("#contents a")) {
    const href = a.getAttribute("href") ?? "";
    if (href === "#summary") continue;
    const label = (a.textContent ?? "").replace(/\s+/g, " ").trim();
    items.push({ id: id(), group: "Sections", glyph: "#", label, run: () => go(href) });
  }
  const resume = $<HTMLAnchorElement>("a[download][href$='.pdf']");
  const emailLink = $<HTMLAnchorElement>("[data-email-link]");
  const email = emailLink?.textContent?.trim() ?? "";
  items.push({ id: id(), group: "Actions", glyph: "›", label: "Open the 30-sec summary", keywords: "summary abstract quick", run: () => openSummary(trigger) });
  if (resume) {
    items.push({
      id: id(),
      group: "Actions",
      glyph: "↓",
      label: "Download resume (PDF)",
      keywords: "cv resume pdf",
      run: () => {
        const a = h("a", { href: resume.href, download: resume.getAttribute("download") ?? "" });
        document.body.append(a);
        a.click();
        a.remove();
      },
    });
  }
  if (email) {
    items.push({ id: id(), group: "Actions", glyph: "@", label: "Copy email address", sub: email, keywords: "copy mail contact", run: () => void copyEmail(email) });
    items.push({ id: id(), group: "Actions", glyph: "@", label: "Write an email", sub: email, keywords: "mail contact write compose", run: () => go(`mailto:${email}`) });
  }
  for (const a of $$<HTMLAnchorElement>("#contact a[rel~='me']")) {
    const dt = a.closest("div")?.querySelector("dt")?.textContent?.trim() ?? "";
    items.push({ id: id(), group: "Links", glyph: "↗", label: dt || (a.textContent ?? ""), sub: a.textContent?.trim(), run: () => go(a.href) });
  }
  return items;
}

function score(item: Item, q: string): number {
  const hay = `${item.label} ${item.sub ?? ""} ${item.keywords ?? ""}`.toLowerCase();
  const label = item.label.toLowerCase().replace(/^\d+\s*/, "");
  let s = 0;
  for (const w of q.toLowerCase().split(/\s+/).filter(Boolean)) {
    if (label.startsWith(w)) s += 3;
    else if (new RegExp(`\\b${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(hay)) s += 2;
    else if (hay.includes(w)) s += 1;
    else return 0;
  }
  return s;
}

function build() {
  const items = collect();
  const input = h("input", {
    id: "pl-input",
    type: "text",
    role: "combobox",
    "aria-expanded": "true",
    "aria-controls": "pl-list",
    "aria-autocomplete": "list",
    "aria-label": "Search sections, actions or ask a question",
    placeholder: "Jump to a section, or ask a question…",
    autocomplete: "off",
    spellcheck: "false",
  });
  const list = h("div", { id: "pl-list", role: "listbox", class: "palette-list", "aria-label": "Results" });
  const keys = h("p", { class: "palette-keys" }, "↑ ↓ move · Enter open · Esc close");
  const top = h(
    "div",
    { class: "palette-input" },
    h("label", { for: "pl-input", "aria-hidden": "true" }, "›"),
    input,
    closeButton("Close"),
  );
  dlg = h("dialog", { class: "dlg palette", "aria-label": "Command palette" }, top, list, keys);
  document.body.append(dlg);
  wireBackdropClose(dlg);

  let rows: Item[] = [];
  let active = 0;
  let seq = 0;

  const option = (it: Item, extraClass = "") => {
    const el = h(
      "div",
      { id: it.id, role: "option", class: `palette-option ${extraClass}`, "aria-selected": "false" },
      h("span", { class: "palette-glyph", "aria-hidden": "true" }, it.glyph),
      h("span", { class: "palette-label" }, it.label),
      it.sub ? h("span", { class: "palette-hint" }, it.sub) : null,
    );
    el.addEventListener("click", () => activate(it));
    el.addEventListener("mousemove", () => setActive(rows.indexOf(it)));
    return el;
  };

  function setActive(i: number) {
    if (!rows.length) {
      input.removeAttribute("aria-activedescendant");
      return;
    }
    active = (i + rows.length) % rows.length;
    for (const el of $$("[role=option]", list)) el.setAttribute("aria-selected", String(el.id === rows[active].id));
    input.setAttribute("aria-activedescendant", rows[active].id);
    $(`#${rows[active].id}`, list)?.scrollIntoView({ block: "nearest" });
  }

  function activate(it: Item) {
    dlg!.close();
    it.run();
  }

  function render(answerItem: Item | null, q: string, fallback = true) {
    const groups = new Map<string, Item[]>();
    const matched = q
      ? items
          .map((it) => [it, score(it, q)] as const)
          .filter(([, s]) => s > 0)
          .sort((a, b) => b[1] - a[1])
          .map(([it]) => it)
      : items;
    if (answerItem) groups.set("Answer", [answerItem]);
    for (const it of matched) groups.set(it.group, [...(groups.get(it.group) ?? []), it]);
    if (!groups.size && q && fallback) {
      const email = $("[data-email-link]")?.textContent?.trim() ?? "";
      groups.set("No match", [
        {
          id: "pl-email",
          group: "No match",
          glyph: "@",
          label: "Ask by email",
          sub: "opens a draft with your question",
          run: () => go(mailto(email, "Question from your portfolio", `Hi Niranjan,\n\n${q}\n\n`)),
        },
      ]);
    }
    rows = [...groups.values()].flat();
    list.replaceChildren(
      ...[...groups.entries()].map(([g, its]) => {
        const gid = `pl-g-${g.replace(/\W+/g, "")}`;
        return h(
          "div",
          { role: "group", "aria-labelledby": gid },
          h("div", { id: gid, class: "palette-group", role: "presentation" }, g),
          ...its.map((it) => option(it, it.group === "Answer" ? "palette-answer" : "")),
        );
      }),
    );
    setActive(0);
  }

  async function update() {
    const q = input.value.trim();
    const mine = ++seq;
    const question = !!q && looksLikeQuestion(q);
    render(null, q, !question);
    // A single word like "shap" or "aws" with no section/action match still
    // deserves an answer from the notes, the same as the Ask box gives.
    const noPlainMatch = rows.every((r) => r.group === "No match");
    if (!q || (!question && !noPlainMatch)) return;
    try {
      const a = await answer(q);
      if (mine !== seq) return;
      if (!a.doc) return render(null, q);
      const doc = a.doc;
      const first = doc.s[0]?.href ?? "#ask";
      const item: Item = { id: "pl-answer", group: "Answer", glyph: "?", label: "", run: () => go(first) };
      render(item, q);
      // Rich label: title in bold, then the answer text (textContent only).
      const lab = $(".palette-answer .palette-label", list);
      if (lab) lab.replaceChildren(h("b", {}, doc.t), doc.a);
    } catch {
      if (mine === seq) render(null, q); // index unavailable: plain matching + email fallback
    }
  }

  input.addEventListener("input", () => void update());
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive(active + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive(active - 1);
    } else if (e.key === "Home" && rows.length) {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End" && rows.length) {
      e.preventDefault();
      setActive(rows.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (rows[active]) activate(rows[active]);
    }
  });
  (dlg as HTMLDialogElement & { _reset?: () => void })._reset = () => {
    input.value = "";
    render(null, "");
  };
}

export function openPalette(from?: Element | null) {
  if (!dlg) build();
  trigger = from ?? document.activeElement;
  (dlg as HTMLDialogElement & { _reset?: () => void })._reset?.();
  void loadIndex().catch(() => {});
  openDialog(dlg!, trigger);
  $<HTMLInputElement>("#pl-input", dlg!)?.focus();
}

export function initPalette() {
  for (const t of $$("[data-palette-open]")) {
    t.addEventListener("click", (e) => {
      e.preventDefault();
      openPalette(t);
    });
  }
  document.addEventListener("keydown", (e) => {
    const k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === "k") {
      e.preventDefault();
      if (dlg?.open) dlg.close();
      else openPalette(document.activeElement);
      return;
    }
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const t = e.target as HTMLElement | null;
      if (t && (t.closest("input, textarea, select, [contenteditable='true']") || document.querySelector("dialog[open]"))) return;
      e.preventDefault();
      openPalette(document.activeElement);
    }
  });
}
