import type { Deney } from "../deney";

const yakin = (a: number, b: number, t = 1e-6) => Math.abs(a - b) <= t;
/** Normal dağılımın birikimli olasılığı (Abramowitz–Stegun 7.1.26, hata < 1,5·10⁻⁷) */
export function fi(z: number): number {
  const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
  const e = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return z < 0 ? (1 - e) / 2 : (1 + e) / 2;
}
export const yogunluk = (x: number, m: number, s: number) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
export const zarYolu = (s: number) => (s < 2 || s > 12 ? 0 : 6 - Math.abs(s - 7));
export const ppv = (d: Record<string, number>) => { const g = d.y * d.s, y = (100 - d.y) * (100 - d.o); return (g / (g + y)) * 100; };
export const binom = (n: number, p: number, k: number) => { let c = 1; for (let i = 0; i < k; i++) c = (c * (n - i)) / (i + 1); return c * p ** k * (1 - p) ** (n - k); };
export const Z_GUVEN = [1.645, 1.96, 2.576];
/** Tekrarlanabilir rastgele sayı (mulberry32): aynı ayarda hep aynı benzetim çizilir */
export const rastgele = (tohum: number) => () => { tohum = (tohum + 0x6d2b79f5) | 0; let t = Math.imul(tohum ^ (tohum >>> 15), 1 | tohum); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

const veri = (d: Record<string, number>) => [d.a, d.b, d.c, d.d, d.e];
export const ozet = (d: Record<string, number>) => {
  const v = veri(d).sort((x, y) => x - y), o = v.reduce((t, x) => t + x, 0) / 5;
  return { v, ort: o, med: v[2], s: Math.sqrt(v.reduce((t, x) => t + (x - o) ** 2, 0) / 4) };
};
const pDegeri = (d: Record<string, number>) => (d.y === 0 ? 2 * (1 - fi(Math.abs(d.z))) : 1 - fi(d.z));
export const ALFA = [0.1, 0.05, 0.01];

export const ISTATISTIK: Record<string, Deney> = {
  "ist/veri": {
    ayarlar: ["a", "b", "c", "d", "e"].map((ad, i) => ({ ad, etiket: `x${"₁₂₃₄₅"[i]}`, ilk: [2, 4, 5, 6, 8][i], enAz: 1, enCok: 20, adim: 1 })),
    oku: (d) => { const o = ozet(d); return [["Ortalama", o.ort], ["Medyan", o.med], ["Standart sapma", o.s]]; },
    gorevler: [
      { metin: "Verileri değiştir: ortalama 5, medyan 4 olsun.", tamam: (d) => ozet(d).ort === 5 && ozet(d).med === 4, hedef: { a: 3, b: 4, c: 4, d: 6, e: 8 }, cozum: ["Toplam sabit kalmalı :: 5 · 5 = 25", "Ortadaki değer 4 olsun :: 3, 4, 4, 6, 8"] },
      { metin: "Tek bir değeri değiştirerek ortalamayı 6'nın üstüne çıkar, medyan 5 kalsın.", tamam: (d) => ozet(d).med === 5 && ozet(d).ort > 6 && ["a", "b", "c", "d", "e"].filter((k, i) => d[k] !== [2, 4, 5, 6, 8][i]).length === 1, hedef: { e: 16 }, cozum: ["Uç değer ortalamayı çeker :: (2 + 4 + 5 + 6 + 16)/5 = 6,6", "Medyan sıraya bakar, değişmez :: medyan = 5"] },
      { metin: "Ortalama 6, standart sapma 0 olsun.", tamam: (d) => veri(d).every((x) => x === 6), hedef: { a: 6, b: 6, c: 6, d: 6, e: 6 }, cozum: ["Sapma sıfırsa hiçbir değer ortalamadan ayrılmaz :: x₁ = x₂ = … = 6"] },
    ],
  },
  "ist/zar": {
    ayarlar: [{ ad: "s", etiket: "Toplam", ilk: 4, enAz: 2, enCok: 12, adim: 1 }, { ad: "n", etiket: "Atış sayısı", ilk: 60, enAz: 0, enCok: 1200, adim: 60, oynat: true }],
    oku: (d) => [["Uygun durum", `${zarYolu(d.s)} / 36`], ["Olasılık", zarYolu(d.s) / 36]],
    gorevler: [
      { metin: "İki zar atılıyor. Olasılığı en büyük toplamı bul.", gizli: true, tamam: (d) => d.s === 7, hedef: { s: 7 }, cozum: ["Uygun durumları say :: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1)", "Olasılık :: 6/36 = 1/6"] },
      { metin: "Olasılığı 1/9 olan bir toplam bul.", gizli: true, ayar: { s: 2 }, tamam: (d) => zarYolu(d.s) === 4, hedef: { s: 5 }, cozum: ["36 üzerinden yaz :: 1/9 = 4/36", "4 yolla oluşan toplam :: 5 ya da 9"] },
      { metin: "Olasılığı 1/36 olan bir toplam bul.", gizli: true, tamam: (d) => zarYolu(d.s) === 1, hedef: { s: 12 }, cozum: ["Tek yolla oluşan toplamlar :: 2 = 1 + 1, 12 = 6 + 6"] },
    ],
  },
  "ist/bayes": {
    ayarlar: [
      { ad: "y", etiket: "Yaygınlık", ilk: 1, enAz: 0.5, enCok: 50, adim: 0.5, birim: "%" },
      { ad: "s", etiket: "Duyarlılık", ilk: 95, enAz: 50, enCok: 100, adim: 0.5, birim: "%" }, { ad: "o", etiket: "Özgüllük", ilk: 90, enAz: 50, enCok: 100, adim: 0.5, birim: "%" },
    ],
    oku: (d) => [["1000 kişide gerçek pozitif", (d.y * d.s) / 10], ["1000 kişide yanlış pozitif", ((100 - d.y) * (100 - d.o)) / 10], ["Testi pozitif olan hasta mı?", ppv(d), "%"]],
    gorevler: [
      { metin: "Duyarlılık ve özgüllük %90. Testi pozitif çıkanın hasta olma olasılığı %50 olsun.", ayar: { y: 1, s: 90, o: 90 }, sabit: ["s", "o"], tamam: (d) => yakin(d.y, 10), hedef: { y: 10 }, cozum: ["Gerçek ve yanlış pozitifler eşit olmalı :: 0,90·y = 0,10·(1 − y)", "y'yi bul :: y = 0,10"] },
      { metin: "Yaygınlık %1, duyarlılık %95. Bu olasılık %50'yi geçsin: özgüllük kaç olmalı?", ayar: { y: 1, s: 95, o: 90 }, sabit: ["y", "s"], tamam: (d) => ppv(d) > 50, hedef: { o: 99.5 }, cozum: ["Yanlış pozitif daha az olmalı :: 0,99·(1 − ö) < 0,01·0,95", "Özgüllüğü bul :: 1 − ö < 0,0096 ⇒ ö > %99"] },
      { metin: "Yaygınlık %20, duyarlılık %80. Olasılık tam %80 olsun.", ayar: { y: 20, s: 80, o: 80 }, sabit: ["y", "s"], gizli: true, tamam: (d) => yakin(d.o, 95), hedef: { o: 95 }, cozum: ["Bayes'i yaz :: 0,16/(0,16 + 0,80·x) = 0,80", "x yanlış pozitif oranıdır :: x = 0,05 ⇒ özgüllük %95"] },
    ],
  },
  "ist/binom": {
    ayarlar: [{ ad: "n", etiket: "n", ilk: 10, enAz: 1, enCok: 30, adim: 1 }, { ad: "p", etiket: "p", ilk: 0.3, enAz: 0.05, enCok: 0.95, adim: 0.05 }],
    oku: (d) => [["Ortalama", d.n * d.p], ["Varyans", d.n * d.p * (1 - d.p)], ["P(X = 0)", (1 - d.p) ** d.n]],
    gorevler: [
      { metin: "Ortalaması 6, varyansı 2,4 olan binom dağılımını kur.", gizli: true, ayar: { n: 20, p: 0.5 }, tamam: (d) => d.n === 10 && yakin(d.p, 0.6), hedef: { n: 10, p: 0.6 }, cozum: ["Varyansı ortalamaya böl :: 1 − p = 2,4/6 = 0,4", "p ve n'yi bul :: p = 0,6, n = 6/0,6 = 10"] },
      { metin: "p = 0,3. En az bir başarı olasılığı %95'i geçsin: en küçük n kaç?", ayar: { n: 3, p: 0.3 }, sabit: ["p"], tamam: (d) => d.n === 9, hedef: { n: 9 }, cozum: ["Tersinden git :: 1 − 0,7ⁿ > 0,95 ⇒ 0,7ⁿ < 0,05", "Dene :: 0,7⁸ = 0,058; 0,7⁹ = 0,040"] },
      { metin: "n = 10 iken dağılımı simetrik yap.", ayar: { n: 10, p: 0.2 }, sabit: ["n"], tamam: (d) => yakin(d.p, 0.5), hedef: { p: 0.5 }, cozum: ["Başarı ve başarısızlık eşit olasılıklı olmalı :: p = 1 − p = 0,5"] },
    ],
  },
  "ist/normal": {
    ayarlar: [
      { ad: "s", etiket: "σ", ilk: 10, enAz: 2, enCok: 15, adim: 1 }, { ad: "a", etiket: "a", ilk: 60, enAz: 20, enCok: 100, adim: 0.5 }, { ad: "b", etiket: "b", ilk: 75, enAz: 20, enCok: 100, adim: 0.5 },
    ],
    oku: (d) => [["z(a)", (d.a - 60) / d.s], ["z(b)", (d.b - 60) / d.s], ["P(a < X < b)", Math.max(0, fi((d.b - 60) / d.s) - fi((d.a - 60) / d.s))]],
    gorevler: [
      { metin: "Notların ortalaması 60, σ = 10. Ortadaki %68'i boya.", ayar: { s: 10, a: 60, b: 75 }, sabit: ["s"], tamam: (d) => d.a === 50 && d.b === 70, hedef: { a: 50, b: 70 }, cozum: ["Ortadaki %68, ortalamadan 1 standart sapma içidir :: μ ± σ = 60 ± 10", "Sınırlar :: a = 50, b = 70"] },
      { metin: "En yüksek %2,5'lik dilimi boya (b = 100 kalsın).", ayar: { s: 10, a: 60, b: 100 }, sabit: ["s", "b"], gizli: true, tamam: (d) => yakin(d.a, 79.6, 0.4), hedef: { a: 79.5 }, cozum: ["Tablodan z'yi bul :: P(Z > 1,96) = 0,025", "Nota çevir :: 60 + 1,96·10 = 79,6"] },
      { metin: "50 ile 70 arasında öğrencilerin %95'i olsun: σ kaç?", ayar: { s: 10, a: 50, b: 70 }, sabit: ["a", "b"], gizli: true, tamam: (d) => d.s === 5, hedef: { s: 5 }, cozum: ["%95 için z ≈ 1,96 :: 10/σ = 1,96", "σ'yı bul :: σ ≈ 5,1"] },
    ],
  },
  "ist/mlt": {
    ayarlar: [{ ad: "f", etiket: "Anakütle", ilk: 1, secenekler: ["Düzgün", "Üstel"] }, { ad: "n", etiket: "Örneklem büyüklüğü n", ilk: 1, enAz: 1, enCok: 100, adim: 1 }],
    oku: (d) => [["Anakütlenin σ'sı", 12], ["Ortalamanın standart hatası", 12 / Math.sqrt(d.n)]],
    gorevler: [
      { metin: "σ = 12. Örneklem ortalamasının standart hatası 2 olsun.", gizli: true, ayar: { n: 4 }, tamam: (d) => d.n === 36, hedef: { n: 36 }, cozum: ["Standart hatayı yaz :: 12/√n = 2", "n'yi bul :: √n = 6 ⇒ n = 36"] },
      { metin: "n = 16'daki standart hatayı yarıya indir.", gizli: true, ayar: { n: 16 }, tamam: (d) => d.n === 64, hedef: { n: 64 }, cozum: ["Hata √n ile küçülür :: yarısı için n 4 katına çıkar", "Yeni örneklem :: 4·16 = 64"] },
      { metin: "Çarpık (üstel) anakütlede ortalamaların dağılımı çan eğrisine dönsün.", ayar: { f: 1, n: 1 }, sabit: ["f"], tamam: (d) => d.n >= 30, hedef: { n: 40 }, cozum: ["Merkezi limit teoremi :: n ≥ 30 iken x̄ yaklaşık normaldir"] },
    ],
  },
  "ist/guven": {
    ayarlar: [{ ad: "g", etiket: "Güven", ilk: 1, secenekler: ["%90", "%95", "%99"] }, { ad: "n", etiket: "n", ilk: 25, enAz: 4, enCok: 200, adim: 1 }],
    oku: (d) => [["Hata payı", (Z_GUVEN[d.g] * 10) / Math.sqrt(d.n)], ["Aralığın genişliği", (2 * Z_GUVEN[d.g] * 10) / Math.sqrt(d.n)]],
    gorevler: [
      { metin: "σ = 10, %95 güven. Hata payı 2'yi geçmesin: en küçük n kaç?", ayar: { g: 1, n: 25 }, sabit: ["g"], tamam: (d) => d.n === 97, hedef: { n: 97 }, cozum: ["Hata payını yaz :: 1,96·10/√n ≤ 2", "n'yi bul :: n ≥ 9,8² = 96,04 ⇒ n = 97"] },
      { metin: "n = 25'teki aralığı yarıya daralt.", ayar: { g: 1, n: 25 }, sabit: ["g"], gizli: true, tamam: (d) => d.n === 100, hedef: { n: 100 }, cozum: ["Genişlik 1/√n ile küçülür :: yarısı için n 4 katına çıkar", "Yeni örneklem :: 4·25 = 100"] },
      { metin: "%99 güvenle hata payı 2 olsun: en küçük n kaç?", ayar: { g: 2, n: 97 }, sabit: ["g"], tamam: (d) => d.n === 166, hedef: { n: 166 }, cozum: ["Hata payını yaz :: 2,576·10/√n ≤ 2", "n'yi bul :: n ≥ 12,88² = 165,9 ⇒ n = 166"] },
    ],
  },
  "ist/hipotez": {
    ayarlar: [{ ad: "y", etiket: "Test", ilk: 0, secenekler: ["Çift yönlü", "Sağ yönlü"] }, { ad: "l", etiket: "α", ilk: 1, secenekler: ["0,10", "0,05", "0,01"] }, { ad: "z", etiket: "z", ilk: 1, enAz: -3.5, enCok: 3.5, adim: 0.05 }],
    oku: (d) => [["p-değeri", pDegeri(d)], ["Karar", pDegeri(d) < ALFA[d.l] ? "H₀ reddedilir" : "H₀ reddedilemez"]],
    gorevler: [
      { metin: "Çift yönlü test, α = 0,05. H₀'ı reddettiren en küçük artı z kaç?", ayar: { y: 0, l: 1, z: 1 }, sabit: ["y", "l"], tamam: (d) => yakin(d.z, 2, 0.01), hedef: { z: 2 }, cozum: ["α iki uca bölünür :: 0,05/2 = 0,025", "Kritik değer 1,96; sürgüde onu geçen ilk değer :: z = 2,00"] },
      { metin: "Aynı α ile sağ yönlü testte?", ayar: { y: 1, l: 1, z: 1 }, sabit: ["y", "l"], tamam: (d) => yakin(d.z, 1.65, 0.01), hedef: { z: 1.65 }, cozum: ["α tek uçta kalır :: P(Z > z) = 0,05", "Kritik değer :: z ≈ 1,645"] },
      { metin: "Çift yönlü testte z = 2,30. H₀'ı reddettiren en küçük α'yı seç.", ayar: { y: 0, l: 0, z: 2.3 }, sabit: ["y", "z"], gizli: true, tamam: (d) => d.l === 1, hedef: { l: 1 }, cozum: ["p-değerini bul :: 2·P(Z > 2,30) = 0,0214", "Karşılaştır :: 0,01 < 0,0214 < 0,05"] },
    ],
  },
};
