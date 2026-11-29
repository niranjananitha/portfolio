// GitHubPanel: live repo count, latest push and a language bar from the
// public GitHub API. Cached in sessionStorage for 10 minutes. The panel ships
// `hidden` and stays hidden on any failure. Its numbers are live data, not
// FACTS claims, so the panel carries data-structural in the markup.
import { $, h } from "./dom";

type Data = { repos: number; pushed: string; pushedRepo: string; url: string; langs: [string, number][] };
const TTL = 10 * 60 * 1000;

async function getJson(url: string, signal: AbortSignal) {
  const r = await fetch(url, { signal, headers: { Accept: "application/vnd.github+json" } });
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}

async function load(user: string): Promise<Data> {
  const key = `gh:${user}`;
  try {
    const c = JSON.parse(sessionStorage.getItem(key) ?? "null");
    if (c && Date.now() - c.t < TTL) return c.d as Data;
  } catch {
    /* no cache */
  }
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 6000);
  try {
    const [u, repos] = await Promise.all([
      getJson(`https://api.github.com/users/${user}`, ctl.signal),
      getJson(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, ctl.signal),
    ]);
    const own = (repos as { fork: boolean; pushed_at: string; name: string; language: string | null }[]).filter((r) => !r.fork);
    if (!own.length) throw new Error("no repos");
    const latest = own.reduce((a, b) => (a.pushed_at > b.pushed_at ? a : b));
    const counts = new Map<string, number>();
    for (const r of own) if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
    const langs: [string, number][] = sorted.slice(0, 4);
    const other = sorted.slice(4).reduce((a, [, n]) => a + n, 0);
    if (other) langs.push(["Other", other]);
    const d: Data = { repos: own.length, pushed: latest.pushed_at, pushedRepo: latest.name, url: u.html_url, langs };
    try {
      sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d }));
    } catch {
      /* storage full or blocked */
    }
    return d;
  } finally {
    clearTimeout(timer);
  }
}

function ago(iso: string): string {
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  const s = (new Date(iso).getTime() - Date.now()) / 1000;
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [u, sec] of units) if (Math.abs(s) >= sec) return rtf.format(Math.round(s / sec), u);
  return "just now";
}

function render(panel: HTMLElement, d: Data) {
  const body = $("[data-gh-body]", panel);
  if (!body) return;
  const total = d.langs.reduce((a, [, n]) => a + n, 0) || 1;
  const parts: (Node | null)[] = [
    h(
      "dl",
      { class: "gh-rows" },
      h("dt", {}, "Repos"),
      h("dd", {}, `${d.repos} public, forks excluded`),
      h("dt", {}, "Latest push"),
      h("dd", {}, `${ago(d.pushed)} · ${d.pushedRepo}`),
    ),
    d.langs.length
      ? h(
          "div",
          { class: "gh-bar", "aria-hidden": "true" },
          ...d.langs.map(([, n], i) => {
            const s = h("span", { class: `gh-c${i}` });
            s.style.flex = `${n / total} 1 0`;
            return s;
          }),
        )
      : null,
    d.langs.length
      ? h(
          "ul",
          { class: "gh-legend", "aria-label": "Languages by repo count" },
          ...d.langs.map(([name], i) => h("li", {}, h("i", { class: `gh-c${i}`, "aria-hidden": "true" }), name)),
        )
      : null,
    h("a", { class: "gh-link", href: d.url, rel: "noreferrer me" }, d.url.replace(/^https:\/\//, "")),
  ];
  body.replaceChildren(...parts.filter((p): p is Node => p !== null));
  panel.hidden = false;
}

export function initGitHub() {
  const panel = $("#github-panel");
  const user = panel?.dataset.ghUser;
  if (!panel || !user) return;
  const go = () =>
    load(user)
      .then((d) => render(panel, d))
      .catch(() => {
        panel.hidden = true;
      });
  const section = panel.closest("section");
  if (!section || !("IntersectionObserver" in window)) return void go();
  const io = new IntersectionObserver(
    (es) => {
      if (es.some((e) => e.isIntersecting)) {
        io.disconnect();
        void go();
      }
    },
    { rootMargin: "600px 0px" },
  );
  io.observe(section);
}
