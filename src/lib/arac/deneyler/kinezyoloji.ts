import type { D, Deney } from "../deney";

export type Nokta2 = [x: number, y: number];
const der = Math.PI / 180, g = 9.81;
const kis = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** Çizimlerle ortak eksen: x öne (sağa), y aşağı, birim cm. `asagi(a)`: aşağıdan öne doğru a derece. */
export const asagi = (a: number, r = 1): Nokta2 => [r * Math.sin(a * der), r * Math.cos(a * der)];
/** Yataydan yukarı a derece */
export const yatay = (a: number, r = 1): Nokta2 => [r * Math.cos(a * der), -r * Math.sin(a * der)];
export const topla = (...n: Nokta2[]): Nokta2 => [n.reduce((t, p) => t + p[0], 0), n.reduce((t, p) => t + p[1], 0)];
export const uzaklik = (a: Nokta2, b: Nokta2) => Math.hypot(a[0] - b[0], a[1] - b[1]);

// ---- Skapulohumeral ritim ----
/** Oran bütün harekette 2:1 alınır (gerçekte ilk 30°'de değişkendir); kısıtlı eklemin açığını öteki kapatmaz. */
export const ritim = (d: D) => { const gh = Math.min(d.g, (d.e * 2) / 3), st = Math.min(d.s, d.e / 3); return { gh, st, top: gh + st }; };

// ---- Dirsek ve önkol: omuz (0, 0), sagital düzlem ----
export const UST_KOL = 30, ON_KOL = 26, KAVRAMA = 34, AGIZ: Nokta2 = [17, -18], TELEFON: Nokta2 = [52, 27], MASA = 31;
/** Kabın ağızla buluşmak için istediği önkol dönmesi (+ supinasyon): bardak nötr, kaşık supinasyon, telefona uzanma pronasyon. Şematik. */
export const ONKOL_HEDEF = [0, 50, -50];
/** Kabın ucu önkolla 75° yapar, uzatma parçası açılıdır (135°); önkol hedeften sapınca uç sagital düzlemden çıkar.
 * Omuzun abduksiyonu yoktur, bu yüzden gereken omuz fleksiyonu gerçektekinden biraz büyüktür. */
export const dirsek = (d: D) => {
  const on = d.s + d.e, D0 = asagi(d.s, UST_KOL), bilek = topla(D0, asagi(on, ON_KOL)), el = topla(D0, asagi(on, KAVRAMA));
  const boy = [7, 12, 0][d.n], ek = d.n === 1 ? d.k : 0, sapma = (d.p - ONKOL_HEDEF[d.n]) * der, ic = Math.cos(sapma);
  const boyun = topla(el, asagi(on + 75, boy * ic)), uc = topla(boyun, asagi(on + 135, ek * ic)), hedef = d.n === 2 ? TELEFON : AGIZ;
  return { dirsek: D0, bilek, el, boyun, uc, on, hedef, fark: Math.hypot(uzaklik(uc, hedef), (boy + ek) * Math.sin(sapma)), onkol: Math.abs(d.p - ONKOL_HEDEF[d.n]) <= 20 };
};
const ulasti = (d: D) => { const k = dirsek(d); return k.fark <= 3 && k.onkol; };

// ---- Tenodez: bilek (0, 0), önkol solda, avuç aşağı ----
const PARMAK = [4.5, 2.8, 2.2], BASPARMAK = [4.2, 3.2, 2.4];
/** Pasif kapanma 0–1: bilek ekstansiyonu parmak fleksörlerini gerer. Doğrusal şema; aşırı gerilmiş (uzamış) kasta kapanma 60° gecikir. */
export const kapanma = (d: D) => kis((d.w + 50 - (d.t ? 60 : 0)) / 85, 0, 1);
export const elPozu = (w: number, f: number) => {
  const zincir = (o: Nokta2, a: number, boylar: number[], acilar: number[]) => { const n = [o]; boylar.forEach((r, i) => { a -= acilar[i]; n.push(topla(n[i], yatay(a, r))); }); return n; };
  const ara = (a: number, b: number) => a + (b - a) * f;
  const parmak = zincir(yatay(w, 9), w, PARMAK, [ara(8, 58), ara(14, 48), ara(6, 18)]);
  const bas = zincir(topla(yatay(w, 2.5), yatay(w - 90, 1.6)), w, BASPARMAK, [ara(54, 46), ara(-6, -8), ara(-6, 4)]);
  return { parmak, bas, acik: Math.max(0, uzaklik(parmak[3], bas[3]) - 1.5) };
};
/** Nesne araya sığdığı anda parmaklar durur: kapanma nesnenin çapında kalır. */
export const tenodez = (d: D) => {
  const f = kapanma(d), serbest = elPozu(d.w, f).acik, tut = serbest <= d.n;
  let poz = f;
  if (tut) { let a = 0, b = f; for (let i = 0; i < 24; i++) { const o = (a + b) / 2; if (elPozu(d.w, o).acik > d.n) a = o; else b = o; } poz = b; }
  return { f, tut, poz, acik: elPozu(d.w, poz).acik };
};

