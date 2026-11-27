#!/usr/bin/env node
// JavaScript ile yüklenen ders planı sayfaları için: sayfayı Chromium'da açar, görünen metni (tablo hücreleri sekmeyle) yazar.
//   node scripts/mufredat/goruntule.mjs <adres> <çıktı-dosyası>
import { createRequire } from "node:module";
import fs from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const [url, cikti] = process.argv.slice(2);
const br = await chromium.launch();
try {
  const p = await br.newPage({ userAgent: "Mozilla/5.0 (X11; Linux x86_64) e-uni-mufredat" });
  await p.goto(url, { waitUntil: "networkidle", timeout: 60000 }).catch(() => {});
  await p.waitForTimeout(2500);
  // "Tümünü aç" düğmeleri ve kapalı akordeonlar
  for (const ad of ["Expand All", "Expand all", "Tümünü Aç", "Tümünü Genişlet", "Show All"]) {
    await p.getByText(ad, { exact: true }).first().click({ timeout: 1500 }).catch(() => {});
  }
  await p.waitForTimeout(1000);
  await p.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true))).catch(() => {});
  const metin = await p.evaluate(() => document.body.innerText);
  fs.writeFileSync(cikti, metin);
} finally {
  await br.close();
}
