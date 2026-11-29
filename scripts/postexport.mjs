// Post-export step (DECISIONS.md #13). Runs after `next build` (output: export):
//   1. Builds the Ask index from content/notes at build time (BM25, pattern 9)
//      into out/_islands/ask-index.[hash].json, fetched lazily by the islands.
//   2. Bundles src/islands/*.ts with esbuild (ESM, es2020, minified) into
//      out/_islands/islands.[hash].js.
//   3. Strips the Next/React runtime from every out/**/*.html: all <script>
//      tags except JSON-LD (chunks, the inline self.__next_f RSC payload,
//      the Turbopack bootstrap) and script preloads. CSS and font preloads stay.
//   4. Injects the island module and the Vercel analytics tag.
//   5. Deletes the now-unreferenced runtime chunks and RSC .txt payloads.
// Fails the build if initial JS exceeds the S5 budget.
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import crypto from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as esbuild from "esbuild";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "out");
const ISLANDS_DIR = path.join(OUT, "_islands");
const TMP = path.join(ROOT, "node_modules", ".cache", "postexport");
const BUDGET_KB = 120;

const hash = (buf) => crypto.createHash("sha256").update(buf).digest("hex").slice(0, 10);
const gz = (buf) => zlib.gzipSync(buf, { level: 9 }).length;
const kb = (n) => (n / 1024).toFixed(1);

if (!fs.existsSync(path.join(OUT, "index.html"))) throw new Error("postexport: out/index.html missing; run `next build` first");
fs.mkdirSync(TMP, { recursive: true });
fs.rmSync(ISLANDS_DIR, { recursive: true, force: true });
fs.mkdirSync(ISLANDS_DIR, { recursive: true });

// Bundle a TS module for Node so this script reuses the same code as the site
// (content validation from src/lib/content.ts, BM25 from src/islands/bm25.ts).
async function importTs(entry, name) {
  const outfile = path.join(TMP, `${name}.mjs`);
  await esbuild.build({ entryPoints: [path.join(ROOT, entry)], bundle: true, platform: "node", format: "esm", target: "node20", packages: "external", outfile, logLevel: "error" });
  return import(pathToFileURL(outfile).href + `?t=${Date.now()}`);
}

// ---- 1. Ask index ----
const { content } = await importTs("src/lib/content.ts", "content");
const { buildIndex } = await importTs("src/islands/bm25.ts", "bm25");
const source = (id) => {
  const t = content.targetLabel(id);
  return { href: `#${id}`, label: t.label };
};
const index = buildIndex(content.notes.map((n) => ({ title: n.title, keywords: n.keywords, body: n.body, sources: n.sources.map(source) })));
const indexBuf = Buffer.from(JSON.stringify(index));
const indexName = `ask-index.${hash(indexBuf)}.json`;
fs.writeFileSync(path.join(ISLANDS_DIR, indexName), indexBuf);

// ---- 2. Island bundle ----
const built = await esbuild.build({
  entryPoints: [path.join(ROOT, "src/islands/main.ts")],
  bundle: true,
  format: "esm",
  target: "es2020",
  minify: true,
  write: false,
  legalComments: "none",
  define: { __ASK_INDEX_URL__: JSON.stringify(`/_islands/${indexName}`) },
  logLevel: "error",
});
const js = Buffer.from(built.outputFiles[0].contents);
const jsName = `islands.${hash(js)}.js`;
fs.writeFileSync(path.join(ISLANDS_DIR, jsName), js);

// ---- 3 + 4. Strip the runtime, inject islands ----
const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    if (d.isDirectory()) return p.startsWith(path.join(OUT, "_next")) || p === ISLANDS_DIR ? [] : walk(p);
    return [p];
  });
const htmlFiles = walk(OUT).filter((f) => f.endsWith(".html"));
const inject = `<script type="module" src="/_islands/${jsName}"></script><script defer src="/_vercel/insights/script.js"></script>`;
let removedScripts = 0;
for (const file of htmlFiles) {
  let html = fs.readFileSync(file, "utf8");
  const before = html.length;
  html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (m, attrs) => {
    if (/type=["']application\/ld\+json["']/i.test(attrs)) return m;
    removedScripts++;
    return "";
  });
  html = html.replace(/<link\b[^>]*rel=["'](?:preload|modulepreload)["'][^>]*>/gi, (m) => (/as=["']script["']|modulepreload|\.js["']/i.test(m) ? "" : m));
  if (/_next\/static\/chunks\/[^"']+\.js/.test(html)) throw new Error(`postexport: ${path.relative(OUT, file)} still references a runtime chunk`);
  html = html.replace("</head>", `${inject}</head>`);
  fs.writeFileSync(file, html);
  console.log(`  ${path.relative(OUT, file).padEnd(18)} ${kb(before)} KB -> ${kb(html.length)} KB`);
}

// ---- 5. Remove unreferenced runtime files ----
const chunks = path.join(OUT, "_next", "static", "chunks");
let deleted = 0;
for (const f of fs.existsSync(chunks) ? fs.readdirSync(chunks) : []) {
  if (f.endsWith(".js")) {
    fs.rmSync(path.join(chunks, f));
    deleted++;
  }
}
for (const f of walk(OUT)) {
  if (f.endsWith(".txt") && path.basename(f) !== "robots.txt") {
    fs.rmSync(f);
    deleted++;
  }
}
fs.rmSync(path.join(OUT, "_not-found"), { recursive: true, force: true });

// ---- Budget ----
const jsGz = gz(js);
console.log(`postexport: removed ${removedScripts} runtime <script> tags from ${htmlFiles.length} HTML files, deleted ${deleted} runtime files`);
console.log(`postexport: _islands/${jsName} ${kb(js.length)} KB (${kb(jsGz)} KB gz) · _islands/${indexName} ${kb(indexBuf.length)} KB (${kb(gz(indexBuf))} KB gz, lazy)`);
if (jsGz / 1024 > BUDGET_KB) throw new Error(`postexport: island JS ${kb(jsGz)} KB gz exceeds the ${BUDGET_KB} KB budget`);
