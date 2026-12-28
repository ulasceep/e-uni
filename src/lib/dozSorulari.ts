/**
 * Hemşirelik ilaç dozu hesaplama alıştırması: her çağrıda farklı sayılarla soru üretir.
 * Formüller ders kitaplarındaki standart biçimdedir (sulandırmada toz hacmi ihmal edilir).
 */
export type DozTuru = "damla" | "pompa" | "tablet" | "surup" | "kilo" | "flakon" | "heparin" | "birim";
export type DozSorusu = { tur: DozTuru; metin: string; birim: string; cevap: number; tolerans: number; cozum: string[] };

export const DOZ_TURLERI: { tur: DozTuru; ad: string }[] = [
  { tur: "damla", ad: "Damla hızı" },
  { tur: "pompa", ad: "İnfüzyon pompası" },
  { tur: "tablet", ad: "Tablet" },
  { tur: "surup", ad: "Şurup / sıvı ilaç" },
  { tur: "kilo", ad: "mg/kg (çocuk)" },
  { tur: "flakon", ad: "Flakon sulandırma" },
  { tur: "heparin", ad: "Ünite/saat (heparin)" },
  { tur: "birim", ad: "Birim çevirme" },
];

const sec = <T,>(d: readonly T[]): T => d[Math.floor(Math.random() * d.length)];
const yuvarla = (x: number, b = 2) => Math.round(x * 10 ** b) / 10 ** b;
/** Türkçe sayı yazımı: 41,7 · 1.000 */
export const sayi = (x: number) => x.toLocaleString("tr-TR", { maximumFractionDigits: 3 });

function damla(): DozSorusu {
  const mikro = Math.random() < 0.3;
  const f = mikro ? 60 : 20;
  const [v, s] = mikro ? sec([[100, 2], [250, 5], [100, 4], [50, 1], [120, 3]] as const) : sec([[1000, 8], [500, 4], [1000, 6], [1500, 12], [500, 6], [1000, 10], [250, 2]] as const);
  const ham = (v * f) / (s * 60);
  const cevap = Math.round(ham);
  return {
    tur: "damla", birim: "damla/dk", cevap, tolerans: 0.5,
    metin: `Hekim istemi: ${sayi(v)} mL izotonik sıvı ${s} saatte verilecek. ${mikro ? "Mikro set (1 mL = 60 damla)" : "Standart set (1 mL = 20 damla)"} kullanılıyor. Dakikada kaç damla olmalı?`,
    cozum: [
      "Damla/dk = (Hacim (mL) × damla faktörü) ÷ süre (dk)",
      `Süre: ${s} saat × 60 = ${s * 60} dk`,
      `(${sayi(v)} × ${f}) ÷ ${s * 60} = ${sayi(yuvarla(ham, 1))}`,
      `Damla bölünemez: ≈ ${cevap} damla/dk`,
    ],
  };
}

function pompa(): DozSorusu {
  const [v, s] = sec([[1000, 8], [500, 4], [1000, 10], [250, 2], [100, 0.5], [500, 5], [1000, 12], [150, 1]] as const);
  const cevap = yuvarla(v / s, 1);
  return {
    tur: "pompa", birim: "mL/saat", cevap, tolerans: 0.1,
    metin: `${sayi(v)} mL sıvının ${s < 1 ? `${s * 60} dakikada` : `${s} saatte`} infüzyon pompasıyla verilmesi isteniyor. Pompa kaç mL/saat'e ayarlanmalı?`,
    cozum: ["mL/saat = Hacim (mL) ÷ süre (saat)", ...(s < 1 ? [`${s * 60} dk = ${sayi(s)} saat`] : []), `${sayi(v)} ÷ ${sayi(s)} = ${sayi(cevap)} mL/saat`],
  };
}

function tablet(): DozSorusu {
  const [ilac, eldeki, istenen] = sec([
    ["Parasetamol", 500, 1000], ["Metoprolol", 50, 25], ["Furosemid", 40, 20], ["Amoksisilin", 500, 1000],
    ["Digoksin", 0.25, 0.125], ["Enalapril", 5, 10], ["Levotiroksin", 50, 100], ["Metformin", 500, 1500],
  ] as const);
  const birim = ilac === "Digoksin" ? "mg" : ilac === "Levotiroksin" ? "mcg" : "mg";
  const cevap = istenen / eldeki;
  return {
    tur: "tablet", birim: "tablet", cevap, tolerans: 0.01,
    metin: `İstem: ${ilac} ${sayi(istenen)} ${birim} ağızdan. Elinizdeki tabletler ${sayi(eldeki)} ${birim}. Kaç tablet verilmeli?`,
    cozum: ["Tablet sayısı = İstenen doz ÷ tabletteki doz", `${sayi(istenen)} ÷ ${sayi(eldeki)} = ${sayi(cevap)} tablet`],
  };
}

function surup(): DozSorusu {
  const [mg, ml] = sec([[125, 5], [250, 5], [100, 5], [120, 5], [200, 5], [40, 5]] as const);
  const kat = sec([0.5, 1.5, 2, 0.8, 1.2, 3, 0.4]);
  const istenen = yuvarla(mg * kat, 1);
  const cevap = yuvarla((istenen / mg) * ml, 2);
  return {
    tur: "surup", birim: "mL", cevap, tolerans: 0.01,
    metin: `İstem: ${sayi(istenen)} mg şurup. Şişenin etiketi: ${mg} mg / ${ml} mL. Kaç mL verilmeli?`,
    cozum: ["mL = (İstenen doz ÷ eldeki doz) × eldeki hacim", `(${sayi(istenen)} ÷ ${mg}) × ${ml} = ${sayi(cevap)} mL`],
  };
}

