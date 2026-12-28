// Etkileşimli araçların denetimi: her görev çözülebilir mi, boş hâli yanlış mı, yerleştiği bölüm notta var mı?
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { promisify } from "node:util";
import { ARAC_YERLERI } from "../../src/lib/arac/yerler.ts";
import { calistir, cozumDevresi, ifadeHesapla, ifadeOku, kontrolEt, saatVer } from "../../src/lib/arac/devre.ts";
import { DEVRE_GOREVLERI } from "../../src/lib/arac/devreGorevleri.ts";
import { MATEMATIK } from "../../src/lib/arac/deneyler/matematik.ts";
import { ISTATISTIK } from "../../src/lib/arac/deneyler/istatistik.ts";
import { KUVVET } from "../../src/lib/arac/deneyler/kuvvet.ts";
import { FIZIK } from "../../src/lib/arac/deneyler/fizik.ts";
import { MADDE } from "../../src/lib/arac/deneyler/madde.ts";
import { SAGLIK } from "../../src/lib/arac/deneyler/saglik.ts";
import { RESIM, kenarlar } from "../../src/lib/arac/deneyler/resim.ts";
import { EKONOMI } from "../../src/lib/arac/deneyler/ekonomi.ts";
import { BIYOMEKANIK } from "../../src/lib/arac/deneyler/biyomekanik.ts";
import { KINEZYOLOJI } from "../../src/lib/arac/deneyler/kinezyoloji.ts";
import { dersUygulamalari } from "../../src/lib/arac/uygulamalar.ts";
import { SEKILLER } from "../../src/lib/arac/sekiller.ts";
import { DOGRUSAL } from "../../src/lib/arac/yapilar/dogrusal.ts";
import { DALLANAN } from "../../src/lib/arac/yapilar/dallanan.ts";
import { cCalistir } from "../../src/lib/arac/kod/c.ts";
import { pyCalistir } from "../../src/lib/arac/kod/python.ts";
import { dogruMu, sorular } from "../../src/lib/arac/kod/sorular.ts";
import { KOD_GOREVLERI } from "../../src/lib/arac/kodGorevleri.ts";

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
const DENEYLER = { matematik: MATEMATIK, istatistik: ISTATISTIK, kuvvet: KUVVET, fizik: FIZIK, madde: MADDE, saglik: SAGLIK, resim: RESIM, ekonomi: EKONOMI, biyomekanik: BIYOMEKANIK, kinezyoloji: KINEZYOLOJI };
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

// Teknik resim: düz levhanın önü yalnızca çerçeve, oluklu parçanın soldan görünüşünde oluk kesikli
const cizgiSay = (parca, g) => { const k = kenarlar(parca.map((s) => [...s].map(Number)), g); return [k.filter((x) => !x.gizli).length, k.filter((x) => x.gizli).length]; };
assert.deepEqual(cizgiSay(["111", "111", "111"], "on"), [8, 0]);
assert.deepEqual(cizgiSay(["313", "313", "333"], "sol"), [12, 4]);
assert.deepEqual(cizgiSay(["111", "222", "333"], "on"), [18, 0]);

