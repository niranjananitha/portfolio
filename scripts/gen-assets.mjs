// Generates raster icons and the OG image from the brand SVGs.
//   public/favicon.ico          16/32/48 PNG frames, assembled by hand below
//   public/apple-touch-icon.png 180x180
//   public/og.png               1200x630, lockup-paper.svg on --paper
// Run: node scripts/gen-assets.mjs
// Uses Playwright's Chromium in headless mode only (DECISIONS.md #11).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUB = path.join(ROOT, "public");
const PAPER = "#f3f0e8";

const svgDataUrl = (file) =>
  "data:image/svg+xml;base64," + fs.readFileSync(path.join(PUB, "brand", file)).toString("base64");

async function render(page, html, width, height) {
  await page.setViewportSize({ width, height });
  await page.setContent(
    `<!doctype html><html><head><style>html,body{margin:0;padding:0;width:${width}px;height:${height}px;overflow:hidden;background:${PAPER}}</style></head><body>${html}</body></html>`,
    { waitUntil: "load" },
  );
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
  return page.screenshot({ type: "png", clip: { x: 0, y: 0, width, height }, omitBackground: false });
}

// ICO container with PNG-compressed frames (supported by every current browser).
function buildIco(frames) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(frames.length, 4);
  const entries = [];
  let offset = 6 + 16 * frames.length;
  for (const { size, png } of frames) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); // width
    e.writeUInt8(size >= 256 ? 0 : size, 1); // height
    e.writeUInt8(0, 2); // palette colours
    e.writeUInt8(0, 3); // reserved
    e.writeUInt16LE(1, 4); // colour planes
    e.writeUInt16LE(32, 6); // bits per pixel
    e.writeUInt32LE(png.length, 8); // data size
    e.writeUInt32LE(offset, 12); // data offset
    offset += png.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...frames.map((f) => f.png)]);
}

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  const fav = svgDataUrl("favicon.svg");
  const icon = (size) => `<img src="${fav}" width="${size}" height="${size}" style="display:block">`;

  const frames = [];
  for (const size of [16, 32, 48]) frames.push({ size, png: await render(page, icon(size), size, size) });
  fs.writeFileSync(path.join(PUB, "favicon.ico"), buildIco(frames));

  fs.writeFileSync(path.join(PUB, "apple-touch-icon.png"), await render(page, icon(180), 180, 180));

  const lockup = svgDataUrl("lockup-paper.svg");
  const og = `<div style="width:1200px;height:630px;display:flex;align-items:center;justify-content:center;background:${PAPER}">
    <img src="${lockup}" width="770" height="210" style="display:block">
  </div>`;
  fs.writeFileSync(path.join(PUB, "og.png"), await render(page, og, 1200, 630));

  console.log("wrote public/favicon.ico (16/32/48), public/apple-touch-icon.png (180), public/og.png (1200x630)");
} finally {
  await browser.close();
}