function kilo(): DozSorusu {
  const kg = sec([8, 10, 12, 14, 16, 18, 20, 24]);
  const [ilac, mgkg, mg, ml] = sec([["Parasetamol", 15, 120, 5], ["İbuprofen", 10, 100, 5], ["Amoksisilin", 25, 250, 5], ["Sefaleksin", 12.5, 250, 5]] as const);
  const doz = kg * mgkg;
  const cevap = yuvarla((doz / mg) * ml, 2);
  return {
    tur: "kilo", birim: "mL", cevap, tolerans: 0.01,
    metin: `${kg} kg bir çocuğa ${ilac} ${sayi(mgkg)} mg/kg/doz istendi. Şurup ${mg} mg / ${ml} mL. Bir dozda kaç mL verilmeli?`,
    cozum: ["1) Doz = kilo × mg/kg", `${kg} × ${sayi(mgkg)} = ${sayi(doz)} mg`, "2) mL = (doz ÷ eldeki doz) × hacim", `(${sayi(doz)} ÷ ${mg}) × ${ml} = ${sayi(cevap)} mL`],
  };
}

function flakon(): DozSorusu {
  const [ilac, toz, cozucu] = sec([["Seftriakson", 1000, 4], ["Ampisilin", 1000, 5], ["Sefazolin", 1000, 4], ["Seftriakson", 500, 2], ["Vankomisin", 500, 10]] as const);
  const kons = toz / cozucu;
  const istenen = sec([0.3, 0.4, 0.5, 0.6, 0.75]) * toz;
  const cevap = yuvarla(istenen / kons, 2);
  return {
    tur: "flakon", birim: "mL", cevap, tolerans: 0.01,
    metin: `${ilac} ${toz >= 1000 ? `${toz / 1000} g` : `${toz} mg`}'lık flakon ${cozucu} mL distile su ile sulandırıldı. Hastaya ${sayi(istenen)} mg verilecek. Kaç mL çekilmeli?`,
    cozum: [
      ...(toz >= 1000 ? [`${toz / 1000} g = ${toz} mg`] : []),
      `1) Derişim = ${toz} mg ÷ ${cozucu} mL = ${sayi(kons)} mg/mL`,
      `2) mL = istenen ÷ derişim = ${sayi(istenen)} ÷ ${sayi(kons)} = ${sayi(cevap)} mL`,
    ],
  };
}

function heparin(): DozSorusu {
  const [unite, ml] = sec([[25000, 500], [25000, 250], [20000, 500], [10000, 100]] as const);
  const kons = unite / ml;
  const istenen = sec([500, 800, 1000, 1200, 1500]);
  const cevap = yuvarla(istenen / kons, 1);
  return {
    tur: "heparin", birim: "mL/saat", cevap, tolerans: 0.1,
    metin: `${sayi(unite)} ünite heparin ${ml} mL serum içinde hazırlandı. Hastaya saatte ${sayi(istenen)} ünite verilecek. Pompa kaç mL/saat'e ayarlanmalı?`,
    cozum: [`1) Derişim = ${sayi(unite)} ÷ ${ml} = ${sayi(kons)} ünite/mL`, `2) mL/saat = ${sayi(istenen)} ÷ ${sayi(kons)} = ${sayi(cevap)} mL/saat`],
  };
}

function birim(): DozSorusu {
  const t = sec([
    { m: (x: number) => `${sayi(x)} mg kaç mcg'dir?`, x: sec([0.25, 0.5, 0.125, 1.5, 0.05]), k: 1000, b: "mcg", c: "1 mg = 1000 mcg; mg → mcg için 1000 ile çarpılır" },
    { m: (x: number) => `${sayi(x)} mcg kaç mg'dır?`, x: sec([250, 500, 125, 50, 1500]), k: 0.001, b: "mg", c: "1 mg = 1000 mcg; mcg → mg için 1000'e bölünür" },
    { m: (x: number) => `${sayi(x)} g kaç mg'dır?`, x: sec([0.5, 1, 1.5, 2, 0.25]), k: 1000, b: "mg", c: "1 g = 1000 mg; g → mg için 1000 ile çarpılır" },
    { m: (x: number) => `${sayi(x)} mL kaç L'dir?`, x: sec([250, 500, 1500, 750]), k: 0.001, b: "L", c: "1 L = 1000 mL; mL → L için 1000'e bölünür" },
  ]);
  const cevap = yuvarla(t.x * t.k, 4);
  return { tur: "birim", birim: t.b, cevap, tolerans: 0.0001, metin: t.m(t.x), cozum: [t.c, `${sayi(t.x)} → ${sayi(cevap)} ${t.b}`] };
}

const URETICI: Record<DozTuru, () => DozSorusu> = { damla, pompa, tablet, surup, kilo, flakon, heparin, birim };

export function dozSorusu(tur?: DozTuru): DozSorusu {
  return URETICI[tur ?? sec(DOZ_TURLERI).tur]();
}

/** Öğrencinin yazdığı cevabı (virgüllü olabilir) sayıya çevirir */
export function cevapOku(metin: string): number | null {
  let t = metin.trim().replace(/\s/g, "");
  // "1.500" binlik ayırıcıdır (0.125 ondalık kalır); virgül ondalıktır
  if (/^[1-9]\d{0,2}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "");
  t = t.replace(",", ".");
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  return Number(t);
}