// ---- Yapı masası: her hamle o karede dokunulabilir mi, kareler tutarlı mı? ----
const YAPILAR = { yapi: { ...DOGRUSAL, ...DALLANAN } };
const kareDenetle = (g, ad) => {
  const kareler = g.kareler();
  assert.ok(kareler.length > 1, `${ad}: hamle yok`);
  kareler.forEach(({ sahne, hamle }, i) => {
    const son = i === kareler.length - 1, ids = sahne.dugumler.map((d) => d.id);
    assert.equal(!hamle, son, `${ad}: ${i}. kare`);
    assert.equal(new Set(ids).size, ids.length, `${ad}: ${i}. karede aynı kimlik iki kez`);
    for (const d of sahne.dugumler) assert.ok(Number.isFinite(d.x) && Number.isFinite(d.y) && !/undefined|NaN/.test(d.yazi), `${ad}: ${i}. karede bozuk düğüm`);
    for (const k of sahne.kenarlar ?? []) assert.ok(ids.includes(k.a) && ids.includes(k.b), `${ad}: ${i}. karede boşa giden ok`);
    if (!hamle) return;
    assert.ok(hamle.secenekler ? hamle.secenekler.some(([k]) => k === hamle.hedef) : sahne.dugumler.some((d) => d.id === hamle.hedef && d.bicim !== "yazi"), `${ad}: ${i}. karede ${hamle.hedef} yok`);
    assert.ok(hamle.neden && hamle.islem && !/undefined|NaN/.test(hamle.neden + hamle.islem), `${ad}: ${i}. adım açıklamasız`);
  });
  return kareler;
};
for (const [tur, liste] of Object.entries(YAPILAR)) for (const [anahtar, y] of Object.entries(liste)) {
  for (const g of y.gorevler) { gorev++; kareDenetle(g, `${tur} ${anahtar} · ${g.metin}`); }
  if (y.serbest) kareDenetle(y.serbest.kur(Object.fromEntries(y.serbest.alanlar.map((a) => [a.ad, a.ilk]))), `${tur} ${anahtar} serbest`);
}
// Rastgele girdilerle sonuç, bağımsız hesapla karşılaştırılır
const sonYazi = (a, girdi, sec = (d) => /^h\d+$/.test(d.id)) => kareDenetle(YAPILAR.yapi[a].serbest.kur(girdi), `${a} ${JSON.stringify(girdi)}`).at(-1).sahne.dugumler.filter(sec).map((d) => d.yazi);
let tohum = 11;
const zar = (n) => (tohum = (tohum * 48271) % 2147483647) % n;
const sayilar = (n) => { const s = new Set(); while (s.size < n) s.add(zar(90) + 1); return [...s]; };
const artan = (l) => [...l].sort((p, q) => p - q).map(String);
for (let t = 0; t < 150; t++) {
  const l = sayilar(2 + zar(7)), a = l.join(" "), y = zar(l.length), yeni = 95;
  for (const yontem of ["Kabarcık", "Seçmeli", "Eklemeli"]) assert.deepEqual(sonYazi("vy/siralama", { a, y: yontem }), artan(l));
  assert.deepEqual(sonYazi("vy/dizi", { a, x: String(yeni), i: String(y) }), l.toSpliced(y, 0, yeni).map(String));
  const agac = (d) => d.bicim !== "yazi";
  assert.deepEqual(sonYazi("vy/bst", { l: a, i: "Ekle", x: String(yeni) }, agac), artan([...l, yeni]));
  assert.deepEqual(sonYazi("vy/bst", { l: a, i: "Sil", x: String(l[y]) }, agac), artan(l.toSpliced(y, 1)));
  assert.deepEqual(sonYazi("vy/avl", { l: a }, agac), artan(l));
  const h = sonYazi("vy/heap", { l: a, i: "Heap kur", x: "" }).map(Number);
  assert.deepEqual(artan(h), artan(l));
  h.forEach((v, i) => assert.ok(!i || v >= h[(i - 1) >> 1], `heap bozuk: ${h}`));
  assert.deepEqual(artan(sonYazi("vy/heap", { l: h.join(" "), i: "En küçüğü çıkar", x: "" })), artan(l).slice(1));
  assert.deepEqual(artan(sonYazi("vy/hash", { k: a, m: "11", y: "Doğrusal" }).filter(Boolean)), artan(l));
}
// Postfix: çıkan ifade, aynı sayılarla infix'in değerini vermeli
for (const ifade of ["A*(B+C)/D", "A-B+C", "(A+B)*(C-D)", "A^B^C", "A+B*C-D/E", "((A))", "A-(B-C)*D"]) {
  const deger = { A: 7, B: 2, C: 3, D: 5, E: 4 }, y = [];
  for (const c of sonYazi("vy/yigin", { i: ifade }, (d) => /^c\d/.test(d.id))) {
    if (deger[c]) y.push(deger[c]); else { const b = y.pop(), a = y.pop(); y.push(c === "+" ? a + b : c === "−" ? a - b : c === "*" ? a * b : c === "/" ? a / b : a ** b); }
  }
  assert.deepEqual(y, [Function(...Object.keys(deger), `return ${ifade.replaceAll("^", "**")}`)(...Object.values(deger))], ifade);
}
for (const [a, girdi] of [["vy/yigin", { i: "A + * B" }], ["vy/yigin", { i: "(A + B" }], ["vy/kuyruk", { n: "4", i: "1 - -" }], ["vy/kuyruk", { n: "3", i: "1 2 3 4" }], ["vy/dizi", { a: "1 x", x: "3", i: "0" }], ["vy/bst", { l: "1 2", i: "Sil", x: "9" }], ["vy/graf", { e: "A", b: "A", y: "BFS" }]]) assert.throws(() => YAPILAR.yapi[a].serbest.kur(girdi), Error, a);

