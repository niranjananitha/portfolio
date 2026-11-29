// BM25 over the hand-written notes (PATTERNS.md pattern 9).
// Shared by scripts/postexport.mjs (builds the index at build time) and the
// AskTheFiling / CommandPalette islands (score a query in the browser).

export const K1 = 1.3;
export const B = 0.55;
export const THRESHOLD = 2.2;
export const WEIGHTS = { title: 2, keywords: 3, answer: 1 } as const;
const WEAK = 0.35; // down-weight for words that say little about the topic

const STOP = new Set(
  ("a an and are as at be been but by can could did do does for from had has have he her his how i if in into is it its " +
    "me my of on or our she so than that the their them then there these they this to was we were what when where which " +
    "who whom why will with would you your yours about tell please much many any some just also").split(" "),
);
const WEAK_WORDS = new Set("work worked working project projects make made use used thing things get got".split(" "));

// A few aliases so common phrasings reach the right note.
const ALIAS: Record<string, string> = {
  gpa: "cgpa",
  grade: "cgpa",
  grades: "cgpa",
  marks: "cgpa",
  hire: "shortlist",
  hiring: "shortlist",
  cv: "resume",
  "résumé": "resume",
  explainability: "explainable",
  xai: "explainable",
  intern: "internship",
  js: "javascript",
  joining: "start",
  relocate: "location",
  aroganam: "internship",
  aegis: "claim", // legacy alias -> AI Powered Claim Assist
  claimassist: "claim",
  medequip: "maintenance", // legacy alias -> AI Powered Medical Equipment Predictive Maintenance
};

/** Light suffix stemmer: enough to fold plurals and -ing/-ed forms. */
export function stem(w: string): string {
  if (w.length <= 3) return w;
  if (w.endsWith("ies") && w.length > 4) return w.slice(0, -3) + "y";
  if (w.endsWith("ing") && w.length > 5) return w.slice(0, -3);
  if (w.endsWith("ed") && w.length > 4) return w.slice(0, -2);
  if (w.endsWith("es") && /(s|x|z|ch|sh)es$/.test(w)) return w.slice(0, -2);
  if (w.endsWith("s") && !/(ss|us|is)$/.test(w)) return w.slice(0, -1);
  return w;
}

/** Lowercase, keep a-z/0-9, drop stop words, alias, stem. Returns [term, weight]. */
export function terms(text: string): [string, number][] {
  const out: [string, number][] = [];
  const norm = text
    .toLowerCase()
    .replace(/next\.js/g, "nextjs")
    .replace(/[’']s\b/g, "")
    .replace(/[^a-z0-9+#]+/g, " ");
  for (const raw of norm.split(" ")) {
    if (!raw || STOP.has(raw)) continue;
    const w = ALIAS[raw] ?? raw;
    out.push([stem(w), WEAK_WORDS.has(raw) ? WEAK : 1]);
  }
  return out;
}

export type IndexDoc = { t: string; a: string; s: { href: string; label: string }[] };
export type Index = {
  n: number;
  avgdl: number;
  docs: IndexDoc[];
  len: number[];
  tf: Record<string, number>[];
  idf: Record<string, number>;
};

/** Build time: notes -> index JSON. */
export function buildIndex(
  notes: { title: string; keywords: string[]; body: string; sources: { href: string; label: string }[] }[],
): Index {
  const tf: Record<string, number>[] = [];
  const len: number[] = [];
  const df: Record<string, number> = {};
  for (const n of notes) {
    const m: Record<string, number> = {};
    const add = (text: string, w: number) => {
      for (const [t] of terms(text)) m[t] = (m[t] ?? 0) + w;
    };
    add(n.title, WEIGHTS.title);
    for (const k of n.keywords) add(k, WEIGHTS.keywords);
    add(n.body, WEIGHTS.answer);
    tf.push(m);
    len.push(Object.values(m).reduce((a, b) => a + b, 0));
    for (const t of Object.keys(m)) df[t] = (df[t] ?? 0) + 1;
  }
  const N = notes.length;
  const idf: Record<string, number> = {};
  for (const [t, d] of Object.entries(df)) idf[t] = +Math.log(1 + (N - d + 0.5) / (d + 0.5)).toFixed(4);
  return {
    n: N,
    avgdl: +(len.reduce((a, b) => a + b, 0) / N).toFixed(3),
    docs: notes.map((n) => ({ t: n.title, a: n.body, s: n.sources })),
    len,
    tf,
    idf,
  };
}

export type Hit = { i: number; score: number };

/** Browser: rank every note for a query. Highest first. */
export function rank(index: Index, query: string): Hit[] {
  const q = new Map<string, number>();
  for (const [t, w] of terms(query)) q.set(t, Math.max(q.get(t) ?? 0, w));
  const hits: Hit[] = [];
  for (let i = 0; i < index.n; i++) {
    const m = index.tf[i];
    const norm = K1 * (1 - B + (B * index.len[i]) / index.avgdl);
    let score = 0;
    for (const [t, w] of q) {
      const f = m[t];
      if (!f) continue;
      score += w * (index.idf[t] ?? 0) * ((f * (K1 + 1)) / (f + norm));
    }
    if (score > 0) hits.push({ i, score });
  }
  return hits.sort((a, b) => b.score - a.score);
}