// ---- Kavrama ----
export const NESNELER = ["Çekiç", "Anahtar", "Kalem", "Top", "Çanta", "İğne", "Bardak"], KAVRAMALAR = ["Silindirik", "Küresel", "Kanca", "Yanal", "Uç uca", "Üç noktalı"];
const UYGUN = [0, 3, 5, 1, 2, 4, 0];
export const uygunKavrama = (d: D) => UYGUN[d.n] === d.k;
/** Silindirik kavramada kuvvet orta çapta en büyüktür. Eğrinin biçimi ve 4,5 cm'lik tepe şematiktir (el boyuna göre değişir). */
export const kavramaKuvveti = (d: D) => 100 * Math.exp(-(((d.c - 4.5) / 3) ** 2));

// ---- Bele binen yük ----
/** L5–S1'in üstü: baş-boyun 8,1 + iki kol 10,0 + gövde 49,7, toplam %67,8 (11. hafta notuyla aynı; pelvis payı düşülmediği için biraz fazla). Kütle merkezi eklemden 28 cm uzakta (yaklaşık). */
export const UST_GOVDE = 0.678, UST_KOLU = 0.28, EREKTOR_KOLU = 0.05, EYLEM_SINIRI = 3400;
/** Durağan, sagital düzlem. Karın içi basınç ve hızlanma yok sayılır; bası diske dik, kas kuvveti omurgaya koşut. */
export const bel = (d: D) => {
  const Wu = UST_GOVDE * d.G * g, Wy = d.y * g, Mu = Wu * UST_KOLU * Math.sin(d.t * der), My = (Wy * d.u) / 100, M = Mu + My, F = M / EREKTOR_KOLU;
  return { Wu, Wy, Mu, My, M, F, C: F + (Wu + Wy) * Math.cos(d.t * der) };
};

// ---- Baston ----
/** Tek ayak duruşu, kalça merkezine göre moment; bütün kuvvetler düşey sayılır.
 * Karşı eldeki baston (40 cm içeride) yukarı iter ve ağırlığın devirme momentini azaltır: F·5 = W·10 − C·40.
 * Aynı eldeki baston (20 cm dışarıda) yukarı ittiğinde moment ağırlıkla aynı yöndedir: F·5 = W·10 + C·20.
 * Gerçekte aynı elde kullanan kişi gövdesini bastona doğru kaydırıp yükü biraz azaltabilir; model gövdeyi yerinde tutar. */
export const baston = (d: D) => {
  const W = 0.839 * d.G, C = d.b ? d.C : 0, gerek = Math.max(0, (W * 10 - (d.b === 1 ? 40 : -20) * C) / 5);
  const sinir = (d.g / 100) * 2.5 * d.G; // sağlam kasın üst sınırı 2,5 × vücut ağırlığı kabul edilir
  const F = Math.min(gerek, sinir);
  return { W, C, gerek, F, J: F + W - C, dusme: gerek > sinir ? Math.min(15, 3 + 25 * (1 - sinir / gerek)) : 0 }; // düşme açısı şematik
};