// ---- Kod izleyici ----
// Görev programları ve kapsamlı sınama programları gerçek gcc ve python3 ile aynı çıktıyı vermeli (kurulu değilse atlanır)
const kos = promisify(execFile), gecici = mkdtempSync(`${tmpdir()}/kod-`), INC = ["stdio", "stdlib", "string", "math", "ctype"].map((x) => `#include <${x}.h>\n`).join("");
const sonCikti = (iz) => iz.adimlar.at(-1).cikti;
const programlar = [["c", 1], ["c", 2], ["c", 3], ["py", 1], ["py", 2]].map(([dil, n]) => ({ ad: `${n}.${dil}`, dil, kod: readFileSync(new URL(`kod/${n}.${dil}`, import.meta.url), "utf8"), girdi: "5 3 7 2 9 4 1 0 6 8 12 -3 0\n".replaceAll(dil === "py" ? " " : "\0", "\n") }));
for (const [anahtar, { dil, gorevler }] of Object.entries(KOD_GOREVLERI)) gorevler.forEach((g, n) => {
  const ad = `${anahtar} ${n + 1}. görev`, iz = (dil === "c" ? cCalistir : pyCalistir)(g.kod, g.girdi), s = sorular(iz, g.sor, g.kod).filter(Boolean);
  assert.equal(iz.hata, undefined, ad);
  assert.ok(s.length >= 2 && s.length <= 12, `${ad}: ${s.length} soru`);
  for (const q of s) assert.ok(dogruMu(q.cevap, q.cevap) && !dogruMu("", q.cevap) && !/undefined|NaN/.test(q.metin + q.cevap), `${ad}: ${q.metin}`);
  for (const k of g.sor) assert.ok(["çıktı", "dönüş", "satır"].includes(k) || iz.adimlar.some((a) => a.cerceveler.some((c) => c.d.some(([x]) => x === k))), `${ad}: ${k} diye bir değişken yok`);
  programlar.push({ ad, dil, kod: g.kod, girdi: g.girdi ?? "" });
  gorev++;
});
const var_ = async (k) => kos(k, ["--version"]).then(() => true, () => false), kurulu = { c: await var_("gcc"), py: await var_("python3") };
await Promise.all(Array.from({ length: 4 }, async (_, isci) => {
  for (let i = isci; i < programlar.length; i += 4) {
    const { ad, dil, kod, girdi } = programlar[i];
    const iz = dil === "c" ? cCalistir(kod, girdi) : pyCalistir(kod, girdi, false);
    assert.equal(iz.hata, undefined, ad);
    if (!kurulu[dil]) continue;
    const dosya = `${gecici}/${i}`;
    writeFileSync(`${dosya}.${dil}`, dil === "c" ? INC + kod : kod);
    if (dil === "c") await kos("gcc", ["-w", "-O0", "-o", dosya, `${dosya}.c`, "-lm"]);
    const p = kos(dil === "c" ? dosya : "python3", dil === "c" ? [] : ["-I", `${dosya}.py`], { timeout: 5000 });
    p.child.stdin.on("error", () => {});
    p.child.stdin.end(girdi);
    // main'in dönüş değeri yazılmayınca gcc çıkış kodu yine 0'dır
    assert.equal(sonCikti(iz), (await p).stdout, ad);
  }
}));
rmSync(gecici, { recursive: true });
for (const [kod, hata] of [
  ["int main() {\n int a[3], i = 3;\n a[i] = 1;\n}", /^3\. satır: İndis sınırın dışında/], ["int main() {\n int x = 5\n return 0;\n}", /^2\. satır: .*eksik/], ["int main() {\n int x = 0;\n x = 5 / x;\n}", /^3\. satır: .*[Ss]ıfıra/],
  ["int main() {\n while (1) ;\n}", /çok uzun sürdü/], ["int f(int n) { return f(n + 1); }\nint main() { f(0); }", /kendini durmadan|çok uzun/], ["int main() {\n int *p = NULL;\n *p = 3;\n}", /^3\. satır/], ["int main() {\n y = 3;\n}", /^2\. satır: y tanımlı değil/], ["int topla() { return 1; }", /main/],
]) assert.match(cCalistir(kod).hata ?? "hata yok", hata, kod);
for (const [kod, hata] of [
  ["for i in range(3)\n  print(i)", /^1\. satır: .*“:” eksik/], ["if True:\nprint(1)", /^2\. satır: Burada girintili/], ["x = 1\n  y = 2", /^2\. satır/], ["print(a)", /^1\. satır: NameError: a tanımlı değil/], ["l = [1]\nl[3]", /^2\. satır: IndexError/], ["'a' + 1", /str ile int/],
  ["while True: pass", /çok uzun sürdü/], ["def f(n): return f(n)\nf(1)", /RecursionError/], ["if x = 3: pass", /==/], ["x = int(input())", /Girdi/], ["class A: pass", /class bu araçta yok/], ["print('a)", /tırnağı eksik/], ["10 ** 10 ** 10", /çok büyük/], ["[0] * 10 ** 9", /çok uzun/],
]) assert.match(pyCalistir(kod).hata ?? "hata yok", hata, kod);
for (const [g, c, d] of [["3", "3.0", true], ["abc", "'abc'", true], ["3,5", "3.5", true], ["[1,2]", "[1, 2]", true], ["&x", "x", true], ["", "''", false], ["4", "3", false], ["true", "True", true]]) assert.equal(dogruMu(g, c), d, `${g} ${c}`);

