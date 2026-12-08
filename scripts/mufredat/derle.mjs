#!/usr/bin/env node
/**
 * Üniversiteye özel ders planlarını doğrular ve siteye derler.
 *
 * Kaynak: icerik/okul-mufredatlari/<bolum>/<universite-kisaltmasi>.json  (bir dosya = bir üniversitenin bir bölümü)
 * Çıktı:  src/lib/okulMufredatlari.json  (site bunu içe aktarır; elle düzenlenmez)
 *
 * Plan dosyası:
 * {
 *   "universite": "İstanbul Teknik Üniversitesi",       // katalogdaki adla birebir aynı
 *   "bolum": "bilgisayar",                              // katalogdaki bölüm kimliği
 *   "program": "Bilgisayar Mühendisliği",               // okulun kullandığı program adı
 *   "kaynak": "https://…",                              // planın alındığı resmi sayfa
 *   "plan": "2024-2025 ve sonrası girişliler",          // planın geçerli olduğu dönem (sayfada yazdığı gibi)
 *   "erisim": "2026-11-27",                             // kaynağın okunduğu gün
 *   "dersler": [
 *     { "yy": 1, "kod": "BLG 101", "ad": "Bilgisayar Mühendisliğine Giriş", "tur": "Z", "havuz": "bilgisayar-muhendisligine-giris" }
 *   ]
 * }
 * yy: yarıyıl (1-8) · tur: "Z" zorunlu, "S" seçmeli · havuz: sitedeki ortak dersin kimliği (eşleşen yoksa null)
 *
 * Çalıştırma: node scripts/mufredat/derle.mjs   (hata varsa çıkış kodu 1)
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const KAYNAK = path.join(KOK, "icerik/okul-mufredatlari");
const CIKTI = path.join(KOK, "src/lib/okulMufredatlari.json");

// Katalogdaki üniversite ve bölüm adları, koddaki ders kimlikleri
const katalog = fs.readFileSync(path.join(KOK, "src/lib/katalog.ts"), "utf8");
const universiteler = new Set([...katalog.matchAll(/\{ ad: "([^"]+)", grup: "(?:turkiye|kktc|yurtdisi)"/g)].map((m) => m[1]));
const bolumler = new Set([...katalog.matchAll(/\{ id: "([^"]+)", fakulteId:/g)].map((m) => m[1]));
const tohum = fs.readFileSync(path.join(KOK, "src/lib/tohum.ts"), "utf8");
const kataloglar = JSON.parse(fs.readFileSync(path.join(KOK, "src/lib/bolumKataloglari.json"), "utf8"));
const ortakIdler = [...tohum.matchAll(/d\(b, `\$\{b\}-([a-z0-9-]+)`/g)].map((m) => m[1]);
function havuzIdleri(bolum) {
  const ozel = [...tohum.matchAll(new RegExp(`d\\("${bolum}", "([^"]+)"`, "g"))].map((m) => m[1]);
  const ortakVar = new RegExp(`\\.\\.\\.ortak\\("${bolum}"`).test(tohum);
  const uniOrtakVar = new RegExp(`\\.\\.\\.universiteOrtak\\("${bolum}"`).test(tohum);
  const ortak = ortakIdler.filter((id) => (["turk-dili-1", "turk-dili-2", "ataturk-ilkeleri-1", "ataturk-ilkeleri-2"].includes(id) ? uniOrtakVar : ortakVar)).map((id) => `${bolum}-${id}`);
  // Araştırmayla üretilen bölüm kataloğundaki dersler (icerik/bolum-kataloglari)
  // (katalogdaki bölümlerde Türk Dili ve Atatürk İlkeleri her zaman, diğer ortak dersler listelendiyse bulunur)
  const katalog = kataloglar.find((k) => k.bolum === bolum);
  const katalogDersleri = katalog
    ? [...["turk-dili-1", "turk-dili-2", "ataturk-ilkeleri-1", "ataturk-ilkeleri-2"].map((s) => `${bolum}-${s}`), ...katalog.dersler.map((d) => d.id ?? `${bolum}-${d.ortak}`)]
    : [];
  return new Set([...ozel, ...ortak, ...katalogDersleri]);
}

const hatalar = [];
const cikti = {};
let toplamDers = 0, eslesen = 0;
if (fs.existsSync(KAYNAK)) {
  for (const bolumKlasoru of fs.readdirSync(KAYNAK).sort()) {
    const klasor = path.join(KAYNAK, bolumKlasoru);
    if (!fs.statSync(klasor).isDirectory()) continue;
    const havuz = havuzIdleri(bolumKlasoru);
    for (const dosya of fs.readdirSync(klasor).filter((f) => f.endsWith(".json")).sort()) {
      const yer = `${bolumKlasoru}/${dosya}`;
      let p;
      try { p = JSON.parse(fs.readFileSync(path.join(klasor, dosya), "utf8")); } catch (e) { hatalar.push(`${yer}: JSON okunamadı (${e.message})`); continue; }
      if (!universiteler.has(p.universite)) hatalar.push(`${yer}: "${p.universite}" katalogda yok (ad birebir aynı olmalı)`);
      if (p.bolum !== bolumKlasoru || !bolumler.has(p.bolum)) hatalar.push(`${yer}: bölüm "${p.bolum}" klasör adıyla aynı ve katalogda olmalı`);
      if (!/^https?:\/\//.test(p.kaynak ?? "")) hatalar.push(`${yer}: kaynak adresi eksik`);
      if (!Array.isArray(p.dersler) || p.dersler.length < 10) { hatalar.push(`${yer}: ders listesi eksik`); continue; }
      const goruldu = new Set();
      p.dersler.forEach((d, i) => {
        const y = `${yer} ders ${i + 1}`;
        if (!Number.isInteger(d.yy) || d.yy < 1 || d.yy > 8) hatalar.push(`${y}: yarıyıl 1-8 olmalı`);
        if (!d.ad || typeof d.ad !== "string") hatalar.push(`${y}: ad eksik`);
        if (typeof d.kod !== "string") hatalar.push(`${y}: kod eksik`);
        if (!["Z", "S"].includes(d.tur)) hatalar.push(`${y}: tur "Z" ya da "S" olmalı`);
        if (d.havuz !== null && !havuz.has(d.havuz)) hatalar.push(`${y}: havuz dersi "${d.havuz}" yok`);
        const anahtar = `${d.yy}|${d.kod}|${d.ad}`;
        if (goruldu.has(anahtar)) hatalar.push(`${y}: aynı ders iki kez yazılmış (${d.kod} ${d.ad})`);
        goruldu.add(anahtar);
        toplamDers++; if (d.havuz) eslesen++;
      });
      const yarim = new Set(p.dersler.map((d) => d.yy));
      // Bazı okullarda son yarıyıllar yalnızca seçmeli/staj olur ve planda ders satırı bulunmaz: en az 6 yarıyıl ve ilk yıl şart
      if (yarim.size < 6 || !yarim.has(1) || !yarim.has(2)) hatalar.push(`${yer}: yarıyıllar eksik (${[...yarim].sort().join(",")})`);
      cikti[`${p.bolum}|${p.universite}`] = {
        universite: p.universite, bolum: p.bolum, program: p.program, kaynak: p.kaynak, plan: p.plan ?? null, erisim: p.erisim,
        dersler: p.dersler.map((d) => ({ yy: d.yy, kod: d.kod.trim(), ad: d.ad.trim(), tur: d.tur, havuz: d.havuz })),
      };
    }
  }
}

if (hatalar.length) {
  console.error(`✗ ${hatalar.length} hata:\n` + hatalar.map((h) => "  - " + h).join("\n"));
  process.exit(1);
}
fs.writeFileSync(CIKTI, JSON.stringify(cikti, null, 0) + "\n");
const n = Object.keys(cikti).length;
console.log(`✓ ${n} üniversite planı derlendi · ${toplamDers} ders, ${eslesen} tanesi sitedeki derslerle eşleşti (%${toplamDers ? Math.round((eslesen / toplamDers) * 100) : 0})`);
