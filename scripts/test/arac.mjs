// Etkileşimli araçların denetimi: her görev çözülebilir mi, boş hâli yanlış mı, yerleştiği bölüm notta var mı?
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ARAC_YERLERI } from "../../src/lib/arac/yerler.ts";
import { calistir, cozumDevresi, ifadeHesapla, ifadeOku, kontrolEt, saatVer } from "../../src/lib/arac/devre.ts";
import { DEVRE_GOREVLERI } from "../../src/lib/arac/devreGorevleri.ts";
import { MATEMATIK } from "../../src/lib/arac/deneyler/matematik.ts";
import { ISTATISTIK } from "../../src/lib/arac/deneyler/istatistik.ts";
import { KUVVET } from "../../src/lib/arac/deneyler/kuvvet.ts";
import { FIZIK } from "../../src/lib/arac/deneyler/fizik.ts";
import { MADDE } from "../../src/lib/arac/deneyler/madde.ts";

let gorev = 0;

// ---- Devre masası ----
const h = (e, d) => ifadeHesapla(ifadeOku(e), d);
assert.equal(h("A + B·C'", { A: 0, B: 1, C: 0 }), 1);
assert.equal(h("(A + B)·C⊕1", { A: 0, B: 1, C: 1 }), 0);
assert.equal(h("NAND(A, NOR(A, B))", { A: 1, B: 0 }), 1);
// Tutucu hafızası: S = 1 kurar, S = R = 0 tutar
const sr = cozumDevresi(DEVRE_GOREVLERI["sayisal-tasarim:10"][0]);
const kur = calistir(sr, { S: 1, R: 0 }).deger;
assert.equal(kur["=Q"], 1);
assert.equal(calistir(sr, { S: 0, R: 0 }, kur).deger["=Q"], 1);
// Bağlanmamış uç bilinmiyor kalır; saat yalnızca flip-flop'u ilerletir
assert.equal(calistir({ kapilar: [{ id: "k1", tur: "VE", x: 0, y: 0 }], teller: { "k1:0": "A", "=F": "k1" } }, { A: 1 }).deger["=F"], undefined);
const t = { kapilar: [{ id: "k1", tur: "T", x: 0, y: 0 }], teller: { "k1:0": "1", "=Q": "k1" } };
assert.equal(saatVer(t, { 1: 1 }, calistir(t, { 1: 1 }).deger)["=Q"], 1);

for (const [anahtar, liste] of Object.entries(DEVRE_GOREVLERI)) for (const g of liste) {
  gorev++;
  const ad = `${anahtar} · ${g.metin}`;
  const c = cozumDevresi(g);
  const s = kontrolEt(c, g);
  assert.ok(s.dogru, `${ad}: örnek çözüm geçmiyor (${s.mesaj}) ${JSON.stringify(c)}`);
  assert.ok(!kontrolEt({ kapilar: [], teller: {} }, g).dogru, `${ad}: boş masa doğru sayılıyor`);
  for (const k of c.kapilar) assert.ok(g.parcalar.includes(k.tur), `${ad}: ${k.tur} verilmeyen parça`);
  // Metindeki Σm / ΠM listesi beklenen tabloyla aynı olmalı
  const m = g.metin.match(/(Σm|ΠM)\(([\d, ]+)\)/);
  if (m) {
    const liste = m[2].split(",").map(Number);
    s.satirlar.forEach((x, i) => { if (x.beklenen[0] !== undefined) assert.equal(x.beklenen[0] === 1, m[1] === "Σm" ? liste.includes(i) : !liste.includes(i), `${ad}: ${i}. satır`); });
  }
}

// ---- Deney masası ----
const DENEYLER = { matematik: MATEMATIK, istatistik: ISTATISTIK, kuvvet: KUVVET, fizik: FIZIK, madde: MADDE };
for (const [tur, liste] of Object.entries(DENEYLER)) for (const [anahtar, deney] of Object.entries(liste)) for (const g of deney.gorevler) {
  gorev++;
  const ad = `${tur} ${anahtar} · ${g.metin}`;
  const ayar = Object.fromEntries(deney.ayarlar.map((a) => [a.ad, a]));
  const bas = { ...Object.fromEntries(deney.ayarlar.map((a) => [a.ad, a.ilk])), ...g.ayar }, son = { ...bas, ...g.hedef };
  assert.ok(!g.tamam(bas), `${ad}: başlangıç zaten doğru`);
  assert.ok(g.tamam(son), `${ad}: örnek çözüm geçmiyor ${JSON.stringify(deney.oku(son))}`);
  for (const k of Object.keys(g.hedef)) assert.ok(!g.sabit?.includes(k), `${ad}: ${k} kilitli ama çözümde değişiyor`);
  for (const k of [...Object.keys(g.ayar ?? {}), ...(g.sabit ?? []), ...Object.keys(g.hedef)]) assert.ok(ayar[k], `${ad}: ${k} diye bir ayar yok`);
  // Başlangıç ve çözüm değerleri sürgünün sınırında ve adımında olmalı
  for (const [k, v] of [...Object.entries(bas), ...Object.entries(son)]) {
    const a = ayar[k];
    if (a.secenekler) assert.ok(a.secenekler[v] !== undefined, `${ad}: ${k} = ${v} seçeneği yok`);
    else { const n = (v - a.enAz) / a.adim; assert.ok(v >= a.enAz && v <= a.enCok && Math.abs(n - Math.round(n)) < 1e-6, `${ad}: ${k} = ${v} sürgüde yok`); }
  }
  for (const s of g.cozum) assert.ok(s.split(" :: ").length === 2, `${ad}: çözüm satırı "açıklama :: formül" değil: ${s}`);
  for (const [, v] of [...deney.oku(bas), ...deney.oku(son)]) assert.ok(typeof v === "string" ? v : Number.isFinite(v), `${ad}: ölçüm sayı değil`);
}

// ---- Yerleşim ----
const GOREVLER = { devre: DEVRE_GOREVLERI, ...DENEYLER };
const kullanilan = new Set();
for (const [icerik, haftalar] of Object.entries(ARAC_YERLERI)) for (const [hafta, y] of Object.entries(haftalar)) {
  const klasor = icerik.startsWith("ortak-") ? `ortak/${icerik.slice(6)}` : `bilgisayar/${icerik}`;
  const not = readFileSync(new URL(`../../icerik/${klasor}/not-${String(hafta).padStart(2, "0")}.md`, import.meta.url), "utf8");
  assert.ok(not.split("\n").some((s) => s.startsWith("## ") && s.includes(y.bolum)), `${icerik} ${hafta}. hafta: notta "${y.bolum}" başlığı yok`);
  assert.ok(GOREVLER[y.tur][y.anahtar], `${y.anahtar}: görev listesi yok`);
  kullanilan.add(`${y.tur} ${y.anahtar}`);
}
for (const [tur, liste] of Object.entries(GOREVLER)) for (const a of Object.keys(liste)) assert.ok(kullanilan.has(`${tur} ${a}`), `${tur} ${a} hiçbir haftada görünmüyor`);

console.log(`Araç denetimi geçti: ${gorev} görev.`);
