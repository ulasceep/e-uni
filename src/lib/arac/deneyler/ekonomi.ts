import type { Ayar, D, Deney } from "../deney";

export const bilesik = (d: D, n = d.n) => d.P * (1 + d.i / 100) ** n;
export const basit = (d: D, n = d.n) => d.P * (1 + (d.i / 100) * n);
/** t. yılın gelirinin bugünkü değeri */
export const bugunku = (d: D, t: number) => d.A / (1 + d.i / 100) ** t;
export const nbd = (d: D) => { let s = -d.I; for (let t = 1; t <= d.n; t++) s += bugunku(d, t); return s; };
export const kar = (d: D) => (d.p - d.v) * d.q - d.F;
/** Doğrusal piyasa: talep Q = T − P, arz Q = P − s */
export const talep = (d: D) => Math.max(0, d.T - d.P), arz = (d: D) => Math.max(0, d.P - d.s);
const faiz: Ayar = { ad: "i", etiket: "Yıllık faiz", ilk: 20, enAz: 1, enCok: 50, adim: 1, birim: "%" };

export const EKONOMI: Record<string, Deney> = {
  "eko/faiz": {
    ayarlar: [{ ad: "P", etiket: "Bugünkü para", ilk: 10000, enAz: 500, enCok: 20000, adim: 500, birim: "₺" }, faiz, { ad: "n", etiket: "Süre", ilk: 1, enAz: 1, enCok: 15, adim: 1, birim: "yıl" }],
    oku: (d) => [["Bileşik faizle", Math.round(bilesik(d)), "₺"], ["Basit faizle", Math.round(basit(d)), "₺"]],
    gorevler: [
      { metin: "10.000 ₺, yıllık %20 bileşik faizde. Para kaçıncı yılda iki katını geçer?", ayar: { P: 10000, i: 20, n: 1 }, sabit: ["P", "i"], tamam: (d) => d.n === 4, hedef: { n: 4 }, cozum: ["Bileşik faiz formülünü yaz :: F = P(1 + i)ⁿ", "İki katı geçmesi için kuvvet 2'yi aşmalı :: 1,2³ = 1,73 ve 1,2⁴ = 2,07", "İlk aşan yılı seç :: n = 4"] },
      { metin: "İki yılda 10.000 ₺, bileşik faizle 16.900 ₺ olsun. Faizi bul.", ayar: { P: 10000, i: 20, n: 2 }, sabit: ["P", "n"], gizli: true, tamam: (d) => d.i === 30, hedef: { i: 30 }, cozum: ["Yerine koy :: 16.900 = 10.000(1 + i)²", "Karekök al :: 1 + i = √1,69 = 1,3 ⇒ i = %30"] },
      { metin: "5 yıl sonra en az 10.000 ₺ gerekiyor, faiz %15. Bugün en az kaç ₺ yatırılmalı?", ayar: { P: 10000, i: 15, n: 5 }, sabit: ["i", "n"], gizli: true, tamam: (d) => d.P === 5000, hedef: { P: 5000 }, cozum: ["Gelecekteki parayı bugüne indir :: P = F/(1 + i)ⁿ", "Hesapla :: P = 10.000/1,15⁵ = 10.000/2,011 = 4972 ₺", "Sürgünün adımına yukarı yuvarla :: P = 5000 ₺"] },
    ],
  },
  "eko/nbd": {
    ayarlar: [{ ad: "I", etiket: "İlk yatırım", ilk: 10000, enAz: 5000, enCok: 20000, adim: 500, birim: "₺" }, { ad: "A", etiket: "Yıllık net gelir", ilk: 3000, enAz: 1000, enCok: 8000, adim: 100, birim: "₺" }, { ad: "n", etiket: "Ömür", ilk: 5, enAz: 1, enCok: 10, adim: 1, birim: "yıl" }, faiz],
    oku: (d) => [["Gelirlerin bugünkü değeri", Math.round(nbd(d) + d.I), "₺"], ["Net bugünkü değer", Math.round(nbd(d)), "₺"], ["Karar", nbd(d) >= 0 ? "Yapılır" : "Yapılmaz"]],
    gorevler: [
      { metin: "10.000 ₺ yatırım 5 yıl boyunca yılda 3000 ₺ getiriyor. Hâlâ değdiği en yüksek faizi bul.", ayar: { I: 10000, A: 3000, n: 5, i: 5 }, sabit: ["I", "A", "n"], tamam: (d) => d.i === 15, hedef: { i: 15 }, cozum: ["Net bugünkü değer sıfırın altına inmemeli :: 3000·[1 − (1 + i)⁻⁵]/i ≥ 10.000", "Faizi artırarak dene :: %15'te NBD = +56 ₺, %16'da NBD = −177 ₺", "Sınır iç verim oranıdır :: %15 < i* < %16"] },
      { metin: "12.000 ₺ yatırım, 4 yıl, faiz %10. Yıllık gelir en az kaç ₺ olmalı?", ayar: { I: 12000, A: 3000, n: 4, i: 10 }, sabit: ["I", "n", "i"], gizli: true, tamam: (d) => d.A === 3800, hedef: { A: 3800 }, cozum: ["Bugünkü değer çarpanını bul :: [1 − 1,1⁻⁴]/0,1 = 3,170", "Yatırımı çarpana böl :: A = 12.000/3,170 = 3786 ₺", "Sürgünün adımına yukarı yuvarla :: A = 3800 ₺"] },
      { metin: "10.000 ₺ yatırım, yılda 4000 ₺ gelir, faiz %20. Kaç yılda kendini geri öder?", ayar: { I: 10000, A: 4000, n: 2, i: 20 }, sabit: ["I", "A", "i"], gizli: true, tamam: (d) => d.n === 4, hedef: { n: 4 }, cozum: ["Gelirleri bugüne indir :: 3333 + 2778 + 2315 + 1929", "Yatırımı aşana kadar topla :: 3 yılda 8426 ₺, 4 yılda 10.355 ₺ ⇒ n = 4"] },
    ],
  },
  "eko/basabas": {
    ayarlar: [{ ad: "F", etiket: "Sabit gider", ilk: 6000, enAz: 1000, enCok: 12000, adim: 500, birim: "₺" }, { ad: "p", etiket: "Satış fiyatı", ilk: 50, enAz: 5, enCok: 100, adim: 1, birim: "₺" }, { ad: "v", etiket: "Birim değişken gider", ilk: 30, enAz: 0, enCok: 90, adim: 1, birim: "₺" }, { ad: "q", etiket: "Satış", ilk: 100, enAz: 0, enCok: 600, adim: 10, birim: "adet" }],
    oku: (d) => [["Gelir", d.p * d.q, "₺"], ["Toplam gider", d.F + d.v * d.q, "₺"], [kar(d) < 0 ? "Zarar" : "Kâr", Math.abs(kar(d)), "₺"]],
    gorevler: [
      { metin: "Sabit gider 6000 ₺, fiyat 50 ₺, birim gider 30 ₺. Başabaş noktasını bul.", ayar: { F: 6000, p: 50, v: 30, q: 100 }, sabit: ["F", "p", "v"], tamam: (d) => d.q === 300, hedef: { q: 300 }, cozum: ["Bir üründen kalan katkıyı bul :: 50 − 30 = 20 ₺", "Sabit gideri katkıya böl :: q = 6000/20 = 300 adet"] },
      { metin: "Sabit gider 8000 ₺, fiyat 60 ₺, birim gider 40 ₺. 2000 ₺ kâr için kaç adet satılmalı?", ayar: { F: 8000, p: 60, v: 40, q: 100 }, sabit: ["F", "p", "v"], gizli: true, tamam: (d) => d.q === 500, hedef: { q: 500 }, cozum: ["Katkı, sabit gideri ve kârı karşılamalı :: (60 − 40)q = 8000 + 2000", "Adedi bul :: q = 10.000/20 = 500"] },
      { metin: "Sabit gider 6000 ₺, birim gider 30 ₺. 400 adette başabaş olacak fiyatı bul.", ayar: { F: 6000, p: 60, v: 30, q: 400 }, sabit: ["F", "v", "q"], gizli: true, tamam: (d) => d.p === 45, hedef: { p: 45 }, cozum: ["Sabit gideri adede böl :: 6000/400 = 15 ₺", "Birim gidere ekle :: p = 30 + 15 = 45 ₺"] },
    ],
  },
  "eko/arztalep": {
    ayarlar: [{ ad: "P", etiket: "Fiyat", ilk: 30, enAz: 0, enCok: 100, adim: 1, birim: "₺" }, { ad: "T", etiket: "Talep düzeyi", ilk: 100, enAz: 60, enCok: 120, adim: 10 }, { ad: "s", etiket: "En düşük arz fiyatı", ilk: 20, enAz: 0, enCok: 50, adim: 10, birim: "₺" }],
    oku: (d) => { const f = arz(d) - talep(d); return [["Talep edilen", talep(d), "adet"], ["Arz edilen", arz(d), "adet"], ["Piyasa", f === 0 ? "Denge" : f > 0 ? `${f} adet fazla` : `${-f} adet kıtlık`]]; },
    gorevler: [
      { metin: "Talep Q = 100 − P, arz Q = P − 20. Denge fiyatını bul.", ayar: { P: 30, T: 100, s: 20 }, sabit: ["T", "s"], tamam: (d) => d.P === 60, hedef: { P: 60 }, cozum: ["Dengede talep arza eşittir :: 100 − P = P − 20", "Fiyatı ve miktarı bul :: P = 60 ₺, Q = 40 adet"] },
      { metin: "Gelirler arttı, talep Q = 120 − P oldu. Arz aynı: Q = P − 20. Yeni denge fiyatı?", ayar: { P: 60, T: 120, s: 20 }, sabit: ["T", "s"], gizli: true, tamam: (d) => d.P === 70, hedef: { P: 70 }, cozum: ["Talep sağa kaydı, yeniden eşitle :: 120 − P = P − 20", "Fiyatı ve miktarı bul :: P = 70 ₺, Q = 50 adet"] },
      { metin: "Talep Q = 100 − P, arz Q = P − 20. Üreticiden birim başına 20 ₺ vergi alınıyor. Alıcının ödediği yeni fiyat?", ayar: { P: 60, T: 100, s: 40 }, sabit: ["T", "s"], gizli: true, tamam: (d) => d.P === 70, hedef: { P: 70 }, cozum: ["Vergi arzı 20 ₺ yukarı kaydırır :: Q = P − 40", "Yeniden eşitle :: 100 − P = P − 40 ⇒ P = 70 ₺", "Eski fiyat 60 ₺ idi, yük paylaşılır :: alıcı 10 ₺, üretici 10 ₺"] },
      { metin: "Talep Q = 100 − P, arz Q = P − 20. Hangi tavan fiyatta 40 adet kıtlık olur?", ayar: { P: 60, T: 100, s: 20 }, sabit: ["T", "s"], gizli: true, tamam: (d) => d.P === 40, hedef: { P: 40 }, cozum: ["Kıtlık, talep ile arzın farkıdır :: (100 − P) − (P − 20) = 40", "Fiyatı bul :: 120 − 2P = 40 ⇒ P = 40 ₺"] },
    ],
  },
};