// ---- Denge: x öne, z yana (sağa), y yukarı; ayak bileği x = 0 ----
export const TOPUK = -5, PARMAK_UCU = 20, AYAK_EN = 9, KUTLE = 70;
/** Kalça geri kaymaz, dizler düz: gerçek kişi eğilirken kalçasını geri alarak merkezi daha içeride tutar. */
export const denge = (d: D) => {
  const t = d.t * der, f = d.f * der, govde = (r: number): [number, number, number] => [2 + r * Math.sin(t), 90 + r * Math.cos(t) * Math.cos(f), r * Math.sin(f) * Math.cos(t * 0.5)];
  const omuz = govde(50), kol = (r: number): [number, number, number] => [omuz[0] + r * 0.707, omuz[1] - r * 0.707, omuz[2]];
  const p: [number, [number, number, number]][] = [[0.322 * KUTLE, [2, 52, 0]], [0.497 * KUTLE, govde(25)], [0.081 * KUTLE, govde(66)], [0.1 * KUTLE, kol(28)], [d.y, kol(58)]];
  const m = KUTLE + d.y, am = [0, 1, 2].map((i) => p.reduce((s, [w, n]) => s + w * n[i], 0) / m) as [number, number, number];
  const ayak = (s: number): Nokta2[] => [TOPUK, PARMAK_UCU].flatMap((x) => [-1, 1].map((k): Nokta2 => [x, (s * d.a) / 2 + (k * AYAK_EN) / 2]));
  const uclar: Nokta2[] = d.b === 1 ? [[24, d.a / 2 + 16]] : d.b === 2 ? [[TOPUK, -32], [TOPUK, 32], [40, -32], [40, 32]] : [];
  const yuzey = zarf([...ayak(-1), ...ayak(1), ...uclar]);
  return { am, omuz, bas: govde(66), el: kol(58), uclar, yuzey, ...icPay([am[0], am[2]], yuzey) };
};
/** Dışbükey zarf (saatin tersi) */
function zarf(n: Nokta2[]): Nokta2[] {
  const s = [...n].sort((a, b) => a[0] - b[0] || a[1] - b[1]), don = (o: Nokta2, a: Nokta2, b: Nokta2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const yari = (l: Nokta2[]) => { const h: Nokta2[] = []; for (const p of l) { while (h.length > 1 && don(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); } return h.slice(0, -1); };
  return [...yari(s), ...yari(s.reverse())];
}
/** Kenara en kısa uzaklık (dışarıdaysa eksi) ve kenardaki en yakın nokta */
function icPay(p: Nokta2, c: Nokta2[]) {
  let ic = true, enk = Infinity, yakin: Nokta2 = p;
  c.forEach((a, i) => {
    const b = c[(i + 1) % c.length], dx = b[0] - a[0], dy = b[1] - a[1], t = kis(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy), 0, 1);
    const n: Nokta2 = [a[0] + t * dx, a[1] + t * dy], r = uzaklik(p, n);
    if (r < enk) { enk = r; yakin = n; }
    if (dx * (p[1] - a[1]) - dy * (p[0] - a[0]) < 0) ic = false;
  });
  return { pay: ic ? enk : -enk, yakin };
}

// ---- Yürüyüş ----
/** Düğümlerden geçen, taşma yapmayan dönemli eğri (tekdüze kübik); x: döngü yüzdesi */
function donemli(k: Nokta2[]) {
  const n = k.length, x = (i: number) => k[((i % n) + n) % n][0] + 100 * Math.floor(i / n), y = (i: number) => k[((i % n) + n) % n][1];
  const e = (i: number) => (y(i + 1) - y(i)) / (x(i + 1) - x(i)), m = (i: number) => { const a = e(i - 1), b = e(i); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  return (p: number) => {
    p = ((p % 100) + 100) % 100;
    let i = 0;
    while (x(i + 1) <= p) i++;
    const h = x(i + 1) - x(i), t = (p - x(i)) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * y(i) + (t3 - 2 * t2 + t) * h * m(i) + (3 * t2 - 2 * t3) * y(i + 1) + (t3 - t2) * h * m(i + 1);
  };
}
/** Normal açı eğrileri (yaklaşık yetişkin değerleri; + fleksiyon / dorsifleksiyon) */
export const KALCA = donemli([[0, 30], [10, 26], [30, 5], [50, -10], [62, 0], [75, 22], [87, 31]]);
export const DIZ = donemli([[0, 5], [14, 18], [40, 5], [50, 11], [62, 38], [73, 60], [87, 25], [97, 3]]);
export const AYAK_BILEGI = donemli([[0, 0], [7, -6], [30, 6], [45, 10], [62, -18], [80, 0]]);
export const FAZLAR: [son: number, ad: string][] = [[2, "İlk temas"], [12, "Yüklenme"], [31, "Orta duruş"], [50, "Terminal duruş"], [62, "Salınım öncesi"], [75, "İlk salınım"], [87, "Orta salınım"], [100, "Terminal salınım"]];
export const faz = (p: number) => FAZLAR.find(([s]) => p < s)?.[1] ?? "İlk temas";
/** Çift destek: karşı ayak yarım döngü sonra yere değer */
export const destek = (p: number) => { p %= 100; return p <= 12 || (p >= 50 && p <= 62) ? "Çift" : "Tek"; };
export const hiz = (d: D) => (d.a * d.k) / 6000; // cm × adım/dk → m/s

/** Ayağın yere göre eğimi (+ parmak yukarı) */
const EGIM = donemli([[0, 20], [7, 0], [34, 0], [50, -17], [62, -58], [75, -38], [87, 8], [95, 22]]);
export const BACAK = 42, BILEK_BOY = 8, ON_AYAK = 13;
/** Bir bacağın duruşu; kalça (0, 0), x öne, y aşağı. Duruşta ayak yerdeki izine sabittir (topuk → düz taban → ön ayak dönmesi),
 * salınımda normal eğrilerin çizdiği yolu izler; kalça ve diz bu iki uçtan ters hesaplanır. Çizimdeki uyluk düşeye göredir: pelvisin
 * öne eğikliği (≈ 6°) yüzünden normal kalça eğrisinden biraz küçük görünür. */
export const bacakPozu = (p: number, adim: number) => {
  p = ((p % 100) + 100) % 100;
  const bilekYer = (q: number): Nokta2 => { const a = EGIM(q) * der, m = q < 20 ? TOPUK : ON_AYAK; return [m - m * Math.cos(a) - BILEK_BOY * Math.sin(a), -m * Math.sin(a) + BILEK_BOY * Math.cos(a)]; };
  const kx = (q: number) => -0.5 * adim + 3 - 0.17 * Math.max(0, adim - 66) + (2 * adim * q) / 100 + 2.5 * Math.cos((2 * Math.PI * q) / 100);
  const d0 = kx(0) - bilekYer(0)[0], alt = Math.min(90.4, bilekYer(0)[1] + Math.sqrt((2 * BACAK - 0.1) ** 2 - d0 * d0) - 0.2), ust = 91;
  const kh = (q: number) => (alt + ust) / 2 - ((ust - alt) / 2) * Math.cos((4 * Math.PI * (q - 1)) / 100);
  const durus = (q: number): Nokta2 => { const b = bilekYer(q); return [b[0] - kx(q), kh(q) - b[1]]; };
  const normal = (q: number) => topla(asagi(KALCA(q) - 6, BACAK), asagi(KALCA(q) - 6 - DIZ(q), BACAK));
  let bilek: Nokta2;
  if (p <= 62) bilek = durus(p);
  else { const t = (p - 62) / 38, n = normal(p), a = durus(62), b = durus(0), na = normal(62), nb = normal(100); bilek = [0, 1].map((i) => n[i] + (1 - t) * (a[i] - na[i]) + t * (b[i] - nb[i])) as Nokta2; bilek[1] -= Math.sin(Math.PI * t) * (4 - 3 * t); }
  const L = Math.min(2 * BACAK - 0.01, Math.hypot(...bilek)), yari = Math.acos(L / (2 * BACAK)), yon = Math.atan2(bilek[0], bilek[1]);
  const uyluk = (yon + yari) / der, dizAci = (2 * yari) / der;
  return { yuk: kh(p), diz: asagi(uyluk, BACAK), bilek, egim: EGIM(p), uyluk, dizAci, parmak: p > 34 && p <= 62 ? -EGIM(p) : p > 62 && p < 75 ? (-EGIM(p) * (75 - p)) / 13 : 0, yerX: kx(p) };
};

const dGorev = { s: 20, e: 75, p: 0, n: 0, k: 0 };
const belAyar = (x: D) => ({ t: 0, y: 0, u: 40, G: 70, ...x });

export const KINEZYOLOJI: Record<string, Deney> = {
  "kin/ritim": {
    ayarlar: [
      { ad: "e", etiket: "Kolu kaldır", ilk: 0, enAz: 0, enCok: 180, adim: 3, birim: "°", oynat: true },
      { ad: "g", etiket: "Glenohumeral sınır", ilk: 120, enAz: 20, enCok: 120, adim: 5, birim: "°" },
      { ad: "s", etiket: "Skapulotorasik sınır", ilk: 60, enAz: 0, enCok: 60, adim: 5, birim: "°" },
    ],
    oku: (d) => { const r = ritim(d); return [["Glenohumeral", r.gh, "°"], ["Skapulotorasik", r.st, "°"], ["Ulaşılan elevasyon", r.top, "°"]]; },
    gorevler: [
      { metin: "Glenohumeral eklem 80° dönene kadar kolu kaldır.", ayar: { e: 0 }, sabit: ["g", "s"], tamam: (d) => ritim(d).gh === 80, hedef: { e: 120 }, cozum: ["Ritim 2:1'dir, payı toplama böl :: GH = 2/3 · elevasyon", "Elevasyonu bul :: 80 · 3/2 = 120°"] },
      { metin: "Skapula 30° yukarı dönsün.", ayar: { e: 0 }, sabit: ["g", "s"], gizli: true, tamam: (d) => ritim(d).st === 30, hedef: { e: 90 }, cozum: ["Skapulanın payı üçte birdir :: ST = elevasyon/3", "Elevasyonu bul :: 3 · 30 = 90°"] },
      { metin: "Skapula sağlam, kol en çok 110° kalkıyor. Glenohumeral sınırı bul.", ayar: { e: 180, g: 120, s: 60 }, sabit: ["e", "s"], gizli: true, tamam: (d) => ritim(d).top === 110, hedef: { g: 50 }, cozum: ["Sağlam skapulanın payını yaz :: ST = 180/3 = 60°", "Kalanı glenohumeral eklem yapar :: 110 − 60 = 50°"] },
      { metin: "Glenohumeral eklem sağlam, kol en çok 145° kalkıyor. Skapulanın sınırını bul.", ayar: { e: 180, g: 120, s: 60 }, sabit: ["e", "g"], gizli: true, tamam: (d) => ritim(d).top === 145, hedef: { s: 25 }, cozum: ["Sağlam glenohumeral eklemin payını yaz :: GH = 180 · 2/3 = 120°", "Kalanı skapula yapar :: 145 − 120 = 25°"] },
    ],
  },
  "kin/dirsek": {
    ayarlar: [
      { ad: "n", etiket: "Nesne", ilk: 0, secenekler: ["Bardak", "Kaşık", "Telefon"] },
      { ad: "s", etiket: "Omuz fleksiyonu", ilk: 20, enAz: 0, enCok: 120, adim: 1, birim: "°" },
      { ad: "e", etiket: "Dirsek fleksiyonu", ilk: 75, enAz: 0, enCok: 145, adim: 1, birim: "°" },
      { ad: "p", etiket: "Supinasyon (− pronasyon)", ilk: 0, enAz: -80, enCok: 80, adim: 5, birim: "°" },
      { ad: "k", etiket: "Kaşık sapına ek", ilk: 0, enAz: 0, enCok: 30, adim: 1, birim: "cm" },
    ],
    oku: (d) => { const k = dirsek(d); return [["Hedefe uzaklık", k.fark, "cm"], ["Önkol", k.onkol ? "uygun" : d.p > ONKOL_HEDEF[d.n] ? "fazla supinasyonda" : "fazla pronasyonda"], ["Günlük yaşam aralığı (30–130°)", d.e < 30 || d.e > 130 ? "dışında" : "içinde"]]; },
    gorevler: [
      { metin: "Bardağı ağza götür.", ayar: dGorev, sabit: ["n", "k"], tamam: ulasti, hedef: { s: 54, e: 127 }, cozum: ["Eli ağza yaklaştıran asıl hareket dirsek fleksiyonudur :: dirsek ≈ 130°", "Kolu öne kaldır :: omuz fleksiyonu ≈ 50–55°", "Bardak dik kalsın :: önkol nötr"] },
      { metin: "Çorbayı dökmeden kaşığı ağza götür.", ayar: { ...dGorev, n: 1, p: -30 }, sabit: ["n", "k"], tamam: ulasti, hedef: { s: 47, e: 123, p: 50 }, cozum: ["Kaşığın ucunu ağza çevir :: supinasyon ≈ 50°", "Dirseği bük, omuzla ince ayar yap :: dirsek ≈ 120–125°"] },
      { metin: "Dirsek 90°'den fazla bükülmüyor. Kaşığı yine ağza ulaştır.", ayar: { ...dGorev, n: 1, e: 90, p: 50 }, sabit: ["n", "e"], tamam: ulasti, hedef: { s: 60, k: 18 }, cozum: ["Dirseğin veremediği mesafeyi alet kapatır :: sapı ≈ 15–20 cm uzat", "Kolu omuzdan kaldır :: kaşığın ucu ağızda"] },
      { metin: "Masadaki telefona avucun aşağı bakarak uzan.", ayar: { ...dGorev, n: 2, e: 100, p: 30 }, sabit: ["n", "k"], tamam: ulasti, hedef: { s: 37, e: 48, p: -50 }, cozum: ["Uzanmak için dirseği aç :: fleksiyon ≈ 45–50°", "Kolu öne kaldır :: omuz fleksiyonu ≈ 35–40°", "Avucu aşağı çevir :: pronasyon ≈ 50°"] },
    ],
  },
  "kin/tenodez": {
    ayarlar: [
      { ad: "w", etiket: "Bilek ekstansiyonu (− fleksiyon)", ilk: -40, enAz: -70, enCok: 70, adim: 1, birim: "°", oynat: true },
      { ad: "n", etiket: "Nesnenin çapı", ilk: 4, enAz: 1, enCok: 7, adim: 0.5, birim: "cm" },
      { ad: "t", etiket: "Parmak fleksörleri", ilk: 0, secenekler: ["Boyu korunmuş", "Aşırı gerilmiş"] },
    ],
    oku: (d) => { const k = tenodez(d); return [["El açıklığı", k.acik, "cm"], ["Parmak fleksörleri", k.f > 0.6 ? "gergin" : k.f > 0.25 ? "orta" : "gevşek"], ["Nesne", k.tut ? "tutuluyor" : "serbest"]]; },
    gorevler: [
      { metin: "C6 yaralanmada parmaklar istemli bükülmüyor. 4 cm çapındaki şişeyi kavra.", ayar: { w: -40, n: 4, t: 0 }, sabit: ["n", "t"], tamam: (d) => tenodez(d).tut, hedef: { w: 30 }, cozum: ["C6'da bilek ekstansörleri çalışır, bileği kaldır :: bilek ekstansiyonu", "Gerilen fleksörler parmakları pasif büker :: el açıklığı ≤ 4 cm"] },
      { metin: "Şişeyi bırak: el şişeden en az 2 cm fazla açılsın.", ayar: { w: 40, n: 4, t: 0 }, sabit: ["n", "t"], tamam: (d) => !tenodez(d).tut && tenodez(d).acik >= d.n + 2, hedef: { w: -40 }, cozum: ["Bilek ekstansörlerini gevşet, el düşsün :: bilek fleksiyonu", "Fleksörler gevşer, ekstansörler gerilir :: el açılır"] },
      { metin: "2 cm'lik kalemi en az bilek hareketiyle kavra.", ayar: { w: -40, n: 2, t: 0 }, sabit: ["n", "t"], tamam: (d) => tenodez(d).tut && !tenodez({ ...d, w: d.w - 4 }).tut, hedef: { w: 8 }, cozum: ["Nesne inceldikçe el daha çok kapanmalı :: el açıklığı = 2 cm", "Bileği yalnızca bu noktaya kadar kaldır :: fazlası gerekmez"] },
      { metin: "Bilek 40° ekstansiyonda ama kalem düşüyor. Nedenini düzelt.", ayar: { w: 40, n: 2, t: 1 }, sabit: ["w", "n"], tamam: (d) => tenodez(d).tut, hedef: { t: 0 }, cozum: ["Uzamış fleksör bilek kalkınca gerilmez :: parmaklar kapanmaz", "Bilek ve parmakları birlikte ekstansiyona germe :: fleksör boyu korunur"] },
    ],
  },
  "kin/kavrama": {
    ayarlar: [
      { ad: "n", etiket: "Nesne", ilk: 0, secenekler: NESNELER },
      { ad: "k", etiket: "Kavrama", ilk: 0, secenekler: KAVRAMALAR },
      { ad: "c", etiket: "Sap ya da nesne çapı", ilk: 3, enAz: 1, enCok: 9, adim: 0.5, birim: "cm" },
    ],
    oku: (d) => [["Sınıfı", d.k < 3 ? "güç kavraması" : "hassas kavrama"], ["İşe uygun mu?", uygunKavrama(d) ? "uygun" : "uygun değil"], d.k === 0 ? ["Kavrama kuvveti (en büyüğün yüzdesi)", Math.round(kavramaKuvveti(d)), "%"] : ["Öncelik", d.k < 3 ? "kuvvet" : "ince denetim"]],
    gorevler: [
      { metin: "Çekici en güçlü kavrayacağın hâle getir.", ayar: { n: 0, k: 4, c: 1.5 }, sabit: ["n"], gizli: true, tamam: (d) => uygunKavrama(d) && kavramaKuvveti(d) >= 90, hedef: { k: 0, c: 4.5 }, cozum: ["Parmaklar sapı sarar, başparmak kapatır :: silindirik kavrama", "Sap ne ince ne kalın olsun :: çap ≈ 4–5 cm"] },
      { metin: "Anahtarı kilitte çevir.", ayar: { n: 1, k: 0 }, sabit: ["n", "c"], gizli: true, tamam: uygunKavrama, hedef: { k: 3 }, cozum: ["Başparmak yastığı işaret parmağının yan yüzüne basar :: yanal (anahtar) kavrama", "Kuvvetli bir hassas kavramadır :: ince ve yassı nesne"] },
      { metin: "Dolu çantayı uzun süre taşı.", ayar: { n: 4, k: 4 }, sabit: ["n", "c"], gizli: true, tamam: uygunKavrama, hedef: { k: 2 }, cozum: ["Sap bükülü dört parmağa asılır :: kanca kavrama", "Başparmak gerekmez, yükü uzun parmak fleksörleri taşır :: güç kavraması"] },
      { metin: "Kalemle yazı yaz.", ayar: { n: 2, k: 1 }, sabit: ["n", "c"], gizli: true, tamam: uygunKavrama, hedef: { k: 5 }, cozum: ["Başparmak, işaret ve orta parmak kalemi üç yandan tutar :: üç noktalı kavrama", "Hareketi parmak uçları yönetir :: hassas kavrama"] },
      { metin: "Yerdeki iğneyi al.", ayar: { n: 5, k: 3 }, sabit: ["n", "c"], gizli: true, tamam: uygunKavrama, hedef: { k: 4 }, cozum: ["Başparmağın ucu işaret parmağının ucuna değer :: uç uca kavrama", "En küçük nesneler böyle alınır :: hassas kavrama"] },
    ],
  },
  "kin/bel": {
    ayarlar: [
      { ad: "t", etiket: "Gövde eğimi", ilk: 30, enAz: 0, enCok: 90, adim: 1, birim: "°" },
      { ad: "y", etiket: "Yük", ilk: 10, enAz: 0, enCok: 40, adim: 1, birim: "kg" },
      { ad: "u", etiket: "Yükün L5–S1'e uzaklığı", ilk: 40, enAz: 25, enCok: 60, adim: 1, birim: "cm" },
      { ad: "G", etiket: "Vücut kütlesi", ilk: 70, enAz: 45, enCok: 110, adim: 1, birim: "kg" },
    ],
    oku: (d) => { const b = bel(d); return [["Üst gövde momenti", b.Mu, "N·m"], ["Yük momenti", b.My, "N·m"], ["Erektör spina", Math.round(b.F), "N"], ["L5–S1 basısı", Math.round(b.C), "N"]]; },
    gorevler: [
      { metin: "20 kg'lık kutuyu öyle tut ki L5–S1 basısı 3400 N'u aşmasın.", ayar: belAyar({ t: 30, y: 20, u: 60 }), sabit: ["t", "y", "G"], tamam: (d) => bel(d).C <= EYLEM_SINIRI, hedef: { u: 35 }, cozum: ["Yükün momenti uzaklıkla büyür :: M = 196 N · uzaklık", "Kutuyu gövdeye yaklaştır :: uzaklık ≤ 38 cm"] },
      { metin: "Gövde dik, yük 40 cm önde. Erektör spina yaklaşık 1570 N üretsin.", ayar: belAyar({ y: 5 }), sabit: ["t", "u", "G"], gizli: true, tamam: (d) => Math.abs(bel(d).F - 1570) < 40, hedef: { y: 20 }, cozum: ["Kas momentini bul (kol 5 cm) :: M = 1570 · 0,05 = 78,5 N·m", "Yükün ağırlığını bul :: W = 78,5/0,40 = 196 N", "Kütleye çevir :: m = 196/9,81 = 20 kg"] },
      { metin: "10 kg'lık yükün L5–S1 momenti yaklaşık 49 N·m olsun.", ayar: belAyar({ y: 10, u: 25 }), sabit: ["t", "y", "G"], gizli: true, tamam: (d) => Math.abs(bel(d).My - 49) < 1.5, hedef: { u: 50 }, cozum: ["Yükün ağırlığını bul :: W = 10 · 9,81 = 98,1 N", "Moment kolunu bul :: d = 49/98,1 = 0,50 m"] },
      { metin: "Elde yük yokken yalnızca eğilerek erektör spinaya en az 2000 N ürettir.", ayar: belAyar({}), sabit: ["y", "u", "G"], tamam: (d) => bel(d).F >= 2000, hedef: { t: 55 }, cozum: ["Üst gövdenin ağırlığını yaz :: W = 0,678 · 70 · 9,81 ≈ 466 N", "Gereken momenti bul :: M = 2000 · 0,05 = 100 N·m", "Açıyı bul :: sin θ = 100/(466 · 0,28) ≈ 0,77 ⇒ θ ≈ 50°"] },
    ],
  },
  "kin/baston": {
    ayarlar: [
      { ad: "b", etiket: "Baston", ilk: 0, secenekler: ["Yok", "Karşı elde", "Aynı elde"] },
      { ad: "C", etiket: "Bastona verilen kuvvet", ilk: 50, enAz: 0, enCok: 140, adim: 5, birim: "N" },
      { ad: "G", etiket: "Vücut ağırlığı", ilk: 700, enAz: 400, enCok: 1200, adim: 50, birim: "N" },
      { ad: "g", etiket: "Abduktor gücü", ilk: 100, enAz: 20, enCok: 100, adim: 5, birim: "%" },
    ],
    oku: (d) => { const b = baston(d); return [["Abduktor kuvveti", Math.round(b.F), "N"], ["Kalça eklem kuvveti", Math.round(b.J), "N"], ["Pelvis", b.dusme ? `karşı tarafa ${Math.round(b.dusme)}° düştü` : "düz"]]; },
    gorevler: [
      { metin: "Abduktor kuvvetini bastonsuz hâlin yarısına indir.", ayar: { b: 0, C: 0 }, sabit: ["G", "g"], tamam: (d) => baston(d).F <= baston({ ...d, b: 0 }).F / 2, hedef: { b: 1, C: 75 }, cozum: ["Bastonu destek bacağının karşısındaki ele ver :: F · 5 = 587 · 10 − C · 40", "Bastonsuz kuvveti bul :: F = 587 · 10/5 ≈ 1175 N", "Yarısı için bastonu hesapla :: 587 · 5 = 5870 − 40C ⇒ C ≈ 73 N"] },
      { metin: "Abduktor gücü yarıya inmiş. Pelvisi düz tut.", ayar: { b: 0, C: 30, G: 800, g: 50 }, sabit: ["G", "g"], tamam: (d) => baston(d).dusme === 0, hedef: { b: 1, C: 45 }, cozum: ["Zayıf kasın üretebildiğini yaz (sağlam sınır 2,5 × ağırlık) :: F = 0,50 · 2,5 · 800 = 1000 N", "Denge momentini kur :: 1000 · 5 = 671 · 10 − C · 40", "Bastonu hesapla :: C ≈ 43 N, karşı elde"] },
      { metin: "Baston karşı elde. Kalça eklem kuvveti yaklaşık 1000 N olsun.", ayar: { b: 1, C: 0, G: 600 }, sabit: ["b", "G", "g"], gizli: true, tamam: (d) => Math.abs(baston(d).J - 1000) <= 40, hedef: { C: 55 }, cozum: ["Abduktor kuvvetini yaz :: F = 503 · 10/5 − 8C ≈ 1007 − 8C", "Düşey dengeyi kur :: J = F + 503 − C = 1510 − 9C", "Bastonu bul :: 1510 − 9C = 1000 ⇒ C ≈ 57 N"] },
      { metin: "Baston yok. Trendelenburg belirtisini ortaya çıkar.", ayar: { b: 0 }, sabit: ["b", "C", "G"], tamam: (d) => baston(d).dusme > 0, hedef: { g: 60 }, cozum: ["Tek ayakta gereken kuvveti bul :: F = 587 · 10/5 ≈ 1175 N", "Destek tarafındaki kas bunu üretemezse :: pelvis karşı tarafa düşer"] },
    ],
  },
  "kin/denge": {
    ayarlar: [
      { ad: "a", etiket: "Ayak aralığı", ilk: 20, enAz: 10, enCok: 60, adim: 1, birim: "cm" },
      { ad: "t", etiket: "Öne eğilme", ilk: 0, enAz: 0, enCok: 60, adim: 1, birim: "°" },
      { ad: "f", etiket: "Yana eğilme", ilk: 0, enAz: 0, enCok: 30, adim: 1, birim: "°" },
      { ad: "y", etiket: "Elde yük", ilk: 0, enAz: 0, enCok: 20, adim: 1, birim: "kg" },
      { ad: "b", etiket: "Destek", ilk: 0, secenekler: ["Yok", "Baston", "Yürüteç"] },
    ],
    oku: (d) => { const k = denge(d); return [["Ağırlık merkezi", k.pay >= 0 ? "içeride" : "dışarıda"], [k.pay >= 0 ? "Kenara kalan" : "Kenarı aşan", Math.abs(k.pay), "cm"]]; },
    gorevler: [
      { metin: "Yana eğilirken düşüyor. Ayakları açarak kenara en az 5 cm bırak.", ayar: { a: 10, f: 28 }, sabit: ["t", "f", "y", "b"], tamam: (d) => denge(d).pay >= 5, hedef: { a: 26 }, cozum: ["Merkez yana kaydı, yüzeyi o yöne genişlet :: ayak aralığını artır", "Merkez kenardan içeride kalsın :: kenara kalan ≥ 5 cm"] },
      { metin: "10 kg yükle öne eğilmiş. Duruşu değiştirmeden dengesini sağla.", ayar: { a: 20, t: 40, y: 10 }, sabit: ["t", "f", "y"], tamam: (d) => denge(d).pay >= 3, hedef: { b: 2 }, cozum: ["Merkez parmak uçlarını geçti, yanlara açmak yetmez :: yüzey öne uzamalı", "Yürütecin ön ayakları yüzeyi öne taşır :: yürüteç"] },
      { metin: "Düşmeden, ağırlık merkezini desteğin kenarına en çok 1 cm kalana kadar öne taşı.", ayar: { a: 20 }, sabit: ["a", "f", "y", "b"], tamam: (d) => { const p = denge(d).pay; return p >= 0 && p <= 1; }, hedef: { t: 42 }, cozum: ["Öne eğildikçe merkez parmak ucuna yaklaşır :: kenara kalan azalır", "Sınıra gelince dur :: 0 ≤ kenara kalan ≤ 1 cm"] },
    ],
  },
  "kin/yuruyus": {
    ayarlar: [
      { ad: "p", etiket: "Yürüyüş döngüsü", ilk: 0, enAz: 0, enCok: 100, adim: 0.5, birim: "%", oynat: true },
      { ad: "a", etiket: "Adım uzunluğu", ilk: 66, enAz: 46, enCok: 78, adim: 2, birim: "cm" },
      { ad: "k", etiket: "Kadans", ilk: 110, enAz: 60, enCok: 140, adim: 5, birim: "adım/dk" },
    ],
    oku: (d) => [["Faz", faz(d.p)], ["Destek", destek(d.p)], ["Kalça", Math.round(KALCA(d.p)), "°"], ["Diz", Math.round(DIZ(d.p)), "°"], ["Ayak bileği", Math.round(AYAK_BILEGI(d.p)), "°"], ["Hız", hiz(d), "m/s"]],
    gorevler: [
      { metin: "Mavi bacağı orta duruşa getir.", ayar: { p: 0 }, sabit: ["a", "k"], gizli: true, tamam: (d) => faz(d.p) === "Orta duruş", hedef: { p: 22 }, cozum: ["Karşı ayak yerden kalkınca başlar :: %12", "Gövde ayağın önüne geçince biter :: %31"] },
      { metin: "Dizin en çok büküldüğü anı bul.", ayar: { p: 0 }, sabit: ["a", "k"], gizli: true, tamam: (d) => DIZ(d.p) >= 58, hedef: { p: 73 }, cozum: ["Ayak öne geçerken yere takılmamalı :: ilk salınımın sonu", "Diz fleksiyonu burada tepe yapar :: ≈ 60°, döngünün ≈ %73'ü"] },
      { metin: "Mavi bacak itiş yaparken iki ayağın da yerde olduğu anı bul.", ayar: { p: 30 }, sabit: ["a", "k"], gizli: true, tamam: (d) => d.p >= 50 && d.p <= 62, hedef: { p: 56 }, cozum: ["Karşı ayak yarım döngü sonra yere değer :: %50", "Mavi ayak yerden kalkınca çift destek biter :: %62"] },
      { metin: "Adım uzunluğu 60 cm. Hız 1,2 m/s olsun.", ayar: { p: 0, a: 60, k: 80 }, sabit: ["a"], gizli: true, tamam: (d) => Math.abs(hiz(d) - 1.2) < 1e-9, hedef: { k: 120 }, cozum: ["Saniyedeki adımı bul :: 1,2/0,60 = 2 adım/s", "Dakikaya çevir :: 2 · 60 = 120 adım/dk"] },
    ],
  },
};
