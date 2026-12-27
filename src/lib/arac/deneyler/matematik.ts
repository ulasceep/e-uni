import type { Deney } from "../deney";

const yakin = (a: number, b: number, t = 1e-6) => Math.abs(a - b) <= t;
type F = (x: number) => number;

/** Matematik deneylerinin fonksiyonları; çizimler de bunları kullanır */
export const TEMEL_F: F[] = [(x) => x * x, Math.abs, Math.sqrt];
export const TUREV_F: [F, F][] = [[(x) => x * x, (x) => 2 * x], [(x) => x ** 3 - 3 * x, (x) => 3 * x * x - 3], [Math.sin, Math.cos]];
export const EPS_F: [F, number][] = [[(x) => 2 * x - 1, 3], [(x) => x * x, 4]];
export const ODT: { f: F; tf: F; a: number; b: number }[] = [{ f: (x) => x * x, tf: (x) => 2 * x, a: 1, b: 5 }, { f: (x) => x ** 3, tf: (x) => 3 * x * x, a: 0, b: 3 }];
export const kutuHacmi = (L: number, x: number) => (2 * x < L ? x * (L - 2 * x) ** 2 : 0);
export const ALAN_F: F[] = [(x) => x + 2, (x) => 2 * x, () => 4];
export const AILE: { f: F; ad: string }[] = [{ f: (x) => x * x, ad: "x² + C" }, { f: Math.sin, ad: "sin x + C" }, { f: Math.exp, ad: "eˣ + C" }];
export const DIZI: { a: F; L: number }[] = [{ a: (n) => (n + 1) / n, L: 1 }, { a: (n) => (n % 2 ? -1 : 1) / n, L: 0 }, { a: (n) => n / (n + 10), L: 1 }];
export const seriKismi = (a: number, r: number, n: number) => { let t = 0, u = a; for (let i = 0; i < n; i++) { t += u; u *= r; } return t; };
const fak = (n: number): number => (n < 2 ? 1 : n * fak(n - 1));
export const TAYLOR: { f: F; k: (n: number) => number }[] = [
  { f: Math.exp, k: (n) => 1 / fak(n) },
  { f: Math.sin, k: (n) => (n % 2 ? (n % 4 === 1 ? 1 : -1) / fak(n) : 0) },
  { f: Math.cos, k: (n) => (n % 2 ? 0 : (n % 4 ? -1 : 1) / fak(n)) },
];
export const taylor = (f: number, n: number, x: number) => { let t = 0; for (let i = 0; i <= n; i++) t += TAYLOR[f].k(i) * x ** i; return t; };
export const KISIT: { y: F; enCok: number; ad: string }[] = [{ y: (x) => 6 - x, enCok: 6, ad: "x + y = 6" }, { y: (x) => (8 - x) / 2, enCok: 8, ad: "x + 2y = 8" }, { y: (x) => 10 - 2 * x, enCok: 5, ad: "2x + y = 10" }];
export const YON: ((x: number, y: number) => number)[] = [(_x, y) => y * (1 - y), (x, y) => x - y];
export const titresimDurumu = (d: { c: number; k: number }) => { const D = d.c * d.c - 4 * d.k; return d.c === 0 ? "Sönümsüz" : D < 0 ? "Az sönümlü" : D === 0 ? "Kritik sönümlü" : "Aşırı sönümlü"; };
/** m = 1, x(0) = 1, x'(0) = 0 */
export const titresim = (c: number, k: number, t: number) => {
  const s = c / 2, q = s * s - k;
  if (Math.abs(q) < 1e-9) return (1 + s * t) * Math.exp(-s * t);
  if (q > 0) { const w = Math.sqrt(q), a = -s + w, b = -s - w; return (a * Math.exp(b * t) - b * Math.exp(a * t)) / (a - b); }
  const w = Math.sqrt(-q);
  return Math.exp(-s * t) * (Math.cos(w * t) + (s / w) * Math.sin(w * t));
};
export const NEWTON: [F, F][] = [[(x) => x * x - 2, (x) => 2 * x], [(x) => x ** 3 - 3 * x + 1, (x) => 3 * x * x - 3]];
export const newton = (f: number, x0: number, n: number) => { const x = [x0]; for (let i = 0; i < n; i++) x.push(x[i] - NEWTON[f][0](x[i]) / NEWTON[f][1](x[i])); return x; };
export const NOKTALAR = [[1, 2], [2, 4], [3, 5], [4, 4], [5, 5]];
export const sse = (a: number, b: number) => NOKTALAR.reduce((t, [x, y]) => t + (y - a - b * x) ** 2, 0);
export const euler = (n: number) => Array.from({ length: n + 1 }, (_, i) => [(2 * i) / n, (1 - 4 / n) ** i]);
export const RIEMANN = [
  { f: (x: number) => x * x, a: 0, b: 2, gercek: 8 / 3, yontem: ["sol", "sag", "orta"] },
  { f: Math.exp, a: 0, b: 1, gercek: Math.E - 1, yontem: ["yamuk", "simpson"] },
] as const;
export function integral(k: number, yontem: number, n: number): number {
  const { f, a, b } = RIEMANN[k], y = RIEMANN[k].yontem[yontem], h = (b - a) / n;
  if (y === "simpson" && n % 2) return NaN;
  let t = 0;
  for (let i = 0; i < n; i++) {
    const x = a + i * h;
    t += y === "sol" ? f(x) : y === "sag" ? f(x + h) : y === "orta" ? f(x + h / 2) : y === "yamuk" ? (f(x) + f(x + h)) / 2 : i % 2 ? 0 : (f(x) + 4 * f(x + h) + f(x + 2 * h)) / 3;
  }
  return t * h;
}
export const OZ = [[2, 1, 1, 2], [4, 1, 2, 3]];
export const HEDEFLER = [[1, 5], [5, 1], [-3, 0]];
const matris = ["a", "b", "c", "d"].map((ad, i) => ({ ad, etiket: ad, ilk: i % 3 ? 0 : 1, enAz: -3, enCok: 3, adim: 0.5 }));
const M = (a: number, b: number, c: number, d: number) => ({ a, b, c, d });
const mEsit = (h: Record<string, number>) => (d: Record<string, number>) => ["a", "b", "c", "d"].every((k) => d[k] === h[k]);
const det = (d: Record<string, number>) => d.a * d.d - d.b * d.c;
const riemannDeneyi = (k: number, secenekler: string[], enCok: number, gorevler: Deney["gorevler"]): Deney => ({
  ayarlar: [{ ad: "y", etiket: "Yöntem", ilk: 0, secenekler }, { ad: "n", etiket: "n", ilk: 4, enAz: 1, enCok, adim: 1 }],
  oku: (d) => { const s = integral(k, d.y, d.n); return Number.isNaN(s) ? [["Toplam", "n çift olmalı"], ["İntegral", RIEMANN[k].gercek]] : [["Toplam", s], ["İntegral", RIEMANN[k].gercek], ["Hata", Math.abs(s - RIEMANN[k].gercek)]]; },
  gorevler,
});

/** 8 bitlik düğmeler: b7…b0 */
export const isaretsiz = (d: Record<string, number>) => [7, 6, 5, 4, 3, 2, 1, 0].reduce((t, i) => t + d[`b${i}`] * 2 ** i, 0);
export const isaretli = (d: Record<string, number>) => { const n = isaretsiz(d); return n > 127 ? n - 256 : n; };
const bitler = (n: number) => Object.fromEntries([7, 6, 5, 4, 3, 2, 1, 0].map((i) => [`b${i}`, ((n + 256) >> i) & 1]));

