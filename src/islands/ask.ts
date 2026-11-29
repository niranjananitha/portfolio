// AskTheFiling: BM25 over content/notes. The index is precomputed at build
// time (scripts/postexport.mjs) and fetched lazily on first focus or palette
// open, so it is not part of the initial JS. Answers render instantly.
import { THRESHOLD, rank, type Index, type IndexDoc } from "./bm25";
import { $, $$, fill, h, mailto } from "./dom";
import { openSummary } from "./summary";

declare const __ASK_INDEX_URL__: string | undefined;

let indexPromise: Promise<Index> | null = null;
export function loadIndex(): Promise<Index> {
  if (!indexPromise) {
    const url = typeof __ASK_INDEX_URL__ === "string" ? __ASK_INDEX_URL__ : "";
    if (!url) return Promise.reject(new Error("ask index unavailable in dev"));
    indexPromise = fetch(url).then((r) => {
      if (!r.ok) throw new Error(`ask index ${r.status}`);
      return r.json() as Promise<Index>;
    });
    indexPromise.catch(() => (indexPromise = null));
  }
  return indexPromise;
}

export type Answer = {
  doc: IndexDoc | null;
  score: number;
  related: IndexDoc | null;
  count: number;
  ms: number;
};

export async function answer(q: string): Promise<Answer> {
  const index = await loadIndex();
  const t0 = performance.now();
  const hits = rank(index, q);
  const ms = performance.now() - t0;
  const top = hits[0];
  const ok = !!top && top.score >= THRESHOLD;
  const second = hits[1];
  return {
    doc: ok ? index.docs[top.i] : null,
    score: top?.score ?? 0,
    related: ok && second && second.score >= 0.9 * THRESHOLD ? index.docs[second.i] : null,
    count: index.n,
    ms,
  };
}

export const looksLikeQuestion = (q: string) => /\?\s*$/.test(q) || q.trim().split(/\s+/).length >= 2;

export function initAsk() {
  const root = $("[data-ask]");
  if (!root) return;
  const form = $<HTMLFormElement>("form", root)!;
  const input = $<HTMLInputElement>("#ask-q", root)!;
  const out = $("[data-ask-result]", root)!;
  const d = root.dataset;
  const email = d.email ?? "";

  input.addEventListener("focus", () => void loadIndex().catch(() => {}), { once: true });

  const emailFallback = (q: string) =>
    h(
      "a",
      { class: "i-btn", href: mailto(email, d.emailSubject ?? "", fill(d.emailBody ?? "", { question: q })) },
      d.emailButton ?? "Email",
    );

  async function run(q: string) {
    q = q.trim();
    if (!q) return;
    let a: Answer;
    try {
      a = await answer(q);
    } catch {
      // Index failed to load: fall back to the email route.
      out.replaceChildren(h("div", { class: "ask-card" }, h("div", { class: "ask-body" }, h("p", {}, d.noMatch ?? ""), emailFallback(q))));
      return;
    }
    const meta = h(
      "p",
      { class: "ask-meta" },
      fill(d.metaTemplate ?? "", { count: String(a.count), ms: a.ms.toFixed(1), title: a.doc?.t ?? "none" }),
    );
    if (!a.doc) {
      out.replaceChildren(
        h(
          "div",
          { class: "ask-card" },
          h("div", { class: "ask-strip" }, "No answer"),
          h("div", { class: "ask-body" }, h("p", {}, d.noMatch ?? ""), emailFallback(q), meta),
        ),
      );
      return;
    }
    const doc = a.doc;
    const evidence = h(
      "p",
      { class: "ask-evidence" },
      h("span", {}, d.evidenceLabel ?? "Evidence"),
      ...doc.s.map((s) => h("a", { href: s.href }, s.label)),
    );
    const body = h("div", { class: "ask-body" }, h("p", {}, doc.a), evidence, meta);
    if (a.related) {
      const rel = a.related;
      const btn = h("button", { class: "i-btn i-btn--quiet", type: "button" }, `${d.relatedLabel ?? "Related:"} ${rel.t}`);
      btn.addEventListener("click", () => {
        input.value = rel.t;
        void run(rel.t);
      });
      body.append(btn);
    }
    out.replaceChildren(h("div", { class: "ask-card" }, h("div", { class: "ask-strip" }, `Answer · note: ${doc.t}`), body));
  }

  // The static #summary card is hidden under JS; evidence links to it open the dialog.
  out.addEventListener("click", (e) => {
    const a = (e.target as Element).closest('a[href="#summary"]');
    if (!a) return;
    e.preventDefault();
    openSummary(a);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    void run(input.value);
  });
  for (const chip of $$<HTMLAnchorElement>("[data-ask-chip]", root)) {
    chip.addEventListener("click", (e) => {
      e.preventDefault();
      const q = chip.dataset.askChip ?? chip.textContent ?? "";
      input.value = q;
      void run(q);
    });
  }
}
