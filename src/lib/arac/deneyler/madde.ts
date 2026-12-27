import type { D, Deney } from "../deney";

const yakin = (a: number, b: number, t = 1e-6) => Math.abs(a - b) <= t;
export const gazP = (d: D) => (d.n * 0.08206 * d.T) / d.V;
/** 25 mL 0,1 M HCl + 0,1 M NaOH */
export const pH = (V: number) => { const asit = 2.5 - 0.1 * V, top = 25 + V; return Math.abs(asit) < 1e-9 ? 7 : asit > 0 ? -Math.log10(asit / top) : 14 + Math.log10(-asit / top); };
export const ORBITALLER = [["1s", 2], ["2s", 2], ["2p", 6], ["3s", 2], ["3p", 6], ["4s", 2], ["3d", 10]] as const;
export const ELEMENT = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn".split(" ");
/** Kabuk altlarındaki elektron sayıları; krom ve bakır istisnası dahil */
export function dizilim(e: number): number[] {
  const s = ORBITALLER.map(([, k]) => { const x = Math.min(k, e); e -= x; return x; });
  if (s[5] === 2 && (s[6] === 4 || s[6] === 9)) { s[5]--; s[6]++; }
  return s;
}
const ust = (n: number) => String(n).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join("");
export const eslesmemis = (e: number) => dizilim(e).reduce((t, n, i) => { const k = ORBITALLER[i][1] / 2; return t + (n <= k ? n : 2 * k - n); }, 0);
export const yarilanma = (d: D) => 100 * 0.5 ** (d.t / d.y);
/** Fe–C: ötektoid 0,76; ferrit 0,022; sementit 6,70 (% kütle) */
export const perlit = (C: number) => (C <= 0.022 ? 0 : C <= 0.76 ? (C - 0.022) / (0.76 - 0.022) : (6.7 - C) / (6.7 - 0.76));
/** Cu–Ni 1200–1350 °C arası için eğriler: 1250 °C'de sıvı 31,5, katı 42,5 (% Ni) */
export const SIVI = [[0, 1085], [31.5, 1250], [60, 1350], [100, 1455]], KATI = [[0, 1085], [42.5, 1250], [70, 1350], [100, 1455]];
const CL = 31.5, CA = 42.5;
/** Potansiyel: E = −A/r + B/r⁸ (keyfî birim); denge uzaklığı r0, derinlik U */
export const bag = (r: number, r0: number, U: number) => (U * 8) / 7 * (-(r0 / r) + (r0 / r) ** 8 / 8);
export const sinirIsi = (d: D) => (d.y === 0 ? 100 * d.r : 100 * Math.log(1 + d.r)); // P₁ = 200 kPa, V₁ = 0,5 m³, r = (V₂ − V₁)/V₁
export const carnot = (d: D) => 1 - d.Ts / d.Th;
export const otto = (r: number) => 1 - r ** -0.4;
export const SIVILAR: [string, number][] = [["su", 1000], ["yağ", 850], ["cıva", 13600]];
export const daldirma = (d: D) => d.k / SIVILAR[d.s][1];
export const venturi = (d: D) => { const v2 = d.v * (d.D / d.d) ** 2; return { v2, dP: (1000 * (v2 * v2 - d.v * d.v)) / 2000 }; };
export const reynolds = (d: D) => (1000 * d.v * d.D) / 1000 / [0.001, 0.1][d.s];