/** İkili aramada en kötü adım ⌊log₂n⌋ + 1; diğerleri baskın terim */
export const BUYUME = [(n: number) => Math.floor(Math.log2(n)) + 1, (n: number) => n, (n: number) => n * Math.log2(n), (n: number) => n * n, (n: number) => 2 ** n];
export const MATEMATIK: Record<string, Deney> = {
  "dij/bit": {
    cizimde: true,
    ayarlar: [7, 6, 5, 4, 3, 2, 1, 0].map((i) => ({ ad: `b${i}`, etiket: `b${i}`, ilk: 0, secenekler: ["0", "1"] })),
    oku: (d) => [["Onluk", isaretsiz(d)], ["Onaltılık", isaretsiz(d).toString(16).toUpperCase().padStart(2, "0")], ["İkiye tümleyen", isaretli(d)]],
    gorevler: [
      { metin: "Onluk 13'ü yaz.", gizli: true, tamam: (d) => isaretsiz(d) === 13, hedef: bitler(13), cozum: ["2'nin kuvvetlerine ayır :: 13 = 8 + 4 + 1", "O basamakları 1 yap :: 00001101"] },
      { metin: "Onaltılık A5'i yaz.", gizli: true, tamam: (d) => isaretsiz(d) === 165, hedef: bitler(165), cozum: ["Her onaltılık basamak 4 bittir :: A = 1010, 5 = 0101", "Yan yana koy :: 10100101"] },
      { metin: "−5'i ikiye tümleyen olarak yaz.", gizli: true, tamam: (d) => isaretli(d) === -5, hedef: bitler(-5), cozum: ["5'i yaz :: 00000101", "Bitleri ters çevir :: 11111010", "1 ekle :: 11111011"] },
      { metin: "İkiye tümleyende yazılabilen en küçük sayıyı yaz.", gizli: true, tamam: (d) => isaretli(d) === -128, hedef: bitler(-128), cozum: ["En soldaki bitin ağırlığı eksidir :: −2⁷ = −128", "Öteki bitler sayıyı büyütür, 0 kalsın :: 10000000"] },
    ],
  },
  "mat/donusum": {
    ayarlar: [
      { ad: "f", etiket: "f(x)", ilk: 0, secenekler: ["x²", "|x|", "√x"] },
      { ad: "a", etiket: "a", ilk: 1, enAz: -3, enCok: 3, adim: 0.5 }, { ad: "h", etiket: "h", ilk: 0, enAz: -5, enCok: 5, adim: 1 }, { ad: "k", etiket: "k", ilk: 0, enAz: -5, enCok: 5, adim: 1 },
    ],
    oku: () => [["Eğri", "y = a·f(x − h) + k"]],
    gorevler: [
      { metin: "y = (x − 2)² grafiğini çiz.", tamam: (d) => d.f === 0 && d.a === 1 && d.h === 2 && d.k === 0, hedef: { h: 2 }, cozum: ["x yerine x − 2 yazmak grafiği 2 birim sağa kaydırır :: h = 2"] },
      { metin: "Tepe noktası (−1, 3) olan ve aşağı açılan bir parabol çiz.", tamam: (d) => d.f === 0 && d.a < 0 && d.h === -1 && d.k === 3, hedef: { a: -1, h: -1, k: 3 }, cozum: ["Tepe noktası (h, k)'dir :: h = −1, k = 3", "Aşağı açılması için a eksi olur :: a < 0"] },
      { metin: "y = √(x + 4) − 1 grafiğini çiz.", tamam: (d) => d.f === 2 && d.a === 1 && d.h === -4 && d.k === -1, hedef: { f: 2, h: -4, k: -1 }, cozum: ["x + 4 = x − (−4) olduğundan grafik sola kayar :: h = −4", "Dışarıdaki −1 grafiği aşağı indirir :: k = −1"] },
      { metin: "Kesikli grafiği yakala.", kesikli: true, tamam: (d) => d.f === 1 && d.a === 2 && d.h === 1 && d.k === -2, hedef: { f: 1, a: 2, h: 1, k: -2 }, cozum: ["Köşe (1, −2) noktasında :: h = 1, k = −2", "Köşeden 1 birim sağda 2 birim yükseliyor :: a = 2"] },
      { metin: "Bu kez de yakala.", kesikli: true, tamam: (d) => d.f === 0 && d.a === -0.5 && d.h === -2 && d.k === 4, hedef: { a: -0.5, h: -2, k: 4 }, cozum: ["Tepe (−2, 4) noktasında :: h = −2, k = 4", "Tepeden 2 birim sağda 2 birim iniyor :: a·2² = −2 ⇒ a = −0,5"] },
    ],
  },
  "mat/epsilon": {
    ayarlar: [
      { ad: "f", etiket: "f(x)", ilk: 0, secenekler: ["2x − 1", "x²"] },
      { ad: "e", etiket: "ε", ilk: 1, enAz: 0.2, enCok: 2, adim: 0.1 }, { ad: "s", etiket: "δ", ilk: 0.9, enAz: 0.01, enCok: 1.2, adim: 0.01 },
    ],
    oku: (d) => [["x → 2 iken limit", EPS_F[d.f][1]], ["Eğri kutuda mı?", epsilonSigar(d) ? "evet" : "hayır, taşıyor"]],
    gorevler: [
      { metin: "f(x) = 2x − 1, ε = 1. Eğri kutudan taşmayacak en büyük δ'yı bul.", ayar: { f: 0, e: 1, s: 0.9 }, sabit: ["f", "e"], tamam: (d) => yakin(d.s, 0.5, 0.011) && epsilonSigar(d), hedef: { s: 0.5 }, cozum: ["Farkı x − 2 cinsinden yaz :: |(2x − 1) − 3| = 2|x − 2|", "ε'dan küçük olsun :: 2|x − 2| < 1", "δ'yı oku :: δ = ε/2 = 0,5"] },
      { metin: "Aynı fonksiyonda ε = 0,4 için en büyük δ kaç?", ayar: { f: 0, e: 0.4, s: 0.9 }, sabit: ["f", "e"], tamam: (d) => yakin(d.s, 0.2, 0.011) && epsilonSigar(d), hedef: { s: 0.2 }, cozum: ["Aynı bağıntıyı kullan :: δ = ε/2 = 0,2"] },
      { metin: "f(x) = x², ε = 1. En büyük δ'yı bul.", ayar: { f: 1, e: 1, s: 0.9 }, sabit: ["f", "e"], tamam: (d) => d.s >= 0.22 && epsilonSigar(d), hedef: { s: 0.23 }, cozum: ["Eğri kutunun üstünden önce sağda çıkar :: (2 + δ)² = 5", "δ'yı çöz :: δ = √5 − 2 ≈ 0,236"] },
    ],
  },
  "mat/sureklilik": {
    ayarlar: [{ ad: "a", etiket: "a", ilk: 1, enAz: -4, enCok: 4, adim: 0.5 }, { ad: "b", etiket: "b", ilk: -2, enAz: -4, enCok: 4, adim: 0.5 }],
    oku: (d) => [["Soldan limit", 2], ["Sağdan limit", d.a + d.b], ["Soldan eğim", 2], ["Sağdan eğim", d.a]],
    gorevler: [
      { metin: "x < 1 iken f(x) = x² + 1, x ≥ 1 iken f(x) = 3x + b. f'yi x = 1'de sürekli yap.", ayar: { a: 3, b: 2 }, sabit: ["a"], tamam: (d) => d.a + d.b === 2, hedef: { b: -1 }, cozum: ["Soldan limiti bul :: 1² + 1 = 2", "Sağdan limiti buna eşitle :: 3 + b = 2 ⇒ b = −1"] },
      { metin: "a = 1 iken sıçrama 3 birim yukarı olsun.", ayar: { a: 1, b: -2 }, sabit: ["a"], tamam: (d) => d.a + d.b === 5, hedef: { b: 4 }, cozum: ["Sağdan limit 3 birim yukarıda olur :: 2 + 3 = 5", "b'yi çöz :: 1 + b = 5 ⇒ b = 4"] },
      { metin: "f(x) = ax + b parçası öyle olsun ki f hem sürekli hem kırıksız olsun.", ayar: { a: -1, b: 1 }, tamam: (d) => d.a === 2 && d.b === 0, hedef: { a: 2, b: 0 }, cozum: ["Eğimler eşit olmalı: (x² + 1)' = 2x :: a = 2·1 = 2", "Limitler eşit olmalı :: 2 + b = 2 ⇒ b = 0"] },
    ],
  },
  "mat/teget": {
    ayarlar: [
      { ad: "f", etiket: "f(x)", ilk: 0, secenekler: ["x²", "x³ − 3x", "sin x"] },
      { ad: "x", etiket: "x₀", ilk: 1, enAz: -3, enCok: 3, adim: 0.05 }, { ad: "h", etiket: "h", ilk: 1.5, enAz: 0.05, enCok: 2, adim: 0.05 },
    ],
    oku: (d) => { const [f, t] = TUREV_F[d.f]; return [["Kiriş eğimi", (f(d.x + d.h) - f(d.x)) / d.h], ["Teğet eğimi", t(d.x)]]; },
    gorevler: [
      { metin: "f(x) = x², x₀ = 1. Kiriş eğimini teğet eğimine 0,1'den fazla yaklaştır.", ayar: { f: 0, x: 1, h: 1.5 }, sabit: ["f", "x"], tamam: (d) => d.h < 0.099, hedef: { h: 0.05 }, cozum: ["Kiriş eğimini yaz :: ((1 + h)² − 1)/h = 2 + h", "h küçüldükçe fark da küçülür :: (2 + h) − 2 = h < 0,1"] },
      { metin: "f(x) = x³ − 3x eğrisinde teğetin yatay olduğu bir nokta bul.", ayar: { f: 1, x: 2, h: 0.5 }, sabit: ["f"], tamam: (d) => yakin(Math.abs(d.x), 1), hedef: { x: 1 }, cozum: ["Türevi al :: f'(x) = 3x² − 3", "Sıfıra eşitle :: x = ±1"] },
      { metin: "f(x) = x² eğrisinde teğet eğiminin 3 olduğu nokta hangisi?", ayar: { f: 0, x: 0, h: 0.5 }, sabit: ["f"], gizli: true, tamam: (d) => yakin(d.x, 1.5), hedef: { x: 1.5 }, cozum: ["Türevi 3'e eşitle :: 2x = 3", "x'i bul :: x = 1,5"] },
    ],
  },
  "mat/odt": {
    ayarlar: [{ ad: "f", etiket: "f(x)", ilk: 0, secenekler: ["x², [1, 5]", "x³, [0, 3]"] }, { ad: "c", etiket: "c", ilk: 1.5, enAz: 0, enCok: 5, adim: 0.05 }],
    oku: (d) => { const { f, tf, a, b } = ODT[d.f]; return [["Kirişin eğimi", (f(b) - f(a)) / (b - a)], ["f'(c)", tf(d.c)]]; },
    gorevler: [
      { metin: "f(x) = x², [1, 5]. Teğeti kirişe paralel yapan c noktasını bul.", ayar: { f: 0, c: 1.5 }, sabit: ["f"], tamam: (d) => yakin(d.c, 3), hedef: { c: 3 }, cozum: ["Kirişin eğimini bul :: (25 − 1)/(5 − 1) = 6", "Türevi buna eşitle :: 2c = 6 ⇒ c = 3"] },
      { metin: "f(x) = x³, [0, 3]. Aynı c noktasını bul.", ayar: { f: 1, c: 0.5 }, sabit: ["f"], gizli: true, tamam: (d) => yakin(d.c, 1.732, 0.035), hedef: { c: 1.75 }, cozum: ["Kirişin eğimini bul :: (27 − 0)/(3 − 0) = 9", "Türevi buna eşitle :: 3c² = 9 ⇒ c = √3 ≈ 1,73"] },
    ],
  },
  "mat/kutu": {
    ayarlar: [{ ad: "L", etiket: "Karton kenarı", ilk: 12, enAz: 12, enCok: 30, adim: 3, birim: "cm" }, { ad: "x", etiket: "Kesilen kare", ilk: 4, enAz: 0.5, enCok: 10, adim: 0.5, birim: "cm" }],
    oku: (d) => [["Taban", Math.max(0, d.L - 2 * d.x), "cm"], ["Hacim", kutuHacmi(d.L, d.x), "cm³"]],
    gorevler: [
      { metin: "Kenarı 12 cm olan kartonun köşelerinden kare kes, en büyük hacimli açık kutuyu yap.", ayar: { L: 12, x: 4 }, sabit: ["L"], tamam: (d) => d.x === 2, hedef: { x: 2 }, cozum: ["Hacmi x ile yaz :: V = x(12 − 2x)²", "Türevi sıfırla :: V' = (12 − 2x)(12 − 6x) = 0", "Geçerli kökü seç :: x = 2, V = 128"] },
      { metin: "Kenar 18 cm olsun. Hacmi en büyük yapan kesim kaç cm?", ayar: { L: 18, x: 1 }, sabit: ["L"], gizli: true, tamam: (d) => d.x === 3, hedef: { x: 3 }, cozum: ["Türevi sıfırla :: V' = (18 − 2x)(18 − 6x) = 0", "Geçerli kökü seç :: x = 18/6 = 3"] },
      { metin: "Kenar 27 cm için de bul.", ayar: { L: 27, x: 2 }, sabit: ["L"], gizli: true, tamam: (d) => d.x === 4.5, hedef: { x: 4.5 }, cozum: ["Örüntüyü gör: en iyi kesim kenarın altıda biri :: x = L/6 = 27/6 = 4,5"] },
    ],
  },
  "mat/riemann": riemannDeneyi(0, ["Sol", "Sağ", "Orta"], 60, [
    { metin: "[0, 2] aralığında x² için toplam, integralden büyük kalsın ve hata 0,3'ün altına insin.", ayar: { y: 0, n: 4 }, tamam: (d) => { const s = integral(0, d.y, d.n) - 8 / 3; return s > 0 && s < 0.3; }, hedef: { y: 1, n: 16 }, cozum: ["x² artan olduğundan sağ uçlar üstte kalır :: sağ toplam > ∫x² dx", "Hata yaklaşık 4/n'dir :: 4/n < 0,3 ⇒ n ≥ 14"] },
    { metin: "n = 4 iken en doğru sonucu veren yöntemi seç.", ayar: { y: 0, n: 4 }, sabit: ["n"], gizli: true, tamam: (d) => d.y === 2, hedef: { y: 2 }, cozum: ["Orta noktada fazla ve eksik alanlar birbirini götürür :: hata ≈ 0,04"] },
    { metin: "Sol toplamla hatayı 0,1'in altına indiren en küçük n kaç?", ayar: { y: 0, n: 4 }, sabit: ["y"], tamam: (d) => d.n === 40, hedef: { n: 40 }, cozum: ["Sol toplamın hatasını yaz :: 4/n − 4/(3n²) < 0,1", "Deneyerek bul :: n = 39 için 0,102; n = 40 için 0,099"] },
  ]),
  "say/yamuk": riemannDeneyi(1, ["Yamuk", "Simpson 1/3"], 20, [
    { metin: "[0, 1] aralığında eˣ için yamuk kuralıyla hatayı 0,001'in altına indiren en küçük n'yi bul.", ayar: { y: 0, n: 4 }, sabit: ["y"], tamam: (d) => d.n === 12, hedef: { n: 12 }, cozum: ["Yamuk hatası h² ile azalır :: E ≈ (e − 1)/(12n²)", "0,001'den küçük olsun :: n² > 143,2 ⇒ n = 12"] },
    { metin: "Aynı doğruluğa Simpson kuralıyla kaç aralıkta ulaşırsın?", ayar: { y: 1, n: 8 }, sabit: ["y"], tamam: (d) => d.n === 2, hedef: { n: 2 }, cozum: ["Simpson hatası h⁴ ile azalır :: n = 2 için E ≈ 0,0006"] },
  ]),
  "mat/aile": {
    ayarlar: [{ ad: "f", etiket: "F'(x)", ilk: 0, secenekler: ["2x", "cos x", "eˣ"] }, { ad: "C", etiket: "C", ilk: 0, enAz: -4, enCok: 4, adim: 0.5 }],
    oku: (d) => [["F(x)", AILE[d.f].ad], ["F(0)", AILE[d.f].f(0) + d.C], ["F(1)", AILE[d.f].f(1) + d.C]],
    gorevler: [
      { metin: "F'(x) = 2x ve F(1) = 3 olan eğriyi seç.", ayar: { f: 0, C: 0 }, sabit: ["f"], tamam: (d) => d.C === 2, hedef: { C: 2 }, cozum: ["İntegral al :: F(x) = x² + C", "Koşulu yaz :: 1 + C = 3 ⇒ C = 2"] },
      { metin: "F'(x) = cos x ve F(0) = −1 olan eğriyi seç.", ayar: { f: 1, C: 1 }, sabit: ["f"], gizli: true, tamam: (d) => d.C === -1, hedef: { C: -1 }, cozum: ["İntegral al :: F(x) = sin x + C", "Koşulu yaz :: 0 + C = −1 ⇒ C = −1"] },
      { metin: "F'(x) = eˣ ve F(0) = 3 olan eğriyi seç.", ayar: { f: 2, C: 0 }, sabit: ["f"], gizli: true, tamam: (d) => d.C === 2, hedef: { C: 2 }, cozum: ["İntegral al :: F(x) = eˣ + C", "e⁰ = 1 olduğunu unutma :: 1 + C = 3 ⇒ C = 2"] },
    ],
  },
  "mat/alan": {
    ayarlar: [{ ad: "g", etiket: "Üst eğri", ilk: 0, secenekler: ["y = x + 2", "y = 2x", "y = 4"] }, { ad: "a", etiket: "Alt sınır", ilk: 0, enAz: -3, enCok: 3, adim: 0.5 }, { ad: "b", etiket: "Üst sınır", ilk: 1, enAz: -3, enCok: 3, adim: 0.5 }],
    oku: (d) => { const F = [(x: number) => x * x / 2 + 2 * x, (x: number) => x * x, (x: number) => 4 * x][d.g]; return [["Üst eğri ile x² arasındaki alan", F(d.b) - F(d.a) - (d.b ** 3 - d.a ** 3) / 3]]; },
    gorevler: [
      { metin: "y = x² ile y = x + 2 arasında kalan bölgeyi tam kapla.", ayar: { g: 0, a: 0, b: 1 }, sabit: ["g"], tamam: (d) => d.a === -1 && d.b === 2, hedef: { a: -1, b: 2 }, cozum: ["Kesişimi bul :: x² = x + 2 ⇒ x = −1, x = 2", "Alanı hesapla :: ∫(x + 2 − x²) dx = 9/2"] },
      { metin: "y = x² ile y = 2x arasındaki bölgeyi kapla.", ayar: { g: 1, a: -1, b: 1 }, sabit: ["g"], gizli: true, tamam: (d) => d.a === 0 && d.b === 2, hedef: { a: 0, b: 2 }, cozum: ["Kesişimi bul :: x² = 2x ⇒ x = 0, x = 2", "Alanı hesapla :: ∫(2x − x²) dx = 4/3"] },
      { metin: "y = x² ile y = 4 arasındaki bölgeyi kapla.", ayar: { g: 2, a: 0, b: 1 }, sabit: ["g"], gizli: true, tamam: (d) => d.a === -2 && d.b === 2, hedef: { a: -2, b: 2 }, cozum: ["Kesişimi bul :: x² = 4 ⇒ x = −2, x = 2", "Alanı hesapla :: ∫(4 − x²) dx = 32/3"] },
    ],
  },
  "mat2/dizi": {
    ayarlar: [{ ad: "a", etiket: "Dizi", ilk: 0, secenekler: ["(n + 1)/n", "(−1)ⁿ/n", "n/(n + 10)"] }, { ad: "e", etiket: "ε", ilk: 0.1, enAz: 0.05, enCok: 0.5, adim: 0.05 }, { ad: "N", etiket: "N", ilk: 3, enAz: 1, enCok: 40, adim: 1 }],
    oku: (d) => [["Limit", DIZI[d.a].L], ["n > N olup banttan taşan", diziTasan(d)]],
    gorevler: [
      { metin: "n > N olan bütün terimler banda girsin. En küçük N kaç?", ayar: { a: 0, e: 0.1, N: 3 }, sabit: ["a", "e"], tamam: (d) => d.N === 10, hedef: { N: 10 }, cozum: ["Limite uzaklığı yaz :: |(n + 1)/n − 1| = 1/n", "ε'dan küçük olsun :: 1/n < 0,1 ⇒ n > 10", "En küçük N :: N = 10"] },
      { metin: "(−1)ⁿ/n dizisi ve ε = 0,2 için en küçük N kaç?", ayar: { a: 1, e: 0.2, N: 1 }, sabit: ["a", "e"], tamam: (d) => d.N === 5, hedef: { N: 5 }, cozum: ["İşaret uzaklığı değiştirmez :: |(−1)ⁿ/n − 0| = 1/n", "ε'dan küçük olsun :: 1/n < 0,2 ⇒ n > 5"] },
      { metin: "n/(n + 10) dizisi ve ε = 0,25 için en küçük N kaç?", ayar: { a: 2, e: 0.25, N: 5 }, sabit: ["a", "e"], tamam: (d) => d.N === 30, hedef: { N: 30 }, cozum: ["Limite uzaklığı yaz :: |n/(n + 10) − 1| = 10/(n + 10)", "ε'dan küçük olsun :: 10/(n + 10) < 0,25 ⇒ n > 30"] },
    ],
  },
  "mat2/seri": {
    ayarlar: [{ ad: "a", etiket: "İlk terim", ilk: 1, enAz: 1, enCok: 5, adim: 1 }, { ad: "r", etiket: "r", ilk: 0.8, enAz: -1.2, enCok: 1.2, adim: 0.05 }, { ad: "n", etiket: "Terim sayısı", ilk: 12, enAz: 1, enCok: 30, adim: 1 }],
    oku: (d) => [["Kısmi toplam", seriKismi(d.a, d.r, d.n)], ["Seri toplamı", Math.abs(d.r) < 0.999 ? d.a / (1 - d.r) : "yok, ıraksak"]],
    gorevler: [
      { metin: "İlk terimi 1 olan geometrik serinin toplamı 2 olsun.", ayar: { a: 1, r: 0.8 }, sabit: ["a"], tamam: (d) => yakin(d.r, 0.5), hedef: { r: 0.5 }, cozum: ["Toplam formülünü yaz :: 1/(1 − r) = 2", "r'yi çöz :: r = 1/2"] },
      { metin: "İlk terim 3, toplam 2 olsun.", ayar: { a: 3, r: 0.4 }, sabit: ["a"], gizli: true, tamam: (d) => yakin(d.r, -0.5), hedef: { r: -0.5 }, cozum: ["Toplam formülünü yaz :: 3/(1 − r) = 2", "r'yi çöz :: 1 − r = 1,5 ⇒ r = −0,5"] },
      { metin: "İlk terim 2, toplam 8 olsun.", ayar: { a: 2, r: 0.2 }, sabit: ["a"], gizli: true, tamam: (d) => yakin(d.r, 0.75), hedef: { r: 0.75 }, cozum: ["Toplam formülünü yaz :: 2/(1 − r) = 8", "r'yi çöz :: r = 3/4"] },
    ],
  },
  "mat2/taylor": {
    ayarlar: [{ ad: "f", etiket: "f(x)", ilk: 0, secenekler: ["eˣ", "sin x", "cos x"] }, { ad: "n", etiket: "Derece", ilk: 1, enAz: 0, enCok: 12, adim: 1 }, { ad: "x", etiket: "x", ilk: 1, enAz: 0, enCok: 5, adim: 0.5 }],
    oku: (d) => [["f(x)", TAYLOR[d.f].f(d.x)], ["Polinom", taylor(d.f, d.n, d.x)], ["Hata", Math.abs(TAYLOR[d.f].f(d.x) - taylor(d.f, d.n, d.x))]],
    gorevler: [
      { metin: "e sayısını (x = 1) 0,01'den küçük hatayla veren en küçük derece kaç?", ayar: { f: 0, n: 1, x: 1 }, sabit: ["f", "x"], tamam: (d) => d.n === 4, hedef: { n: 4 }, cozum: ["Terimleri topla :: 1 + 1 + 1/2 + 1/6 + 1/24 = 2,7083", "Hatayı bul :: e − 2,7083 ≈ 0,00995 < 0,01"] },
      { metin: "sin 3 için hatayı 0,01'in altına indiren en küçük derece kaç?", ayar: { f: 1, n: 3, x: 3 }, sabit: ["f", "x"], tamam: (d) => d.n === 9, hedef: { n: 9 }, cozum: ["Alterne seride hata ilk atılan terimden küçüktür :: 3¹¹/11! ≈ 0,0044", "Bir önceki derece yetmez :: 3⁹/9! ≈ 0,054"] },
      { metin: "cos 2 için aynısını yap.", ayar: { f: 2, n: 2, x: 2 }, sabit: ["f", "x"], tamam: (d) => d.n === 6, hedef: { n: 6 }, cozum: ["Atılan ilk terime bak :: 2⁸/8! ≈ 0,0063 < 0,01", "Son alınan terimin derecesi :: n = 6"] },
    ],
  },
  "mat2/kutupsal": {
    ayarlar: [{ ad: "a", etiket: "a", ilk: 2, enAz: 0, enCok: 4, adim: 0.5 }, { ad: "b", etiket: "b", ilk: 1, enAz: 0, enCok: 4, adim: 0.5 }, { ad: "k", etiket: "k", ilk: 1, enAz: 1, enCok: 6, adim: 1 }],
    oku: () => [["Eğri", "r = a + b·cos(kθ)"]],
    gorevler: [
      { metin: "Yarıçapı 3 olan bir çember çiz.", tamam: (d) => d.a === 3 && d.b === 0, hedef: { a: 3, b: 0 }, cozum: ["r açıya bağlı olmamalı :: b = 0", "Sabit r yarıçaptır :: r = 3"] },
      { metin: "Bir kardioid (kalp eğrisi) çiz.", tamam: (d) => d.a === d.b && d.a > 0 && d.k === 1, hedef: { a: 2, b: 2, k: 1 }, cozum: ["Eğri merkeze tek noktada değmeli :: θ = π iken r = a − b = 0", "Demek ki :: a = b, k = 1"] },
      { metin: "4 yapraklı gül çiz.", tamam: (d) => d.a === 0 && d.b > 0 && d.k === 2, hedef: { a: 0, b: 3, k: 2 }, cozum: ["Gül eğrisi merkezden geçer :: a = 0", "k çift ise yaprak sayısı 2k'dir :: 2k = 4 ⇒ k = 2"] },
      { metin: "3 yapraklı gül çiz.", tamam: (d) => d.a === 0 && d.b > 0 && d.k === 3, hedef: { a: 0, b: 3, k: 3 }, cozum: ["k tek ise yaprak sayısı k'dir :: k = 3"] },
    ],
  },
  "mat2/gradyan": {
    ayarlar: [{ ad: "x", etiket: "x", ilk: 2, enAz: -2, enCok: 2, adim: 0.5 }, { ad: "y", etiket: "y", ilk: 1, enAz: -2, enCok: 2, adim: 0.5 }, { ad: "t", etiket: "Yön açısı", ilk: 90, enAz: 0, enCok: 355, adim: 5, birim: "°" }],
    oku: (d) => [["∇f", `(${2 * d.x}, ${4 * d.y})`.replace(/-/g, "−")], ["|∇f|", Math.hypot(2 * d.x, 4 * d.y)], ["Yönlü türev", yonluTurev(d)]],
    gorevler: [
      { metin: "f(x, y) = x² + 2y². (2, 1) noktasında en hızlı artış yönünü bul.", ayar: { x: 2, y: 1, t: 90 }, sabit: ["x", "y"], tamam: (d) => d.t === 45, hedef: { t: 45 }, cozum: ["Gradyanı hesapla :: ∇f = (2x, 4y) = (4, 4)", "En hızlı artış gradyan yönündedir :: tan θ = 4/4 ⇒ θ = 45°"] },
      { metin: "Aynı noktada f'nin değişmediği bir yön bul.", ayar: { x: 2, y: 1, t: 45 }, sabit: ["x", "y"], tamam: (d) => d.t === 135 || d.t === 315, hedef: { t: 135 }, cozum: ["Yönlü türev sıfır olmalı :: ∇f · u = 0", "Gradyana dik yön, seviye eğrisine teğettir :: θ = 45° ± 90°"] },
      { metin: "(−2, 1) noktasında en hızlı azalış yönünü bul.", ayar: { x: -2, y: 1, t: 90 }, sabit: ["x", "y"], gizli: true, tamam: (d) => d.t === 315, hedef: { t: 315 }, cozum: ["Gradyanı hesapla :: ∇f = (−4, 4)", "En hızlı azalış ters yöndedir :: −∇f = (4, −4) ⇒ θ = 315°"] },
      { metin: "(2, 1) noktasında yönlü türevi 4 yapan bir yön bul.", ayar: { x: 2, y: 1, t: 45 }, sabit: ["x", "y"], gizli: true, tamam: (d) => d.t === 0 || d.t === 90, hedef: { t: 0 }, cozum: ["Yönlü türevi yaz :: 4 cos θ + 4 sin θ = 4", "Eksen yönleri bunu sağlar :: θ = 0° ya da θ = 90°"] },
    ],
  },
  "mat2/lagrange": {
    ayarlar: [{ ad: "g", etiket: "Kısıt", ilk: 0, secenekler: KISIT.map((k) => k.ad) }, { ad: "x", etiket: "x", ilk: 1, enAz: 0, enCok: 8, adim: 0.5 }],
    oku: (d) => { const { x, y } = kisitNoktasi(d); return [["y", y], ["f = xy", x * y]]; },
    gorevler: [
      { metin: "x + y = 6 iken xy'yi en büyük yap.", ayar: { g: 0, x: 1 }, sabit: ["g"], tamam: (d) => d.x === 3, hedef: { x: 3 }, cozum: ["Gradyanlar paralel olmalı :: (y, x) = λ(1, 1) ⇒ x = y", "Kısıta koy :: x = y = 3, f = 9"] },
      { metin: "x + 2y = 8 iken xy'yi en büyük yap.", ayar: { g: 1, x: 1 }, sabit: ["g"], gizli: true, tamam: (d) => d.x === 4, hedef: { x: 4 }, cozum: ["Gradyanlar paralel olmalı :: (y, x) = λ(1, 2) ⇒ x = 2y", "Kısıta koy :: 4y = 8 ⇒ y = 2, x = 4"] },
      { metin: "2x + y = 10 iken xy'yi en büyük yap.", ayar: { g: 2, x: 1 }, sabit: ["g"], gizli: true, tamam: (d) => d.x === 2.5, hedef: { x: 2.5 }, cozum: ["Gradyanlar paralel olmalı :: (y, x) = λ(2, 1) ⇒ y = 2x", "Kısıta koy :: 4x = 10 ⇒ x = 2,5"] },
    ],
  },
  "dif/yon": {
    ayarlar: [{ ad: "f", etiket: "y'", ilk: 0, secenekler: ["y(1 − y)", "x − y"] }, { ad: "y", etiket: "y(0)", ilk: 0.5, enAz: -1.5, enCok: 2.5, adim: 0.25 }],
    oku: (d) => [["Başlangıç eğimi", YON[d.f](0, d.y)]],
    gorevler: [
      { metin: "y' = y(1 − y). Çözüm hiç değişmesin.", ayar: { f: 0, y: 0.5 }, sabit: ["f"], tamam: (d) => d.y === 0 || d.y === 1, hedef: { y: 1 }, cozum: ["Sabit çözümde eğim sıfırdır :: y(1 − y) = 0", "Denge çözümleri :: y = 0 ve y = 1"] },
      { metin: "Çözüm 1'e yukarıdan yaklaşsın.", ayar: { f: 0, y: 0.5 }, sabit: ["f"], tamam: (d) => d.y > 1, hedef: { y: 2 }, cozum: ["y > 1 iken eğim eksidir, çözüm iner :: y(1 − y) < 0"] },
      { metin: "y' = x − y. Çözüm tam bir doğru olsun.", ayar: { f: 1, y: 1 }, sabit: ["f"], tamam: (d) => d.y === -1, hedef: { y: -1 }, cozum: ["Doğruyu dene: y = x + b, y' = 1 :: 1 = x − (x + b)", "b'yi bul :: b = −1 ⇒ y = x − 1"] },
    ],
  },
  "dif/soguma": {
    ayarlar: [{ ad: "k", etiket: "k", ilk: 0.03, enAz: 0.01, enCok: 0.2, adim: 0.01, birim: "dk⁻¹" }, { ad: "t", etiket: "Süre", ilk: 10, enAz: 0, enCok: 60, adim: 1, birim: "dk", oynat: true }],
    oku: (d) => [["Sıcaklık", 20 + 70 * Math.exp(-d.k * d.t), "°C"]],
    gorevler: [
      { metin: "20 °C'lik odada 90 °C'lik çay 10 dakikada 55 °C'ye insin. k kaç?", ayar: { k: 0.03, t: 10 }, sabit: ["t"], tamam: (d) => yakin(d.k, 0.07), hedef: { k: 0.07 }, cozum: ["Çözümü yaz :: T = 20 + 70e^{−kt}", "Verileri koy :: 35 = 70e^{−10k}", "k'yi çöz :: k = ln 2/10 ≈ 0,07"] },
      { metin: "k = 0,05 iken çay kaç dakikada 40 °C'ye iner?", ayar: { k: 0.05, t: 5 }, sabit: ["k"], gizli: true, tamam: (d) => yakin(d.t, 25.06, 0.6), hedef: { t: 25 }, cozum: ["Denklemi kur :: 20 = 70e^{−0,05t}", "t'yi çöz :: t = ln(3,5)/0,05 ≈ 25"] },
    ],
  },
  "dif/titresim": {
    ayarlar: [{ ad: "c", etiket: "Sönüm c", ilk: 1, enAz: 0, enCok: 12, adim: 0.5 }, { ad: "k", etiket: "Yay k", ilk: 9, enAz: 1, enCok: 16, adim: 1 }],
    oku: (d) => [["c² − 4mk", d.c * d.c - 4 * d.k], ["Durum", titresimDurumu(d as { c: number; k: number })]],
    gorevler: [
      { metin: "x'' + cx' + 9x = 0 denkleminde kritik sönümü sağlayan c kaç?", ayar: { c: 1, k: 9 }, sabit: ["k"], gizli: true, tamam: (d) => d.c === 6, hedef: { c: 6 }, cozum: ["Karakteristik denklemin diskriminantı sıfır olmalı :: c² − 4·9 = 0", "c'yi bul :: c = 6"] },
      { metin: "k = 4 iken sistem salınarak sönsün.", ayar: { c: 6, k: 4 }, sabit: ["k"], tamam: (d) => d.c > 0 && d.c < 4, hedef: { c: 1 }, cozum: ["Kökler karmaşık olmalı :: c² − 16 < 0", "Sönüm de olmalı :: 0 < c < 4"] },
      { metin: "c = 8 iken k'yi değiştirerek kritik sönüme getir.", ayar: { c: 8, k: 4 }, sabit: ["c"], gizli: true, tamam: (d) => d.k === 16, hedef: { k: 16 }, cozum: ["Diskriminantı sıfırla :: 64 − 4k = 0", "k'yi bul :: k = 16"] },
    ],
  },
  "say/newton": {
    ayarlar: [{ ad: "f", etiket: "f(x)", ilk: 0, secenekler: ["x² − 2", "x³ − 3x + 1"] }, { ad: "x", etiket: "x₀", ilk: 3, enAz: -3, enCok: 3, adim: 0.25 }, { ad: "n", etiket: "Adım", ilk: 1, enAz: 0, enCok: 6, adim: 1 }],
    oku: (d) => { const x = newton(d.f, d.x, d.n).at(-1)!; return Number.isFinite(x) ? [["xₙ", x], ["f(xₙ)", NEWTON[d.f][0](x)]] : [["xₙ", "yok: teğet yatay"]]; },
    gorevler: [
      { metin: "x₀ = 3'ten başla. |f(xₙ)| < 0,001 olması için en az kaç adım gerekir?", ayar: { f: 0, x: 3, n: 1 }, sabit: ["f", "x"], tamam: (d) => d.n === 4, hedef: { n: 4 }, cozum: ["İterasyonu yaz :: xₙ₊₁ = xₙ − (xₙ² − 2)/(2xₙ)", "Sırayla hesapla :: 3; 1,8333; 1,4621; 1,4150; 1,4142"] },
      { metin: "Yöntemin çalışmadığı başlangıç noktasını bul.", ayar: { f: 0, x: 3, n: 1 }, sabit: ["f"], tamam: (d) => d.x === 0, hedef: { x: 0 }, cozum: ["Teğet yatay olursa eksene değmez :: f'(x₀) = 2x₀ = 0 ⇒ x₀ = 0"] },
      { metin: "x³ − 3x + 1 için de çalışmadığı bir başlangıç bul.", ayar: { f: 1, x: 2, n: 1 }, sabit: ["f"], tamam: (d) => Math.abs(d.x) === 1, hedef: { x: 1 }, cozum: ["Türevi sıfırla :: 3x² − 3 = 0 ⇒ x = ±1"] },
      { metin: "x² − 2'nin eksi köküne ulaş.", ayar: { f: 0, x: 3, n: 1 }, sabit: ["f"], tamam: (d) => d.x < 0 && yakin(newton(0, d.x, d.n).at(-1)!, -Math.SQRT2, 0.001), hedef: { x: -1.5, n: 4 }, cozum: ["Başlangıç hangi köke yakınsa oraya gider :: x₀ < 0 ⇒ xₙ → −√2"] },
    ],
  },
  "say/regresyon": {
    ayarlar: [{ ad: "a", etiket: "Kesişim a", ilk: 0, enAz: 0, enCok: 5, adim: 0.1 }, { ad: "b", etiket: "Eğim b", ilk: 0, enAz: -1, enCok: 2, adim: 0.1 }],
    oku: (d) => [["Hata kareleri toplamı", sse(d.a, d.b)]],
    gorevler: [
      { metin: "Doğruyu noktalara oturt: hata kareleri toplamı 2,5'in altına insin.", ayar: { a: 0, b: 0 }, tamam: (d) => sse(d.a, d.b) < 2.5, hedef: { a: 2.2, b: 0.6 }, cozum: ["Eğimi bul :: b = Σ(x − x̄)(y − ȳ)/Σ(x − x̄)² = 6/10 = 0,6", "Doğru ortalama noktadan geçer :: a = 4 − 0,6·3 = 2,2"] },
      { metin: "b = 1 olsun. Bu eğim için en iyi a kaç?", ayar: { a: 3, b: 1 }, sabit: ["b"], gizli: true, tamam: (d) => yakin(d.a, 1), hedef: { a: 1 }, cozum: ["Doğru ortalama noktadan (3, 4) geçmeli :: a = 4 − 1·3 = 1"] },
    ],
  },
  "say/euler": {
    ayarlar: [{ ad: "n", etiket: "Adım sayısı", ilk: 8, enAz: 2, enCok: 40, adim: 1 }],
    oku: (d) => [["h", 2 / d.n], ["En büyük hata", eulerHatasi(d.n)]],
    gorevler: [
      { metin: "y' = −2y, y(0) = 1. En büyük hatayı 0,05'in altına indir.", tamam: (d) => eulerHatasi(d.n) < 0.05, hedef: { n: 20 }, cozum: ["Euler'in hatası h ile orantılıdır :: h yarıya inince hata da yarıya iner", "Bu denklemde yeterli adım :: n ≥ 17"] },
      { metin: "Adımı öyle seç ki hesap eksi değerlere düşüp zıplasın.", tamam: (d) => d.n < 4, hedef: { n: 3 }, cozum: ["Her adımda çarpan :: yₙ₊₁ = (1 − 2h)yₙ", "Çarpan eksi olunca işaret değişir :: 1 − 2h < 0 ⇒ h > 0,5"] },
    ],
  },
  "lin/dogrular": {
    ayarlar: [{ ad: "a", etiket: "a", ilk: -1, enAz: -4, enCok: 6, adim: 1 }, { ad: "c", etiket: "c", ilk: 4, enAz: -4, enCok: 12, adim: 1 }],
    oku: (d) => [["Çözüm", d.a !== 2 ? `(${dogruKesisim(d).map((x) => String(Math.round(x * 100) / 100).replace(".", ",").replace("-", "−")).join("; ")})` : d.c === 8 ? "sonsuz çoklukta" : "yok"]],
    gorevler: [
      { metin: "x + 2y = 4 ve ax + 4y = c sisteminin çözümü olmasın.", tamam: (d) => d.a === 2 && d.c !== 8, hedef: { a: 2, c: 4 }, cozum: ["Doğrular paralel olmalı :: a/1 = 4/2 ⇒ a = 2", "Ama çakışmamalı :: c ≠ 2·4 = 8"] },
      { metin: "Sonsuz çoklukta çözüm olsun.", tamam: (d) => d.a === 2 && d.c === 8, hedef: { a: 2, c: 8 }, cozum: ["İkinci denklem birincinin 2 katı olmalı :: 2x + 4y = 8"] },
      { metin: "Tek çözüm (2, 1) olsun.", gizli: true, tamam: (d) => d.a !== 2 && 2 * d.a + 4 === d.c, hedef: { a: 1, c: 6 }, cozum: ["Noktayı ikinci denkleme koy :: 2a + 4 = c", "a = 2 dışında bir a seç :: a = 1, c = 6"] },
    ],
  },
  "lin/determinant": {
    ayarlar: matris,
    oku: (d) => [["det A", det(d)], ["Alan", Math.abs(det(d)), "br²"]],
    gorevler: [
      { metin: "Birim karenin görüntüsünün alanı 6 olsun.", tamam: (d) => yakin(Math.abs(det(d)), 6), hedef: M(3, 0, 0, 2), cozum: ["Alan determinantın mutlak değeridir :: |ad − bc| = 6", "Köşegen matris en kolayıdır :: a = 3, d = 2, b = c = 0"] },
      { metin: "Kare bir doğru parçasına insin.", tamam: (d) => det(d) === 0 && [d.a, d.b, d.c, d.d].some((x) => x !== 0), hedef: M(1, 2, 0.5, 1), cozum: ["Sütunlar aynı doğrultuda olmalı :: ad − bc = 0", "İkinci sütun birincinin 2 katı :: (1; 0,5) ve (2; 1)"] },
      { metin: "Alan 1 kalsın ama yön ters dönsün.", tamam: (d) => yakin(det(d), -1), hedef: M(1, 0, 0, -1), cozum: ["Yön ters dönünce determinant eksi olur :: det A = −1"] },
    ],
  },
  "lin/donusum": {
    ayarlar: matris,
    oku: (d) => [["det A", det(d)]],
    gorevler: [
      { metin: "x eksenine göre yansıtan matrisi kur.", tamam: mEsit(M(1, 0, 0, -1)), hedef: M(1, 0, 0, -1), cozum: ["e₁ yerinde kalır, birinci sütun :: T(1, 0) = (1, 0)", "e₂ aşağı iner, ikinci sütun :: T(0, 1) = (0, −1)"] },
      { metin: "Saatin tersi yönünde 90° döndüren matrisi kur.", tamam: mEsit(M(0, -1, 1, 0)), hedef: M(0, -1, 1, 0), cozum: ["Birinci sütun :: T(1, 0) = (0, 1)", "İkinci sütun :: T(0, 1) = (−1, 0)"] },
      { metin: "y = x doğrusuna göre yansıtan matrisi kur.", tamam: mEsit(M(0, 1, 1, 0)), hedef: M(0, 1, 1, 0), cozum: ["Koordinatlar yer değiştirir :: T(x, y) = (y, x)"] },
      { metin: "Yüksekliği koruyup üst kenarı 2 birim sağa kaydıran matrisi kur.", tamam: mEsit(M(1, 2, 0, 1)), hedef: M(1, 2, 0, 1), cozum: ["Taban yerinde kalır :: T(1, 0) = (1, 0)", "Üst kenar 2 birim sağa gider :: T(0, 1) = (2, 1)"] },
    ],
  },
  "lin/germe": {
    ayarlar: [{ ad: "w", etiket: "Hedef", ilk: 0, secenekler: ["(1, 5)", "(5, 1)", "(−3, 0)"] }, { ad: "a", etiket: "a", ilk: 1, enAz: -3, enCok: 3, adim: 0.5 }, { ad: "b", etiket: "b", ilk: 1, enAz: -3, enCok: 3, adim: 0.5 }],
    oku: (d) => [["a·u + b·v", `(${2 * d.a - d.b}; ${d.a + d.b})`.replace(/\./g, ",").replace(/-/g, "−")]],
    gorevler: [
      { metin: "u = (2, 1), v = (−1, 1). a·u + b·v toplamını (1, 5) noktasına götür.", ayar: { w: 0, a: 1, b: 1 }, sabit: ["w"], tamam: (d) => d.a === 2 && d.b === 3, hedef: { a: 2, b: 3 }, cozum: ["Bileşenleri eşitle :: 2a − b = 1, a + b = 5", "Taraf tarafa topla :: 3a = 6 ⇒ a = 2, b = 3"] },
      { metin: "(5, 1) noktasına götür.", ayar: { w: 1, a: 1, b: 1 }, sabit: ["w"], gizli: true, tamam: (d) => d.a === 2 && d.b === -1, hedef: { a: 2, b: -1 }, cozum: ["Bileşenleri eşitle :: 2a − b = 5, a + b = 1", "Taraf tarafa topla :: 3a = 6 ⇒ a = 2, b = −1"] },
      { metin: "(−3, 0) noktasına götür.", ayar: { w: 2, a: 1, b: 1 }, sabit: ["w"], gizli: true, tamam: (d) => d.a === -1 && d.b === 1, hedef: { a: -1, b: 1 }, cozum: ["Bileşenleri eşitle :: 2a − b = −3, a + b = 0", "Taraf tarafa topla :: 3a = −3 ⇒ a = −1, b = 1"] },
    ],
  },
  "lin/ozvektor": {
    ayarlar: [{ ad: "m", etiket: "A", ilk: 0, secenekler: ["[2, 1; 1, 2]", "[4, 1; 2, 3]"] }, { ad: "t", etiket: "x'in açısı", ilk: 20, enAz: 0, enCok: 179, adim: 1, birim: "°" }],
    oku: (d) => { const { aci, oran } = ozAci(d); return [["x ile Ax arası", aci, "°"], ["|Ax|/|x|", oran]]; },
    gorevler: [
      { metin: "x'i döndür: Ax, x ile aynı doğrultuda ve λ = 3 olsun.", ayar: { m: 0, t: 20 }, sabit: ["m"], tamam: (d) => yakin(d.t, 45, 1), hedef: { t: 45 }, cozum: ["λ = 3 için sistemi yaz :: (A − 3I)x = 0 ⇒ −x₁ + x₂ = 0", "Doğrultu :: x = (1, 1) ⇒ 45°"] },
      { metin: "Şimdi λ = 1 olan doğrultuyu bul.", ayar: { m: 0, t: 20 }, sabit: ["m"], tamam: (d) => yakin(d.t, 135, 1), hedef: { t: 135 }, cozum: ["λ = 1 için sistemi yaz :: x₁ + x₂ = 0", "Doğrultu :: x = (1, −1) ⇒ 135°"] },
      { metin: "İkinci matris için λ = 2 olan doğrultuyu bul.", ayar: { m: 1, t: 20 }, sabit: ["m"], tamam: (d) => yakin(d.t, 116.6, 1), hedef: { t: 117 }, cozum: ["λ = 2 için sistemi yaz :: 2x₁ + x₂ = 0", "Doğrultu :: x = (1, −2) ⇒ 116,6°"] },
    ],
  },
  "vy/buyume": {
    ayarlar: [{ ad: "k", etiket: "Karmaşıklık", ilk: 2, secenekler: ["O(log n)", "O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"] }, { ad: "n", etiket: "n", ilk: 20, enAz: 1, enCok: 2000, adim: 1 }],
    oku: (d) => { const a = BUYUME[d.k](d.n), s = a / 1e9; return [["Yaklaşık adım", a >= 1e15 ? `2^${d.n}` : Math.round(a)], ["Saniyede 10⁹ adımla", s < 1e-3 ? "1 ms'den az" : s < 1 ? s * 1000 : s < 3.2e7 ? s : "1 yıldan çok", s < 1e-3 || s >= 3.2e7 ? undefined : s < 1 ? "ms" : "s"]]; },
    gorevler: [
      { metin: "n = 1000 iken yaklaşık 10 000 adım yapan karmaşıklığı bul.", gizli: true, ayar: { k: 1, n: 1000 }, sabit: ["n"], tamam: (d) => d.k === 2, hedef: { k: 2 }, cozum: ["Logaritmayı yaklaşık al :: log₂1000 ≈ 10", "n ile çarp :: 1000 · 10 = 10 000 ⇒ O(n log n)"] },
      { metin: "İkili arama en kötü 10 adım yapsın. En büyük n kaç?", gizli: true, ayar: { k: 0, n: 100 }, sabit: ["k"], tamam: (d) => d.n === 1023, hedef: { n: 1023 }, cozum: ["Her adım diziyi yarıya indirir :: 2¹⁰ = 1024", "10 adımda bitecek en büyük dizi :: n = 2¹⁰ − 1 = 1023"] },
      { metin: "O(n²) algoritması 250 000 adım yapsın.", ayar: { k: 3, n: 100 }, sabit: ["k"], gizli: true, tamam: (d) => d.n === 500, hedef: { n: 500 }, cozum: ["Denklemi yaz :: n² = 250 000", "Kökünü al :: n = 500"] },
      { metin: "O(2ⁿ): adım sayısı 1 milyarı geçen en küçük n kaç?", ayar: { k: 4, n: 10 }, sabit: ["k"], gizli: true, tamam: (d) => d.n === 30, hedef: { n: 30 }, cozum: ["10'un kuvvetine çevir :: 2¹⁰ ≈ 10³", "Küpünü al :: 2³⁰ ≈ 1,07·10⁹, 2²⁹ ≈ 0,54·10⁹ ⇒ n = 30"] },
    ],
  },
};