// ---- Şekilde bul ----
for (const [anahtar, s] of Object.entries(SEKILLER)) {
  const svg = readFileSync(new URL(`../../public/sekil/${s.dosya}.svg`, import.meta.url), "utf8");
  assert.deepEqual(svg.match(/viewBox="([^"]+)"/)[1].split(/[ ,]+/).map(Number), s.boy, `${anahtar}: çizimin ölçüsü farklı`);
  assert.deepEqual([...new Set(s.bolumler.flatMap((b) => b.yapilar))].sort(), Object.keys(s.yapilar).sort(), `${anahtar}: sorulmayan ya da tanımsız yapı`);
  for (const [ad, y] of Object.entries(s.yapilar)) assert.ok(y.bilgi.length > 15, `${anahtar} ${ad}: bilgi yok`);
  for (const { ad, kutu = s.boy, yapilar } of s.bolumler) {
    gorev++;
    const [x, y, en, boy] = kutu, olcek = Math.min(358 / en, 330 / boy); // telefonda 1 birim kaç piksel
    assert.ok(yapilar.length >= 4, `${anahtar} ${ad}: en az dört yapı`);
    yapilar.forEach((a, i) => {
      const [px, py] = s.yapilar[a].yer;
      assert.ok(px > x && px < x + en && py > y && py < y + boy, `${anahtar} ${ad}: ${a} çizimin dışında`);
      for (const b of yapilar.slice(i + 1)) {
        const u = Math.hypot(px - s.yapilar[b].yer[0], py - s.yapilar[b].yer[1]) * olcek;
        assert.ok(u >= 24, `${anahtar} ${ad}: ${a} ile ${b} telefonda çok yakın (${u.toFixed(0)} px)`);
      }
    });
  }
}

