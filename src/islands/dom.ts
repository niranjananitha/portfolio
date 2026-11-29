// Small DOM helpers shared by the islands. Text is always set with
// textContent; no island writes innerHTML from data.

export const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel) as T | null;
export const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  [...root.querySelectorAll<T>(sel)];

type Attrs = Record<string, string | boolean | undefined>;

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: (Node | string | null | undefined | false)[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === false) continue;
    if (k === "class") el.className = String(v);
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const c of children) if (c !== null && c !== undefined && c !== false) el.append(c);
  return el;
}

export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Open a native dialog modally; Escape (native), backdrop click and the close
 *  button close it, and focus returns to whatever opened it. */
export function openDialog(dlg: HTMLDialogElement, trigger?: Element | null) {
  if (dlg.open) return;
  const back = (trigger as HTMLElement | null) ?? (document.activeElement as HTMLElement | null);
  dlg.showModal();
  dlg.addEventListener(
    "close",
    () => {
      if (back && document.contains(back)) back.focus({ preventScroll: true });
    },
    { once: true },
  );
}

export function wireBackdropClose(dlg: HTMLDialogElement) {
  // A click whose target is the <dialog> itself landed on the backdrop
  // (content is always wrapped in a child element).
  dlg.addEventListener("click", (e) => {
    if (e.target !== dlg) return;
    const r = dlg.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) dlg.close();
  });
}

export function closeButton(label: string): HTMLFormElement {
  return h(
    "form",
    { method: "dialog" },
    h("button", { class: "i-btn dlg-close", type: "submit", "aria-label": label }, "×"),
  );
}

let toastEl: HTMLElement | null = null;
let toastTimer = 0;
export function toast(msg: string) {
  if (!toastEl) {
    toastEl = h("div", { class: "toast", role: "status" });
    document.body.append(toastEl);
  }
  toastEl.textContent = msg;
  // next frame so the transition runs
  requestAnimationFrame(() => toastEl!.classList.add("is-on"));
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toastEl!.classList.remove("is-on"), 2500);
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = h("textarea", { "aria-hidden": "true" });
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.append(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
    return ok;
  }
}

export const isMac = () => /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

/** Fill "{key}" placeholders. Missing keys become "". */
export const fill = (tpl: string, vals: Record<string, string>) => tpl.replace(/\{(\w+)\}/g, (_, k) => vals[k] ?? "");

export const mailto = (email: string, subject: string, body?: string) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;