export function epsilonSigar(d: Record<string, number>): boolean {
  const [f, L] = EPS_F[d.f];
  return Math.max(Math.abs(f(2 + d.s) - L), Math.abs(f(2 - d.s) - L)) <= d.e + 1e-9;
}
export function diziTasan(d: Record<string, number>): number {
  const { a, L } = DIZI[d.a];
  let n = 0;
  for (let i = d.N + 1; i <= 400; i++) if (Math.abs(a(i) - L) >= d.e - 1e-9) n++;
  return n;
}
export const yonluTurev = (d: Record<string, number>) => 2 * d.x * Math.cos((d.t * Math.PI) / 180) + 4 * d.y * Math.sin((d.t * Math.PI) / 180);
export const kisitNoktasi = (d: Record<string, number>) => { const k = KISIT[d.g], x = Math.min(d.x, k.enCok); return { x, y: k.y(x) }; };
export const eulerHatasi = (n: number) => Math.max(...euler(n).map(([t, y]) => Math.abs(y - Math.exp(-2 * t))));
export const dogruKesisim = (d: Record<string, number>): [number, number] => { const x = (d.c - 8) / (d.a - 2); return [x, (4 - x) / 2]; };
export function ozAci(d: Record<string, number>) {
  const [a, b, c, e] = OZ[d.m], x = Math.cos((d.t * Math.PI) / 180), y = Math.sin((d.t * Math.PI) / 180), u = a * x + b * y, v = c * x + e * y;
  const oran = Math.hypot(u, v);
  return { x, y, u, v, oran, aci: (Math.acos(Math.min(1, Math.abs(u * x + v * y) / oran)) * 180) / Math.PI };
}
