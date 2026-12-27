// Etkileşimli araçların denetimi: her görev çözülebilir mi, boş hâli yanlış mı, yerleştiği bölüm notta var mı?
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ARAC_YERLERI } from "../../src/lib/arac/yerler.ts";
import { calistir, cozumDevresi, ifadeHesapla, ifadeOku, kontrolEt, saatVer } from "../../src/lib/arac/devre.ts";
import { DEVRE_GOREVLERI } from "../../src/lib/arac/devreGorevleri.ts";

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

// ---- Yerleşim ----
const GOREVLER = { devre: DEVRE_GOREVLERI };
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