export const MADDE: Record<string, Deney> = {
  "kim/gaz": {
    ayarlar: [{ ad: "n", etiket: "n", ilk: 1, enAz: 0.5, enCok: 3, adim: 0.5, birim: "mol" }, { ad: "T", etiket: "T", ilk: 300, enAz: 100, enCok: 600, adim: 10, birim: "K" }, { ad: "V", etiket: "V", ilk: 20, enAz: 5, enCok: 50, adim: 1, birim: "L" }],
    oku: (d) => [["Basınç", gazP(d), "atm"]],
    gorevler: [
      { metin: "n ve T sabit. V = 20 L'deki basıncı iki katına çıkar.", ayar: { n: 1, T: 300, V: 20 }, sabit: ["n", "T"], tamam: (d) => d.V === 10, hedef: { V: 10 }, cozum: ["Boyle yasası :: P₁V₁ = P₂V₂", "Basınç iki katı ise hacim yarıya iner :: V = 10 L"] },
      { metin: "Hacim sabit. 200 K'deki basıncı 1,5 katına çıkar.", ayar: { n: 1, T: 200, V: 20 }, sabit: ["n", "V"], gizli: true, tamam: (d) => d.T === 300, hedef: { T: 300 }, cozum: ["Hacim sabitken :: P₁/T₁ = P₂/T₂", "Sıcaklığı bul :: T = 1,5·200 = 300 K"] },
      { metin: "2 mol gaz 300 K'de 4,92 atm basınç yapsın.", ayar: { n: 2, T: 300, V: 30 }, sabit: ["n", "T"], gizli: true, tamam: (d) => d.V === 10, hedef: { V: 10 }, cozum: ["İdeal gaz denklemi :: V = nRT/P", "Yerine koy :: V = 2·0,08206·300/4,92 ≈ 10 L"] },
    ],
  },
  "kim/titrasyon": {
    ayarlar: [{ ad: "V", etiket: "Eklenen NaOH", ilk: 10, enAz: 0, enCok: 50, adim: 0.5, birim: "mL", oynat: true }],
    oku: (d) => [["pH", pH(d.V)], ["Fenolftalein", pH(d.V) > 8.2 ? "pembe" : "renksiz"]],
    gorevler: [
      { metin: "25 mL 0,1 M HCl'yi 0,1 M NaOH ile tam nötürleştir.", tamam: (d) => d.V === 25, hedef: { V: 25 }, cozum: ["Eşdeğerlikte mollar eşittir :: 0,1·25 = 0,1·V", "Hacmi bul :: V = 25 mL, pH = 7"] },
      { metin: "pH'ı yaklaşık 12'ye getir.", ayar: { V: 25 }, tamam: (d) => yakin(pH(d.V), 12, 0.05), hedef: { V: 30.5 }, cozum: ["pH 12 için :: [OH⁻] = 0,01 mol/L", "Fazla bazı yaz :: (0,1V − 2,5)/(25 + V) = 0,01", "Hacmi bul :: V ≈ 30,6 mL"] },
      { metin: "Fenolftaleinin renk değiştirdiği ilk noktayı bul.", ayar: { V: 20 }, tamam: (d) => d.V === 25.5, hedef: { V: 25.5 }, cozum: ["Renk pH 8,2'den sonra döner :: eşdeğerlikten hemen sonra", "Yarım mL fazlası yeter :: V = 25,5 mL, pH ≈ 11"] },
    ],
  },
  "kim/elektron": {
    ayarlar: [{ ad: "Z", etiket: "Atom numarası", ilk: 1, enAz: 1, enCok: 30, adim: 1 }],
    oku: (d) => [["Element", ELEMENT[d.Z - 1]], ["Dizilim", dizilim(d.Z).map((n, i) => (n ? ORBITALLER[i][0] + ust(n) : "")).join(" ").trim()], ["Eşleşmemiş elektron", eslesmemis(d.Z)]],
    gorevler: [
      { metin: "3 eşleşmemiş elektronu olan, ikinci periyottaki elementi bul.", gizli: true, tamam: (d) => d.Z === 7, hedef: { Z: 7 }, cozum: ["2p'de üç orbital vardır, Hund kuralı :: her birine bir elektron", "Dizilim :: 1s² 2s² 2p³ ⇒ azot, Z = 7"] },
      { metin: "Son kabuğu 3s² 3p⁵ olan elementi bul.", gizli: true, tamam: (d) => d.Z === 17, hedef: { Z: 17 }, cozum: ["Elektronları topla :: 2 + 2 + 6 + 2 + 5 = 17 ⇒ klor"] },
      { metin: "4s orbitalinde tek elektron bulunan ve 3d'si yarı dolu elementi bul.", gizli: true, tamam: (d) => d.Z === 24, hedef: { Z: 24 }, cozum: ["Beklenen 4s² 3d⁴ yerine yarı dolu 3d daha kararlıdır :: 4s¹ 3d⁵", "Elektronları topla :: 18 + 1 + 5 = 24 ⇒ krom"] },
    ],
  },
  "kim/hiz": {
    ayarlar: [{ ad: "y", etiket: "Yarı ömür", ilk: 10, enAz: 2, enCok: 30, adim: 1, birim: "dk" }, { ad: "t", etiket: "Süre", ilk: 5, enAz: 0, enCok: 60, adim: 1, birim: "dk", oynat: true }],
    oku: (d) => [["k", Math.LN2 / d.y, "dk⁻¹"], ["Kalan madde", yarilanma(d), "%"]],
    gorevler: [
      { metin: "Yarı ömür 10 dk. Maddenin %12,5'i kalsın.", ayar: { y: 10, t: 5 }, sabit: ["y"], tamam: (d) => d.t === 30, hedef: { t: 30 }, cozum: ["12,5 kaç kez yarılanmadır :: 100 → 50 → 25 → 12,5", "3 yarı ömür :: t = 30 dk"] },
      { metin: "24 dakikada %25 kalsın. Yarı ömür kaç dakika?", ayar: { y: 6, t: 24 }, sabit: ["t"], gizli: true, tamam: (d) => d.y === 12, hedef: { y: 12 }, cozum: ["%25 iki yarılanmadır :: 2·t½ = 24", "Yarı ömür :: 12 dk"] },
    ],
  },
  "mal/bag": {
    ayarlar: [{ ad: "r", etiket: "Atomlar arası uzaklık", ilk: 0.5, enAz: 0.2, enCok: 0.8, adim: 0.005, birim: "nm" }, { ad: "U", etiket: "Bağ derinliği", ilk: 5, enAz: 1, enCok: 8, adim: 1, birim: "eV" }],
    oku: (d) => [["Enerji", bag(d.r, 0.28, d.U), "eV"], ["Kuvvet", yakin(d.r, 0.28, 0.0026) ? "sıfır (denge)" : d.r < 0.28 ? "itme" : "çekme"]],
    gorevler: [
      { metin: "Atomları denge uzaklığına getir.", ayar: { r: 0.5, U: 5 }, sabit: ["U"], tamam: (d) => yakin(d.r, 0.28, 0.0026), hedef: { r: 0.28 }, cozum: ["Dengede net kuvvet sıfırdır :: F = dE/dr = 0", "Enerji çukurunun dibi :: r₀ = 0,28 nm"] },
      { metin: "Erime sıcaklığı en yüksek malzemeyi temsil eden eğriyi seç.", ayar: { r: 0.28, U: 3 }, sabit: ["r"], tamam: (d) => d.U === 8, hedef: { U: 8 }, cozum: ["Çukur ne kadar derinse bağı koparmak o kadar zordur :: E₀ büyük ⇒ erime sıcaklığı yüksek"] },
    ],
  },
  "mal/kaldirac": {
    ayarlar: [{ ad: "C", etiket: "Alaşımdaki Ni", ilk: 35, enAz: 32, enCok: 42, adim: 0.5, birim: "%" }],
    oku: (d) => [["Sıvı bileşimi", CL, "% Ni"], ["Katı bileşimi", CA, "% Ni"], ["Sıvı oranı", ((CA - d.C) / (CA - CL)) * 100, "%"], ["Katı oranı", ((d.C - CL) / (CA - CL)) * 100, "%"]],
    gorevler: [
      { metin: "Cu–Ni alaşımı 1250 °C'de. Yarısı sıvı (%31,5 Ni), yarısı katı (%42,5 Ni) olsun.", ayar: { C: 34 }, gizli: true, tamam: (d) => d.C === 37, hedef: { C: 37 }, cozum: ["Kaldıraç kuralı :: W_L = (42,5 − C₀)/(42,5 − 31,5) = 0,5", "C₀'ı bul :: C₀ = 42,5 − 5,5 = 37"] },
      { metin: "Katı oranı yaklaşık %32 olsun.", ayar: { C: 40 }, gizli: true, tamam: (d) => d.C === 35, hedef: { C: 35 }, cozum: ["Kaldıraç kuralı :: W_α = (C₀ − 31,5)/11 = 0,32", "C₀'ı bul :: C₀ ≈ 35"] },
    ],
  },
  "mal/celik": {
    ayarlar: [{ ad: "C", etiket: "Karbon", ilk: 0.4, enAz: 0, enCok: 2.1, adim: 0.02, birim: "%" }],
    oku: (d) => [["Perlit", perlit(d.C) * 100, "%"], [d.C <= 0.76 ? "Ferrit (birincil)" : "Sementit (birincil)", (1 - perlit(d.C)) * 100, "%"], ["Sınıf", yakin(d.C, 0.76, 0.001) ? "ötektoid" : d.C < 0.76 ? "ötektoid altı" : "ötektoid üstü"]],
    gorevler: [
      { metin: "Yavaş soğutulan çeliğin tamamı perlit olsun.", tamam: (d) => yakin(d.C, 0.76, 0.001), hedef: { C: 0.76 }, cozum: ["Tamamen perlit yalnızca ötektoid bileşimde oluşur :: C = %0,76"] },
      { metin: "Yarısı ferrit, yarısı perlit olsun.", gizli: true, ayar: { C: 0.1 }, tamam: (d) => yakin(d.C, 0.391, 0.02), hedef: { C: 0.4 }, cozum: ["Kaldıraç kuralı :: W_p = (C₀ − 0,022)/(0,76 − 0,022) = 0,5", "C₀'ı bul :: C₀ ≈ %0,39"] },
    ],
  },
  "ter/basinc": {
    ayarlar: [{ ad: "s", etiket: "Sıvı", ilk: 0, secenekler: ["Su", "Yağ", "Cıva"] }, { ad: "h", etiket: "Sütun farkı", ilk: 50, enAz: 0, enCok: 200, adim: 5, birim: "cm" }],
    oku: (d) => [["Etkin basınç", (SIVILAR[d.s][1] * 9.81 * d.h) / 1e5, "kPa"], ["Mutlak basınç", 100 + (SIVILAR[d.s][1] * 9.81 * d.h) / 1e5, "kPa"]],
    gorevler: [
      { metin: "Tanktaki gazın mutlak basıncı 200 kPa olsun (P_atm = 100 kPa, cıvalı manometre).", ayar: { s: 2, h: 20 }, sabit: ["s"], tamam: (d) => d.h === 75, hedef: { h: 75 }, cozum: ["Etkin basınç :: 200 − 100 = 100 kPa", "Yüksekliği bul :: h = 100 000/(13 600·9,81) = 0,75 m"] },
      { metin: "Sulu manometrede etkin basınç yaklaşık 9,81 kPa olsun.", ayar: { s: 0, h: 20 }, sabit: ["s"], gizli: true, tamam: (d) => d.h === 100, hedef: { h: 100 }, cozum: ["Formül :: P = ρgh = 1000·9,81·h", "Yüksekliği bul :: h = 9810/9810 = 1 m = 100 cm"] },
    ],
  },
  "ter/is": {
    ayarlar: [{ ad: "y", etiket: "Süreç", ilk: 0, secenekler: ["Sabit basınç", "Sabit sıcaklık"] }, { ad: "r", etiket: "Hacim artışı", ilk: 0.4, enAz: 0, enCok: 3, adim: 0.1, birim: "×V₁" }],
    oku: (d) => [["V₂", 0.5 * (1 + d.r), "m³"], ["Sınır işi", sinirIsi(d), "kJ"]],
    gorevler: [
      { metin: "P₁ = 200 kPa, V₁ = 0,5 m³. Sabit basınçta 100 kJ iş yap.", ayar: { y: 0, r: 0.4 }, sabit: ["y"], tamam: (d) => yakin(d.r, 1), hedef: { r: 1 }, cozum: ["Sabit basınçta iş dikdörtgenin alanıdır :: W = P(V₂ − V₁)", "V₂'yi bul :: 100 = 200(V₂ − 0,5) ⇒ V₂ = 1 m³"] },
      { metin: "Aynı hacme sabit sıcaklıkta genişlet. Hangi iş daha küçük? Küçüğünü göster.", ayar: { y: 0, r: 1 }, sabit: ["r"], tamam: (d) => d.y === 1, hedef: { y: 1 }, cozum: ["Sabit sıcaklıkta basınç düşer, eğri altta kalır :: W = P₁V₁ ln(V₂/V₁)", "Karşılaştır :: 100 ln 2 = 69,3 kJ < 100 kJ"] },
    ],
  },
  "ter/carnot": {
    ayarlar: [{ ad: "Th", etiket: "Sıcak kaynak", ilk: 500, enAz: 350, enCok: 1200, adim: 10, birim: "K" }, { ad: "Ts", etiket: "Soğuk kaynak", ilk: 300, enAz: 250, enCok: 340, adim: 10, birim: "K" }],
    oku: (d) => [["En yüksek verim", carnot(d) * 100, "%"], ["1000 kJ ısıdan iş", carnot(d) * 1000, "kJ"]],
    gorevler: [
      { metin: "Soğuk kaynak 300 K. Verim %50 olsun.", ayar: { Th: 450, Ts: 300 }, sabit: ["Ts"], tamam: (d) => d.Th === 600, hedef: { Th: 600 }, cozum: ["Carnot verimi :: η = 1 − T_L/T_H = 0,5", "T_H'yi bul :: 300/0,5 = 600 K"] },
      { metin: "Sıcak kaynak 1000 K. Verim %70 olsun.", ayar: { Th: 1000, Ts: 340 }, sabit: ["Th"], gizli: true, tamam: (d) => d.Ts === 300, hedef: { Ts: 300 }, cozum: ["T_L'yi bul :: 1 − T_L/1000 = 0,7 ⇒ T_L = 300 K"] },
    ],
  },
  "ter/otto": {
    ayarlar: [{ ad: "r", etiket: "Sıkıştırma oranı", ilk: 6, enAz: 4, enCok: 14, adim: 0.5 }],
    oku: (d) => [["Isıl verim (k = 1,4)", otto(d.r) * 100, "%"]],
    gorevler: [
      { metin: "Isıl verimi %60'ın üstüne çıkaran en küçük sıkıştırma oranını bul.", tamam: (d) => d.r === 10, hedef: { r: 10 }, cozum: ["Otto verimi :: η = 1 − 1/r^0,4 > 0,6", "r'yi bul :: r^0,4 > 2,5 ⇒ r > 9,88"] },
      { metin: "Verim tam %56,5 civarında olsun.", ayar: { r: 12 }, gizli: true, tamam: (d) => d.r === 8, hedef: { r: 8 }, cozum: ["Formülü çöz :: r^0,4 = 1/0,435 = 2,30", "r'yi bul :: r = 2,30^2,5 ≈ 8"] },
    ],
  },
  "aki/yuzme": {
    ayarlar: [{ ad: "s", etiket: "Sıvı", ilk: 0, secenekler: ["Su", "Yağ", "Cıva"] }, { ad: "k", etiket: "Cismin yoğunluğu", ilk: 400, enAz: 100, enCok: 12000, adim: 50, birim: "kg/m³" }],
    oku: (d) => [["Batan kısım", Math.min(1, daldirma(d)) * 100, "%"], ["Durum", daldirma(d) > 1 + 1e-9 ? "batar" : yakin(daldirma(d), 1) ? "askıda kalır" : "yüzer"]],
    gorevler: [
      { metin: "Cismin dörtte üçü suya batsın.", ayar: { s: 0, k: 400 }, sabit: ["s"], tamam: (d) => d.k === 750, hedef: { k: 750 }, cozum: ["Yüzmede ağırlık kaldırma kuvvetine eşittir :: ρ_c·V = ρ_su·V_batan", "Yoğunluğu bul :: 0,75·1000 = 750 kg/m³"] },
      { metin: "Cisim yağda ne yüzsün ne batsın.", ayar: { s: 1, k: 400 }, sabit: ["s"], gizli: true, tamam: (d) => d.k === 850, hedef: { k: 850 }, cozum: ["Askıda kalma koşulu :: ρ_cisim = ρ_sıvı = 850 kg/m³"] },
      { metin: "Demir bilye (7850 kg/m³) hangi sıvıda yüzer?", ayar: { s: 0, k: 7850 }, sabit: ["k"], tamam: (d) => d.s === 2, hedef: { s: 2 }, cozum: ["Sıvı daha yoğun olmalı :: 13 600 > 7850 ⇒ cıva"] },
    ],
  },
  "aki/venturi": {
    ayarlar: [{ ad: "D", etiket: "Geniş çap", ilk: 10, enAz: 6, enCok: 12, adim: 1, birim: "cm" }, { ad: "d", etiket: "Boğaz çapı", ilk: 8, enAz: 3, enCok: 10, adim: 1, birim: "cm" }, { ad: "v", etiket: "Giriş hızı", ilk: 2, enAz: 0.5, enCok: 4, adim: 0.5, birim: "m/s" }],
    oku: (d) => { const v = venturi(d); return [["Boğaz hızı", v.v2, "m/s"], ["Basınç farkı", v.dP, "kPa"]]; },
    gorevler: [
      { metin: "D = 10 cm, v₁ = 2 m/s. Boğazda hız 8 m/s olsun.", ayar: { D: 10, d: 8, v: 2 }, sabit: ["D", "v"], tamam: (d) => d.d === 5, hedef: { d: 5 }, cozum: ["Süreklilik :: v₁D² = v₂d²", "Boğaz çapını bul :: d² = 2·100/8 = 25 ⇒ d = 5 cm"] },
      { metin: "D = 10, d = 5 cm. Basınç farkı 7,5 kPa olsun.", ayar: { D: 10, d: 5, v: 3 }, sabit: ["D", "d"], gizli: true, tamam: (d) => d.v === 1, hedef: { v: 1 }, cozum: ["Boğaz hızı :: v₂ = 4v₁", "Bernoulli :: ΔP = ½·1000·(16v₁² − v₁²) = 7500v₁²", "Hızı bul :: v₁ = 1 m/s"] },
    ],
  },
  "aki/reynolds": {
    ayarlar: [{ ad: "s", etiket: "Akışkan", ilk: 0, secenekler: ["Su", "Yağ (µ = 0,1)"] }, { ad: "v", etiket: "Hız", ilk: 1, enAz: 0.05, enCok: 3, adim: 0.05, birim: "m/s" }, { ad: "D", etiket: "Boru çapı", ilk: 50, enAz: 10, enCok: 100, adim: 5, birim: "mm" }],
    oku: (d) => [["Re", reynolds(d)], ["Akış", reynolds(d) <= 2300 ? "laminer" : reynolds(d) < 4000 ? "geçiş" : "türbülanslı"]],
    gorevler: [
      { metin: "20 mm'lik boruda su, laminer kalabilecek en büyük hızda aksın.", ayar: { s: 0, v: 1, D: 20 }, sabit: ["s", "D"], tamam: (d) => yakin(d.v, 0.1), hedef: { v: 0.1 }, cozum: ["Sınır :: Re = ρvD/µ = 2300", "Hızı bul :: v = 2300·0,001/(1000·0,02) = 0,115 m/s", "Sürgüde sınırı geçmeyen son değer :: v = 0,10 m/s"] },
      { metin: "50 mm boruda su 1 m/s ile türbülanslı akıyor. Hızı ve çapı değiştirmeden akışı laminer yap.", ayar: { s: 0, v: 1, D: 50 }, sabit: ["v", "D"], tamam: (d) => d.s === 1, hedef: { s: 1 }, cozum: ["Re'yi küçültmek için ağdalılık artmalı :: Re = ρvD/µ", "Yağ ile :: Re = 1000·1·0,05/0,1 = 500 < 2300"] },
    ],
  },
};