// ---- Yerleşim ----
const GOREVLER = { devre: DEVRE_GOREVLERI, ...DENEYLER, ...YAPILAR, kod: KOD_GOREVLERI, sekil: SEKILLER };
const kullanilan = new Set();
for (const [icerik, haftalar] of Object.entries(ARAC_YERLERI)) for (const [hafta, y] of Object.entries(haftalar).flatMap(([n, l]) => [l].flat().map((y) => [n, y]))) {
  const klasor = icerik.startsWith("ortak-") ? `ortak/${icerik.slice(6)}` : `bilgisayar/${icerik}`;
  const not = readFileSync(new URL(`../../icerik/${klasor}/not-${String(hafta).padStart(2, "0")}.md`, import.meta.url), "utf8");
  assert.ok(not.split("\n").some((s) => s.startsWith("## ") && s.includes(y.bolum)), `${icerik} ${hafta}. hafta: notta "${y.bolum}" başlığı yok`);
  assert.ok(GOREVLER[y.tur][y.anahtar], `${y.anahtar}: görev listesi yok`);
  kullanilan.add(`${y.tur} ${y.anahtar}`);
}
// ---- Uygulamalar sayfası: her bölümün dersleri ----
const uyg = (ad, konuBasliklari = []) => dersUygulamalari({ ad, konuBasliklari }, "yok");
const ortakHarita = JSON.parse(readFileSync(new URL("../../src/lib/ortakIcerik.json", import.meta.url), "utf8"));
for (const b of JSON.parse(readFileSync(new URL("../../src/lib/bolumKataloglari.json", import.meta.url), "utf8"))) {
  let dersli = 0;
  for (const d of b.dersler) {
    const l = d.ortak ? dersUygulamalari({ ad: "" }, ortakHarita[`${b.bolum}-${d.ortak}`] ?? `ortak-${d.ortak}`) : dersUygulamalari(d, ortakHarita[d.id] ?? d.id);
    if (l.length) dersli++;
    assert.equal(new Set(l.map((u) => `${u.yer.tur} ${u.yer.anahtar}`)).size, l.length, `${b.bolum} ${d.ad}: aynı araç iki kez`);
    for (const { yer } of l) { assert.ok(GOREVLER[yer.tur]?.[yer.anahtar], `${b.bolum} ${d.ad}: ${yer.anahtar} yok`); kullanilan.add(`${yer.tur} ${yer.anahtar}`); }
  }
  assert.ok(dersli >= Math.min(5, b.dersler.length), `${b.bolum}: yalnızca ${dersli} derste uygulama var`);
}
for (const [ad, arac] of [["MATEMATİK II", "mat2/seri"], ["Lojik Devreler", "sayisal-tasarim:3"], ["Devre Analizi I", "fiz/rc"], ["Statik ve Mukavemet", "muk/mohr"], ["İnsan Anatomisi", "sek/kalp"], ["Teknik Resim", "res/parca"], ["Mühendislik Ekonomisi", "eko/nbd"], ["Analysis of Algorithms", "vy/bst"], ["Isı Transferi", "dif/soguma"], ["Bilgisayar Programlama", "c/1"]])
  assert.ok(uyg(ad).some((u) => u.yer.anahtar === arac), `${ad}: ${arac} gelmedi`);
for (const ad of ["Jeolojik Harita Bilgisi", "Biyolojik Çeşitlilik ve Koruma", "Dokuma Teknolojisi", "Bitki Fizyolojisi", "Görüntü İşleme", "Türkçe I", "Girişimcilik Projesi", "Mobil Programlama", "İstatistik Fizik"]) assert.deepEqual(uyg(ad), [], `${ad}: ilgisiz araç geldi`);
assert.ok(uyg("Bilgisayar Programlama", ["Python'a giriş"]).every((u) => u.icerik.endsWith("python")) && !uyg("Bilgisayar Programlama", ["MATLAB arayüzü"]).length);

for (const [tur, liste] of Object.entries(GOREVLER)) for (const a of Object.keys(liste)) assert.ok(kullanilan.has(`${tur} ${a}`), `${tur} ${a} hiçbir derste görünmüyor`);

console.log(`Araç denetimi geçti: ${gorev} görev.`);
