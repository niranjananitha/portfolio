// Shared helpers for the verify gates. Serves ./out (static export) on a local port.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const OUT = path.join(ROOT, "out");
export const PORT = Number(process.env.VERIFY_PORT || 4173);
export const BASE = `http://localhost:${PORT}`;
export const PERSONAL = "/?for=Acme%20Health&role=ML%20Engineer";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".ico": "image/x-icon", ".woff2": "font/woff2",
  ".json": "application/json", ".txt": "text/plain", ".xml": "application/xml", ".pdf": "application/pdf", ".webp": "image/webp" };

export function serve() {
  if (!fs.existsSync(path.join(OUT, "index.html"))) throw new Error("out/index.html missing: run `next build` with output: 'export' first");
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, BASE).pathname);
    let file = path.join(OUT, p);
    if (!file.startsWith(OUT)) { res.writeHead(403).end(); return; }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file) && fs.existsSync(file + ".html")) file += ".html";
    if (!fs.existsSync(file)) { res.writeHead(404, { "content-type": "text/html" }); res.end(fs.existsSync(path.join(OUT, "404.html")) ? fs.readFileSync(path.join(OUT, "404.html")) : "not found"); return; }
    const ext = path.extname(file).toLowerCase();
    const headers = { "content-type": TYPES[ext] || "application/octet-stream" };
    if (p.startsWith("/_next/static/")) headers["cache-control"] = "public, max-age=31536000, immutable";
    res.writeHead(200, headers);
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((r) => server.listen(PORT, () => r(server)));
}

// Always headless (DECISIONS.md #11).
export async function browser() { return chromium.launch({ headless: true }); }

export function readContent() {
  const dir = path.join(ROOT, "content");
  const out = {};
  if (!fs.existsSync(dir)) return out;
  for (const f of fs.readdirSync(dir)) if (f.endsWith(".json")) out[f] = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
  return out;
}

export function latestDoc(prefix) {
  const dir = path.join(ROOT, "docs");
  const files = fs.readdirSync(dir).map((f) => [f, f.match(new RegExp("^" + prefix + "-(\\d+)\\.md$"))]).filter(([, m]) => m)
    .sort((a, b) => Number(b[1][1]) - Number(a[1][1]));
  return files.length ? { name: files[0][0], text: fs.readFileSync(path.join(dir, files[0][0]), "utf8") } : null;
}

export const result = (id, name, pass, detail) => ({ id, name, pass, detail });
