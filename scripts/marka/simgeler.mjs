#!/usr/bin/env node
// marka/*.svg → yüksek çözünürlüklü PNG'ler ve sitenin simgeleri (sekme, uygulama, iPhone, bildirim rozeti, paylaşım görseli)
//   python3 scripts/marka/logo.py && node scripts/marka/simgeler.mjs
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const oku = (a) => fs.readFileSync(path.join(KOK, "marka", a), "utf8");
const br = await chromium.launch();
const p = await br.newPage();
async function cizdir(svgMetni, cikti, w, h, { seffaf = true } = {}) {
  const svg = svgMetni.replace(/ width="[\d.]+" height="[\d.]+"/, ` width="${w}" height="${h}"`);
  await p.setViewportSize({ width: w, height: h });
  await p.setContent(`<html><body style="margin:0;background:${seffaf ? "transparent" : "#fff"}">${svg}</body></html>`);
  await p.screenshot({ path: path.join(KOK, cikti), omitBackground: seffaf, clip: { x: 0, y: 0, width: w, height: h } });
}
const logo = oku("e-uni-logo.svg"), beyaz = oku("e-uni-logo-beyaz.svg"), simge = oku("e-uni-simge.svg");
const mask = oku("e-uni-simge-maskelenebilir.svg"), rozet = oku("e-uni-rozet.svg"), paylasim = oku("e-uni-paylasim.svg");
const [, , vw, vh] = logo.match(/viewBox="([^"]+)"/)[1].split(" ").map(Number);
const W = 4000, H = Math.round((W * vh) / vw);
await cizdir(logo, "marka/e-uni-logo.png", W, H);
await cizdir(beyaz, "marka/e-uni-logo-beyaz.png", W, H);
await cizdir(simge, "marka/e-uni-simge.png", 2048, 2048);
await cizdir(paylasim, "marka/e-uni-paylasim.png", 2400, 1260, { seffaf: false });
// site simgeleri
await cizdir(simge, "src/app/icon.png", 64, 64);
await cizdir(mask, "src/app/apple-icon.png", 180, 180, { seffaf: false });
await cizdir(simge, "public/icon-192.png", 192, 192);
await cizdir(simge, "public/icon-512.png", 512, 512);
await cizdir(mask, "public/icon-maskable-512.png", 512, 512, { seffaf: false });
await cizdir(rozet, "public/rozet-96.png", 96, 96);
await cizdir(paylasim, "src/app/opengraph-image.png", 1200, 630, { seffaf: false });
await br.close();
console.log("✓ simgeler üretildi");
