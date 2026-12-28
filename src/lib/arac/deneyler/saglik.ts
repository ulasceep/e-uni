import type { D, Deney } from "../deney";

const yakin = (a: number, b: number, t = 1e-6) => Math.abs(a - b) <= t;
const log = Math.log10;

/** Henderson-Hasselbalch: HCO₃⁻ mmol/L, PaCO₂ mmHg */
export const kanPh = (b: number, c: number) => 6.1 + log(b / (0.03 * c));
/** pH ve sıcaklık hemoglobinin P₅₀'sini kaydırır; miyoglobinde oksijen tek yere bağlanır */
export const p50 = (d: D) => (d.p ? 2 : 26 * 10 ** (0.48 * (7.4 - d.h) + 0.024 * (d.s - 37)));
export const doygunluk = (po2: number, d: D) => { const n = d.p ? 1 : 2.7; return 100 / (1 + (p50(d) / Math.max(po2, 1e-6)) ** n); };
/** Km = 2 mM, Vmax = 100, Ki = 5 µM; t: yok, yarışmalı, yarışmasız, unkompetitif */
export const kinetik = (d: D) => { const k = 1 + d.i / 5, [km, v] = [[2, 100], [2 * k, 100], [2, 100 / k], [2 / k, 100 / k]][d.t]; return { km, v, hiz: (v * d.S) / (km + d.S) }; };

/** Aksiyon potansiyeli (şematik): eşik −55, tepe +30 mV; 2 ms'ye dek mutlak, 6 ms'ye dek göreli refrakter dönem */
export const ESIK = -55;
const apSonrasi = (r: number, t: number) => (t <= 1 ? ESIK + 85 * t : t <= 2 ? 30 - (40 - r) * (t - 1) : t < 6 ? r - 10 * (1 - (t - 2) / 4) : r);
export const atesler = (d: D) => {
  const ilk = d.r + d.u >= ESIK, zar = ilk ? apSonrasi(d.r, d.g) : d.r + d.u * Math.exp(-d.g);
  return { ilk, zar, ikinci: d.w > 0 && (!ilk || d.g >= 2) && zar + d.w >= ESIK };
};
/** Uyaranlar 1. ve (1 + g). ms'de verilir */
export function zarPotansiyeli(d: D, t: number): number {
  const { ilk, ikinci } = atesler(d), a = t - 1, b = a - d.g;
  if (a < 0) return d.r;
  if (ikinci && b >= 0) return apSonrasi(d.r, b);
  const v = ilk ? apSonrasi(d.r, a) : d.r + d.u * Math.exp(-a);
  return b >= 0 && !(ilk && d.g < 2) ? v + d.w * Math.exp(-b) : v; // mutlak refrakter dönemde uyaran iz bırakmaz
}

/** Kalp ve damar: 120/50 mL, 75/dk ve normal yarıçapta OAB ≈ 93 mmHg */
export const dolasim = (d: D) => { const ah = d.D - d.S, kd = (d.h * ah) / 1000, kat = (100 / d.r) ** 4; return { ah, ef: (100 * ah) / d.D, kd, kat, oab: kd * 17.7 * kat }; };

export const osmol = (p: number) => p * 342.2;
/** Eritrositin hacmi (izotonikte 1); hücrenin su olmayan kısmı değişmez */
export const hacim = (p: number) => 0.4 + 0.6 * (0.9 / p);
const tonisite = (p: number) => (yakin(p, 0.9) ? "izotonik, hacim değişmez" : p < 0.9 ? (hacim(p) > 1.7 ? "hipotonik, hemoliz" : "hipotonik, hücre şişer") : "hipertonik, hücre büzülür");

export const GRUPLAR = ["A", "B", "AB", "O"];
const rh = ["Rh +", "Rh −"];
export const antijen = (g: number) => (GRUPLAR[g] === "O" ? [] : GRUPLAR[g].split(""));
/** Alıcının plazmasında, eritrositte bulunmayan antijene karşı antikor vardır; Rh negatifte anti-D karşılaşınca oluşur */
export const uyusmaz = (d: D) => [...antijen(d.v).filter((x) => !antijen(d.a).includes(x)), ...(d.f === 0 && d.b === 1 ? ["D"] : [])];

/** Hasta: sistolik, diyastolik ve varsa oskültatuvar boşluk */
export const HASTALAR: { s: number; k: number; bosluk?: [number, number] }[] = [{ s: 142, k: 92 }, { s: 104, k: 64 }, { s: 168, k: 96, bosluk: [130, 152] }];
export const manson = (t: number) => 190 - 2.5 * t;
export const sesVar = (h: number, p: number) => { const { s, k, bosluk } = HASTALAR[h]; return p <= s && p >= k && !(bosluk && p > bosluk[0] && p < bosluk[1]); };
const oab = (s: number, k: number) => k + (s - k) / 3;

export const duzey = (r: number) => (r === 1 ? 0 : r <= 6 ? 1 : r <= 12 ? 2 : r <= 16 ? 3 : 4);
export const DUZEYLER = ["önemsiz", "düşük", "orta", "yüksek", "tolere edilemez"];
export const FK = { o: [0.2, 0.5, 1, 3, 6, 10], f: [0.5, 1, 2, 3, 6, 10], s: [1, 3, 7, 15, 40, 100] };
export const kinney = (d: D) => FK.o[d.o] * FK.f[d.f] * FK.s[d.s];
export const FK_SINIF: [number, string][] = [[20, "kabul edilebilir"], [70, "olası risk"], [200, "önemli risk"], [400, "yüksek risk"], [Infinity, "tolerans gösterilemez"]];
export const kinneySinif = (r: number) => FK_SINIF.findIndex(([u]) => r < u - 1e-9);
const sec = (l: number[]) => l.map((x) => String(x).replace(".", ","));

export const ortamDb = (d: D) => d.L + 10 * log(d.n);
export const gunlukDb = (d: D, t = d.t) => ortamDb(d) + 10 * log(t / 8);
/** NIOSH: seyrek kaldırma ve iyi kavrama (FM = CM = 1) */
export const niosh = (d: D) => {
  const c = [25 / d.H, 1 - 0.003 * Math.abs(d.V - 75), 0.82 + 4.5 / d.D, 1 - 0.0032 * d.A];
  return { c, rwl: c.reduce((a, b) => a * b, 23) };
};

export const enerji = (d: D) => { const e = [d.k * 4, d.p * 4, d.y * 9], t = e[0] + e[1] + e[2]; return { t, pay: e.map((x) => (t ? (100 * x) / t : 0)) }; };
export const bki = (d: D) => d.k / (d.b / 100) ** 2;
export const BKI_SINIF: [number, string][] = [[18.5, "zayıf"], [25, "normal"], [30, "fazla kilolu"], [35, "sınıf I obez"], [40, "sınıf II obez"], [Infinity, "sınıf III obez"]];
export const OGUN: [ad: string, yazi: string, gram: number, kac: number][] = [["c", "Çorba", 15, 1], ["p", "Pilav", 15, 3], ["y", "Yoğurt", 10, 1], ["s", "Salata", 5, 1]];
export const ogunKh = (d: D) => OGUN.reduce((t, [a, , g, k]) => t + (d[a] / k) * g, 0);
const doz = (d: D) => ogunKh(d) / 15 + (d.g - 120) / 50;
export const TUZLULAR: [ad: string, yazi: string, mg: number][] = [["e", "Ekmek", 160], ["p", "Peynir", 360], ["z", "Zeytin", 75], ["c", "Hazır çorba", 850], ["t", "Turşu", 270], ["a", "Ayran", 240]];
export const sodyum = (d: D) => TUZLULAR.reduce((t, [a, , mg]) => t + d[a] * mg, 0);
const GUN = { e: 4, p: 1, z: 4, c: 1, t: 1, a: 1 } as D;

export const SAGLIK: Record<string, Deney> = {
  "bio/tampon": {
    ayarlar: [{ ad: "b", etiket: "HCO₃⁻", ilk: 24, enAz: 6, enCok: 48, adim: 1, birim: "mmol/L" }, { ad: "c", etiket: "PaCO₂", ilk: 40, enAz: 15, enCok: 90, adim: 1, birim: "mmHg" }],
    oku: (d) => [["pH", kanPh(d.b, d.c)], ["HCO₃⁻ / çözünmüş CO₂", d.b / (0.03 * d.c)]],
    gorevler: [
      { metin: "PaCO₂ 40 mmHg, pH 7,10. HCO₃⁻ kaçtır?", ayar: { b: 24, c: 40 }, sabit: ["c"], gizli: true, tamam: (d) => d.b === 12, hedef: { b: 12 }, cozum: ["Oranı bul :: 7,10 = 6,1 + log(oran) ⇒ oran = 10", "Çözünmüş CO₂ :: 0,03·40 = 1,2", "HCO₃⁻ :: 10·1,2 = 12 mmol/L (metabolik asidoz)"] },
      { metin: "Metabolik asidoz: HCO₃⁻ 12. Akciğerler CO₂ atsın, pH 7,30'un üstüne çıksın.", ayar: { b: 12, c: 40 }, sabit: ["b"], tamam: (d) => kanPh(d.b, d.c) >= 7.3, hedef: { c: 25 }, cozum: ["Hasta hızlı ve derin solur :: PaCO₂ azalır", "7,30 için gereken oran :: 10^{1,2} ≈ 15,8", "PaCO₂ :: 12/(0,03·15,8) ≈ 25 mmHg"] },
      { metin: "Solunumsal asidoz: PaCO₂ 60. Böbrekler HCO₃⁻ tutsun, pH 7,35 olsun.", ayar: { b: 24, c: 60 }, sabit: ["c"], tamam: (d) => d.b === 32, hedef: { b: 32 }, cozum: ["7,35 için gereken oran :: 10^{1,25} ≈ 17,8", "Çözünmüş CO₂ :: 0,03·60 = 1,8", "HCO₃⁻ :: 17,8·1,8 ≈ 32 mmol/L"] },
    ],
  },
  "bio/oksijen": {
    ayarlar: [
      { ad: "p", etiket: "Protein", ilk: 0, secenekler: ["Hemoglobin", "Miyoglobin"] }, { ad: "h", etiket: "pH", ilk: 7.4, enAz: 7, enCok: 7.8, adim: 0.05 },
      { ad: "s", etiket: "Sıcaklık", ilk: 37, enAz: 34, enCok: 41, adim: 0.5, birim: "°C" }, { ad: "x", etiket: "Dokuda PO₂", ilk: 40, enAz: 5, enCok: 100, adim: 1, birim: "mmHg" },
    ],
    oku: (d) => [["P₅₀", p50(d), "mmHg"], ["Akciğerde (100 mmHg)", doygunluk(100, d), "%"], ["Dokuda", doygunluk(d.x, d), "%"], ["Bırakılan", doygunluk(100, d) - doygunluk(d.x, d), "%"]],
    gorevler: [
      { metin: "Çalışan kastaki koşulları kur: P₅₀ 35 mmHg'yi geçsin.", ayar: { h: 7.4, s: 37 }, sabit: ["p", "x"], tamam: (d) => p50(d) > 35, hedef: { h: 7.2, s: 39 }, cozum: ["Çalışan kas asidik ve sıcaktır :: pH ↓, sıcaklık ↑", "Eğri sağa kayar :: P₅₀ ↑, oksijene ilgi ↓", "Aynı PO₂'de daha çok oksijen bırakılır :: Bohr etkisi"] },
      { metin: "pH ve sıcaklık normal. Dokuya bırakılan oksijen %50'yi geçsin.", ayar: { x: 40 }, sabit: ["p", "h", "s"], tamam: (d) => doygunluk(100, d) - doygunluk(d.x, d) > 50, hedef: { x: 24 }, cozum: ["Akciğerde doygunluk :: yaklaşık %97", "Dokuda %47'nin altına inmeli :: PO₂ < 25 mmHg", "Eğrinin dik bölümünde az düşüş çok oksijen bırakır :: sigmoidal eğri"] },
      { metin: "PO₂ 20 mmHg'ye indi. %90 dolu kalan proteini seç.", ayar: { x: 20 }, sabit: ["h", "s", "x"], tamam: (d) => d.p === 1, hedef: { p: 1 }, cozum: ["Miyoglobinin P₅₀'si çok düşüktür :: yaklaşık 2 mmHg", "Oksijeni kasta depolar :: hiperbolik eğri"] },
    ],
  },
  "bio/enzim": {
    ayarlar: [
      { ad: "t", etiket: "İnhibitör", ilk: 0, secenekler: ["Yok", "Yarışmalı", "Yarışmasız", "Unkompetitif"] }, { ad: "i", etiket: "[I]", ilk: 0, enAz: 0, enCok: 20, adim: 1, birim: "µM" },
      { ad: "S", etiket: "[S]", ilk: 2, enAz: 0, enCok: 20, adim: 0.5, birim: "mM" },
    ],
    oku: (d) => { const k = kinetik(d); return [["Km", k.km, "mM"], ["Vmax", k.v, "µmol/dk"], ["Hız", k.hiz, "µmol/dk"]]; },
    gorevler: [
      { metin: "Vmax 100, Km 2 mM. Hız Vmax'ın %80'i olsun.", ayar: { S: 2 }, sabit: ["t", "i"], gizli: true, tamam: (d) => d.S === 8, hedef: { S: 8 }, cozum: ["Oranı yaz :: [S]/(2 + [S]) = 0,80", "Çöz :: 0,20·[S] = 1,6 ⇒ [S] = 8 mM = 4 Km"] },
      { metin: "Ki 5 µM. Km 6 mM'ye çıksın, Vmax değişmesin.", ayar: { t: 0, i: 0 }, sabit: ["S"], tamam: (d) => d.t === 1 && d.i === 10, hedef: { t: 1, i: 10 }, cozum: ["Vmax aynı, Km artıyor :: yarışmalı inhibisyon", "Görünür Km :: 2·(1 + [I]/5) = 6", "Derişimi bul :: [I] = 10 µM"] },
      { metin: "Yarışmalı inhibitör var (10 µM). Hızı yine 75'e çıkar.", ayar: { t: 1, i: 10, S: 2 }, sabit: ["t", "i"], gizli: true, tamam: (d) => d.S === 18, hedef: { S: 18 }, cozum: ["Görünür Km :: 6 mM", "%75 hız için :: [S] = 3 Km = 18 mM", "Yüksek substrat yarışmalı inhibitörü yener :: Vmax'a yine ulaşılır"] },
      { metin: "Vmax yarıya insin, Km aynı kalsın.", ayar: { t: 0, i: 0 }, sabit: ["S"], tamam: (d) => d.t === 2 && d.i === 5, hedef: { t: 2, i: 5 }, cozum: ["Km aynı, Vmax azalıyor :: yarışmasız inhibisyon", "Vmax'ı yarıla :: 1 + [I]/5 = 2 ⇒ [I] = 5 µM"] },
    ],
  },
  "fzy/tonisite": {
    ayarlar: [{ ad: "p", etiket: "NaCl", ilk: 0.9, enAz: 0.1, enCok: 3.5, adim: 0.05, birim: "%" }],
    oku: (d) => [["Osmolarite", osmol(d.p), "mOsm/L"], ["Etkisi", tonisite(d.p)]],
    gorevler: [
      { metin: "Eritrositin hacmi değişmesin.", ayar: { p: 0.45 }, tamam: (d) => yakin(d.p, 0.9), hedef: { p: 0.9 }, cozum: ["Net su hareketi olmamalı :: izotonik çözelti", "Serum fizyolojik :: %0,9 NaCl ≈ 308 mOsm/L"] },
      { metin: "154 mOsm/L'lik çözeltiyi hazırla.", ayar: { p: 0.9 }, gizli: true, tamam: (d) => yakin(d.p, 0.45), hedef: { p: 0.45 }, cozum: ["%0,9 NaCl 308 mOsm/L'dir :: 154 bunun yarısı", "Derişimi yarıya indir :: %0,45 NaCl", "Su hücreye girer :: hipotonik, hücre şişer"] },
      { metin: "Osmolarite 1000 mOsm/L'yi geçsin. Hücreye ne oluyor?", ayar: { p: 0.9 }, tamam: (d) => osmol(d.p) > 1000, hedef: { p: 3 }, cozum: ["%3 NaCl :: yaklaşık 1027 mOsm/L", "Su hücreden çıkar :: hipertonik, hücre büzülür"] },
    ],
  },
  "fzy/aksiyon": {
    ayarlar: [
      { ad: "r", etiket: "Dinlenim", ilk: -70, enAz: -90, enCok: -60, adim: 1, birim: "mV" }, { ad: "u", etiket: "1. uyaran", ilk: 15, enAz: 0, enCok: 40, adim: 1, birim: "mV" },
      { ad: "g", etiket: "Aradaki süre", ilk: 6, enAz: 1, enCok: 8, adim: 0.5, birim: "ms" }, { ad: "w", etiket: "2. uyaran", ilk: 0, enAz: 0, enCok: 40, adim: 1, birim: "mV" },
    ],
    oku: (d) => { const a = atesler(d); return [["Eşik", ESIK, "mV"], ["1. uyaranla", d.r + d.u, "mV"], ...(d.w ? [["2. uyarandan önce", a.zar, "mV"] as [string, number, string]] : []), ["Aksiyon potansiyeli", `${+a.ilk + +a.ikinci} tane`]]; },
    gorevler: [
      { metin: "Aksiyon potansiyeli başlatan en zayıf uyaranı bul.", ayar: { u: 5 }, sabit: ["r", "g", "w"], tamam: (d) => d.u === 15, hedef: { u: 15 }, cozum: ["Eşiğe ulaşmalı :: −70 + uyaran = −55", "En küçük uyaran :: 15 mV", "Daha güçlüsü tepeyi büyütmez :: hepsi ya da hiç"] },
      { metin: "Hipokalemi: dinlenim −80 mV. Şimdi en zayıf uyaran kaç mV?", ayar: { r: -80, u: 15 }, sabit: ["r", "g", "w"], gizli: true, tamam: (d) => d.u === 25, hedef: { u: 25 }, cozum: ["Zar hiperpolarize :: eşik uzaklaştı", "Farkı bul :: −55 − (−80) = 25 mV"] },
      { metin: "İki uyaran da 15 mV. İkincisi de çalışsın: en kısa süreyi bul.", ayar: { u: 15, w: 15, g: 2 }, sabit: ["r", "u", "w"], tamam: (d) => d.g === 6, hedef: { g: 6 }, cozum: ["İlk 2 ms'de Na⁺ kanalları inaktif :: mutlak refrakter dönem", "Sonra zar −70'ten daha negatif :: göreli refrakter dönem", "Zar dinlenime dönünce 15 mV yeter :: 6 ms"] },
      { metin: "Süre 4 ms. İkinci aksiyon potansiyeli için en zayıf uyaranı bul.", ayar: { u: 15, w: 10, g: 4 }, sabit: ["r", "u", "g"], tamam: (d) => d.w === 20, hedef: { w: 20 }, cozum: ["4 ms'de zar :: −75 mV", "Göreli refrakter dönemde daha güçlü uyaran gerekir :: −55 − (−75) = 20 mV"] },
    ],
  },
  "fzy/kan": {
    ayarlar: [{ ad: "a", etiket: "Alıcı", ilk: 0, secenekler: GRUPLAR }, { ad: "b", etiket: "Alıcının Rh'ı", ilk: 0, secenekler: rh }, { ad: "v", etiket: "Verici (eritrosit)", ilk: 0, secenekler: GRUPLAR }, { ad: "f", etiket: "Vericinin Rh'ı", ilk: 0, secenekler: rh }],
    oku: (d) => { const u = uyusmaz(d), a = ["A", "B"].filter((x) => !antijen(d.a).includes(x)); return [["Alıcının plazmasında", a.length ? a.map((x) => `anti-${x}`).join(", ") : "antikor yok"], ["Sonuç", u.length ? `uyuşmaz (${u.join(", ")})` : "uyumlu"]]; },
    gorevler: [
      { metin: "Alıcı B Rh−. Kendi grubundan kan yok: uyumlu eritrositi seç.", ayar: { a: 1, b: 1, v: 0, f: 0 }, sabit: ["a", "b"], tamam: (d) => d.v === 3 && d.f === 1, hedef: { v: 3, f: 1 }, cozum: ["B grubunun plazmasında anti-A var :: A ve AB verilemez", "Rh− alıcıya Rh− verilir :: D antijeni olmamalı", "Kalan :: O Rh−"] },
      { metin: "Verici A Rh+. A grubu dışında kim alabilir?", ayar: { a: 3, b: 1, v: 0, f: 0 }, sabit: ["v", "f"], tamam: (d) => d.a === 2 && d.b === 0, hedef: { a: 2, b: 0 }, cozum: ["Alıcıda anti-A bulunmamalı :: A ya da AB", "Alıcı Rh+ olmalı :: AB Rh+"] },
      { metin: "Acil durum: O Rh− hastaya verilebilecek tek eritrositi seç.", ayar: { a: 3, b: 1, v: 3, f: 0 }, sabit: ["a", "b"], tamam: (d) => d.v === 3 && d.f === 1, hedef: { v: 3, f: 1 }, cozum: ["O grubunun plazmasında anti-A ve anti-B var :: yalnızca O alır", "Rh− olduğu için :: O Rh−", "O Rh− eritrosit herkese verilebilir :: genel verici"] },
    ],
  },
  "fzy/dolasim": {
    ayarlar: [
      { ad: "h", etiket: "Kalp hızı", ilk: 75, enAz: 40, enCok: 180, adim: 5, birim: "/dk" }, { ad: "D", etiket: "Diyastol sonu hacim", ilk: 120, enAz: 80, enCok: 160, adim: 5, birim: "mL" },
      { ad: "S", etiket: "Sistol sonu hacim", ilk: 50, enAz: 20, enCok: 75, adim: 5, birim: "mL" }, { ad: "r", etiket: "Damar yarıçapı", ilk: 100, enAz: 85, enCok: 120, adim: 5, birim: "%" },
    ],
    oku: (d) => { const k = dolasim(d); return [["Atım hacmi", k.ah, "mL"], ["EF", k.ef, "%"], ["Kalp debisi", k.kd, "L/dk"], ["Direnç", k.kat, "kat"], ["OAB", k.oab, "mmHg"]]; },
    gorevler: [
      { metin: "Diyastol sonu hacim 120 mL. Ejeksiyon fraksiyonu %50 olsun.", ayar: { S: 40 }, sabit: ["h", "D", "r"], gizli: true, tamam: (d) => d.S === 60, hedef: { S: 60 }, cozum: ["Atım hacmi :: 0,50·120 = 60 mL", "Kalan hacim :: 120 − 60 = 60 mL"] },
      { metin: "Kanama: hacimler 90 ve 40 mL. Debi yine 5 L/dk olsun.", ayar: { h: 75, D: 90, S: 40 }, sabit: ["D", "S", "r"], gizli: true, tamam: (d) => d.h === 100, hedef: { h: 100 }, cozum: ["Atım hacmi :: 90 − 40 = 50 mL", "Kalp hızı :: 5000/50 = 100/dk", "Kalp atım hacmindeki düşüşü hızla karşılar :: taşikardi"] },
      { metin: "Debi 4 L/dk'ya düştü. Damarı daralt, OAB 90–110 mmHg olsun.", ayar: { h: 80, D: 90, S: 40, r: 100 }, sabit: ["h", "D", "S"], tamam: (d) => { const o = dolasim(d).oab; return o >= 90 && o <= 110; }, hedef: { r: 90 }, cozum: ["Temel denklem :: OAB = debi × direnç", "Direnç yarıçapın 4. kuvvetiyle ters orantılı :: 1/0,9⁴ ≈ 1,52 kat", "Yeni basınç :: 4·17,7·1,52 ≈ 108 mmHg"] },
    ],
  },
  "hem/tansiyon": {
    ayarlar: [
      { ad: "h", etiket: "Hasta", ilk: 0, secenekler: ["1", "2", "3"] }, { ad: "t", etiket: "Manşonu boşalt", ilk: 0, enAz: 0, enCok: 60, adim: 0.4, birim: "sn", oynat: true },
      { ad: "S", etiket: "Sistolik", ilk: 120, enAz: 80, enCok: 190, adim: 2, birim: "mmHg" }, { ad: "K", etiket: "Diyastolik", ilk: 80, enAz: 40, enCok: 120, adim: 2, birim: "mmHg" },
    ],
    oku: (d) => [["Manşon", manson(d.t), "mmHg"], ["Senin ölçümün", `${d.S}/${d.K} mmHg`], ["OAB", oab(d.S, d.K), "mmHg"]],
    gorevler: [142, 104, 168].map((s, i) => ({
      metin: ["Manşonu boşalt, sesleri dinle. Kan basıncı kaç?", "İkinci hastayı ölç.", "Bu hastada sesler bir ara kesiliyor. Kan basıncı kaç?"][i], ayar: { h: i }, sabit: ["h"],
      tamam: (d: D) => Math.abs(d.S - HASTALAR[i].s) <= 4 && Math.abs(d.K - HASTALAR[i].k) <= 4, hedef: { t: 60, S: s, K: HASTALAR[i].k },
      cozum: ["İlk duyulan ses (Faz I) sistolik basınçtır :: " + `${s} mmHg`, "Seslerin tamamen kaybolması (Faz V) diyastolik basınçtır :: " + `${HASTALAR[i].k} mmHg`, ...(i === 2 ? ["Aradaki sessizlik oskültatuvar boşluktur; önce nabızla tahmin edilir :: atlanırsa sistolik düşük bulunur"] : [])],
    })),
  },
  "isg/matris": {
    ayarlar: [{ ad: "o", etiket: "Olasılık", ilk: 3, enAz: 1, enCok: 5, adim: 1 }, { ad: "s", etiket: "Şiddet", ilk: 3, enAz: 1, enCok: 5, adim: 1 }],
    oku: (d) => [["Risk skoru", d.o * d.s], ["Düzey", DUZEYLER[duzey(d.o * d.s)]]],
    gorevler: [
      { metin: "Korkuluksuz iskele: olasılık 4, şiddet 5. Korkuluk takıldı, risk düşük düzeye insin.", ayar: { o: 4, s: 5 }, sabit: ["s"], tamam: (d) => d.o === 1, hedef: { o: 1 }, cozum: ["Önce :: 4 × 5 = 20, tolere edilemez", "Korkuluk olasılığı düşürür; düşen için sonuç yine ölümdür :: Ş = 5", "Sonra :: 1 × 5 = 5, düşük"] },
      { metin: "Olasılık 4, şiddet 4. Şiddeti değiştirmeden riski orta düzeye indir.", ayar: { o: 4, s: 4 }, sabit: ["s"], tamam: (d) => duzey(d.o * d.s) === 2, hedef: { o: 3 }, cozum: ["Şu an :: 4 × 4 = 16, yüksek", "Orta düzey 8–12 :: O = 2 ya da 3"] },
      { metin: "Skoru 10 olan iki riskten ölümle sonuçlanabileni işaretle.", ayar: { o: 5, s: 2 }, tamam: (d) => d.o === 2 && d.s === 5, hedef: { o: 2, s: 5 }, cozum: ["Aynı skor iki farklı riski gösterebilir :: 5 × 2 = 2 × 5 = 10", "Şiddeti 5 olan ölümdür; gözden kaçırılmamalı :: O = 2, Ş = 5"] },
    ],
  },
  "isg/kinney": {
    ayarlar: [{ ad: "o", etiket: "Olasılık", ilk: 2, secenekler: sec(FK.o) }, { ad: "f", etiket: "Frekans", ilk: 3, secenekler: sec(FK.f) }, { ad: "s", etiket: "Şiddet", ilk: 2, secenekler: sec(FK.s) }],
    oku: (d) => [["R", kinney(d)], ["Sınıf", FK_SINIF[kinneySinif(kinney(d))][1]]],
    gorevler: [
      { metin: "Pres: günde birkaç kez maruz kalınıyor (frekans 6), uzuv kaybı olabilir (şiddet 15). Skor 270 ise olasılık kaç?", ayar: { o: 0, f: 4, s: 3 }, sabit: ["f", "s"], gizli: true, tamam: (d) => d.o === 3, hedef: { o: 3 }, cozum: ["Çarpımı yaz :: O·6·15 = 270", "Olasılığı bul :: O = 3, nadir fakat olabilir"] },
      { metin: "Aynı pres. Önlemle risk 20–70 arasına (olası risk) insin.", ayar: { o: 3, f: 4, s: 3 }, sabit: ["f", "s"], tamam: (d) => kinneySinif(kinney(d)) === 1, hedef: { o: 1 }, cozum: ["F·Ş değişmiyor :: 6·15 = 90", "Otomatik besleme olasılığı düşürür :: 0,5·90 = 45"] },
      { metin: "Raf sayımı: haftada bir, nadir fakat olabilir, sonucu ölüm. Puanları seç.", ayar: { o: 2, f: 1, s: 3 }, gizli: true, tamam: (d) => d.o === 3 && d.f === 3 && d.s === 4, hedef: { o: 3, f: 3, s: 4 }, cozum: ["Nadir fakat olabilir :: O = 3", "Haftada bir :: F = 3", "Ölüm :: Ş = 40", "Skor :: 3·3·40 = 360, yüksek risk"] },
    ],
  },
  "isg/gurultu": {
    ayarlar: [{ ad: "L", etiket: "Bir makinenin düzeyi", ilk: 88, enAz: 78, enCok: 100, adim: 1, birim: "dB(A)" }, { ad: "n", etiket: "Makine sayısı", ilk: 1, enAz: 1, enCok: 10, adim: 1 }, { ad: "t", etiket: "Günlük süre", ilk: 8, enAz: 0.5, enCok: 8, adim: 0.5, birim: "saat" }],
    oku: (d) => [["Ortam", ortamDb(d), "dB(A)"], ["Günlük maruziyet", gunlukDb(d), "dB(A)"]],
    gorevler: [
      { metin: "90 dB(A)'lik makinelerden kaç tanesi birlikte 100 dB(A) yapar?", ayar: { L: 90, n: 1, t: 8 }, sabit: ["L", "t"], gizli: true, tamam: (d) => d.n === 10, hedef: { n: 10 }, cozum: ["Eşit kaynaklar :: L = 90 + 10·log n", "10 dB artış :: log n = 1 ⇒ n = 10"] },
      { metin: "Ortam 94 dB(A). Günlük maruziyet 85'i aşmasın: en çok kaç saat?", ayar: { L: 94, n: 1, t: 8 }, sabit: ["L", "n"], gizli: true, tamam: (d) => d.t === 1, hedef: { t: 1 }, cozum: ["Her 3 dB için süre yarıya iner :: 94 − 85 = 9 dB", "Üç kez yarıla :: 8 → 4 → 2 → 1 saat"] },
      { metin: "85 dB(A)'lik iki makine yan yana. 85'i aşmadan en uzun süre?", ayar: { L: 85, n: 2, t: 8 }, sabit: ["L", "n"], tamam: (d) => d.t === 4, hedef: { t: 4 }, cozum: ["İki eşit kaynak 3 dB ekler :: 85 + 3 = 88 dB(A)", "3 dB için süre yarıya iner :: 4 saat"] },
    ],
  },
  "isg/kaldirma": {
    ayarlar: [
      { ad: "y", etiket: "Yük", ilk: 15, enAz: 1, enCok: 30, adim: 0.5, birim: "kg" }, { ad: "H", etiket: "Yatay uzaklık (H)", ilk: 40, enAz: 25, enCok: 60, adim: 1, birim: "cm" }, { ad: "V", etiket: "Yükseklik (V)", ilk: 50, enAz: 0, enCok: 170, adim: 5, birim: "cm" },
      { ad: "D", etiket: "Kaldırma mesafesi (D)", ilk: 60, enAz: 25, enCok: 170, adim: 5, birim: "cm" }, { ad: "A", etiket: "Gövde dönmesi (A)", ilk: 30, enAz: 0, enCok: 135, adim: 5, birim: "°" },
    ],
    oku: (d) => { const k = niosh(d); return [["RWL", k.rwl, "kg"], ["LI", d.y / k.rwl], ...["HM", "VM", "DM", "AM"].map((a, i) => [a, k.c[i]] as [string, number])]; },
    gorevler: [
      { metin: "15 kg'lık koli. Yalnızca vücuda yaklaştırarak LI'yi 1'e indir.", sabit: ["y", "V", "D", "A"], tamam: (d) => d.y / niosh(d).rwl <= 1, hedef: { H: 28 }, cozum: ["Diğer çarpanlar sabit :: 23·0,925·0,895·0,904 ≈ 17,2", "RWL 15 kg olmalı :: 17,2·25/H ≥ 15", "Uzaklığı bul :: H ≤ 28 cm"] },
      { metin: "İdeal duruşu kur: önerilen sınır 23 kg olsun.", sabit: ["y"], tamam: (d) => niosh(d).rwl > 22.99, hedef: { H: 25, V: 75, D: 25, A: 0 }, cozum: ["Bütün çarpanlar 1 olmalı :: H = 25, V = 75, D = 25 cm, A = 0°", "Sınır yük sabitine eşit olur :: RWL = 23 kg"] },
      { metin: "Yatay uzaklık 50 cm, diğer koşullar ideal. LI 1 olacak yükü bul.", ayar: { H: 50, V: 75, D: 25, A: 0, y: 20 }, sabit: ["H", "V", "D", "A"], gizli: true, tamam: (d) => d.y === 11.5, hedef: { y: 11.5 }, cozum: ["Yatay çarpan :: HM = 25/50 = 0,5", "Sınır :: 23·0,5 = 11,5 kg"] },
    ],
  },
  "bes/enerji": {
    ayarlar: [{ ad: "k", etiket: "Karbonhidrat", ilk: 250, enAz: 0, enCok: 450, adim: 5, birim: "g" }, { ad: "p", etiket: "Protein", ilk: 75, enAz: 0, enCok: 200, adim: 5, birim: "g" }, { ad: "y", etiket: "Yağ", ilk: 65, enAz: 0, enCok: 150, adim: 1, birim: "g" }],
    oku: (d) => { const e = enerji(d); return [["Enerji", e.t, "kkal"], ["Karbonhidrat", e.pay[0], "%"], ["Protein", e.pay[1], "%"], ["Yağ", e.pay[2], "%"]]; },
    gorevler: [
      { metin: "Protein 75 g, yağ 65 g. Karbonhidratla enerjiyi 2000 kkal'ye tamamla (±15).", ayar: { k: 150, p: 75, y: 65 }, sabit: ["p", "y"], gizli: true, tamam: (d) => Math.abs(enerji(d).t - 2000) <= 15, hedef: { k: 280 }, cozum: ["Protein ve yağın enerjisi :: 75·4 + 65·9 = 885 kkal", "Kalan enerji :: 2000 − 885 = 1115 kkal", "Grama çevir :: 1115/4 ≈ 280 g"] },
      { metin: "Karbonhidrat 300 g, protein 90 g. Yağın payı %30'u geçmesin: en çok kaç gram?", ayar: { k: 300, p: 90, y: 100 }, sabit: ["k", "p"], gizli: true, tamam: (d) => d.y === 74, hedef: { y: 74 }, cozum: ["Diğerlerinin enerjisi :: 300·4 + 90·4 = 1560 kkal", "Bu, toplamın %70'i olmalı :: toplam = 1560/0,70 ≈ 2229 kkal", "Yağ :: 2229·0,30/9 ≈ 74 g"] },
      { metin: "1800 kkal'lik plan: %50 karbonhidrat, %20 protein, %30 yağ.", ayar: { k: 150, p: 50, y: 40 }, gizli: true, tamam: (d) => d.k === 225 && d.p === 90 && d.y === 60, hedef: { k: 225, p: 90, y: 60 }, cozum: ["Karbonhidrat :: 900/4 = 225 g", "Protein :: 360/4 = 90 g", "Yağ :: 540/9 = 60 g"] },
    ],
  },
  "bes/bki": {
    ayarlar: [{ ad: "k", etiket: "Ağırlık", ilk: 70, enAz: 35, enCok: 140, adim: 1, birim: "kg" }, { ad: "b", etiket: "Boy", ilk: 170, enAz: 140, enCok: 200, adim: 1, birim: "cm" }],
    oku: (d) => [["BKİ", bki(d), "kg/m²"], ["Sınıf", BKI_SINIF.find(([u]) => bki(d) < u)![1]]],
    gorevler: [
      { metin: "170 cm boyunda, 95 kg. Normal sınıfa girmesi için en çok kaç kg olmalı?", ayar: { k: 95, b: 170 }, sabit: ["b"], gizli: true, tamam: (d) => d.k === 72, hedef: { k: 72 }, cozum: ["Boyun karesi :: 1,70² = 2,89", "Üst sınır :: 25·2,89 = 72,25 kg", "BKİ 25'in altında kalmalı :: 72 kg"] },
      { metin: "160 cm. Zayıf sayılmayacağı en düşük ağırlığı bul.", ayar: { k: 40, b: 160 }, sabit: ["b"], gizli: true, tamam: (d) => d.k === 48, hedef: { k: 48 }, cozum: ["Boyun karesi :: 1,60² = 2,56", "Alt sınır :: 18,5·2,56 = 47,4 kg", "Tam sayı olarak :: 48 kg"] },
      { metin: "90 kg ve BKİ 30. Boyu kaç cm?", ayar: { k: 90, b: 160 }, sabit: ["k"], gizli: true, tamam: (d) => d.b === 173, hedef: { b: 173 }, cozum: ["Boyun karesi :: 90/30 = 3", "Boy :: √3 ≈ 1,73 m"] },
    ],
  },
  "bes/kh": {
    ayarlar: [
      { ad: "c", etiket: "Mercimek çorbası", ilk: 1, enAz: 0, enCok: 2, adim: 1, birim: "kepçe" }, { ad: "p", etiket: "Bulgur pilavı", ilk: 3, enAz: 0, enCok: 9, adim: 3, birim: "kaşık" }, { ad: "y", etiket: "Yoğurt", ilk: 1, enAz: 0, enCok: 2, adim: 1, birim: "kâse" },
      { ad: "s", etiket: "Salata", ilk: 1, enAz: 0, enCok: 2, adim: 1, birim: "porsiyon" }, { ad: "g", etiket: "Yemek öncesi glukoz", ilk: 120, enAz: 120, enCok: 320, adim: 10, birim: "mg/dL" }, { ad: "u", etiket: "İnsülin", ilk: 0, enAz: 0, enCok: 12, adim: 1, birim: "ünite" },
    ],
    oku: (d) => [["Karbonhidrat", ogunKh(d), "g"], ["Değişim", ogunKh(d) / 15], ["Gereken insülin", doz(d), "ünite"]],
    gorevler: [
      { metin: "Bir kâse yoğurt ve bir salata var. Öğünü 4 karbonhidrat değişimine tamamla.", ayar: { c: 0, p: 0 }, sabit: ["y", "s", "g", "u"], gizli: true, tamam: (d) => yakin(ogunKh(d), 60), hedef: { c: 1, p: 6 }, cozum: ["4 değişim :: 4·15 = 60 g", "Yoğurt ve salata :: 10 + 5 = 15 g", "Kalan 45 g :: 1 kepçe çorba + 6 kaşık pilav"] },
      { metin: "Oran 1:15, düzeltme faktörü 50, hedef glukoz 120. Glukoz 220 iken bu öğüne kaç ünite?", ayar: { c: 1, p: 6, y: 1, s: 1, g: 220, u: 0 }, sabit: ["c", "p", "y", "s", "g"], gizli: true, tamam: (d) => d.u === 6, hedef: { u: 6 }, cozum: ["Öğün insülini :: 60/15 = 4 ünite", "Düzeltme insülini :: (220 − 120)/50 = 2 ünite", "Toplam :: 6 ünite"] },
      { metin: "Aynı oranlar. Yalnızca bir kepçe çorba içecek, glukoz 170. Kaç ünite?", ayar: { c: 1, p: 0, y: 0, s: 0, g: 170, u: 0 }, sabit: ["c", "p", "y", "s", "g"], gizli: true, tamam: (d) => d.u === 2, hedef: { u: 2 }, cozum: ["Öğün insülini :: 15/15 = 1 ünite", "Düzeltme insülini :: (170 − 120)/50 = 1 ünite", "Toplam :: 2 ünite"] },
    ],
  },
  "bes/tuz": {
    ayarlar: [
      { ad: "e", etiket: "Ekmek", ilk: 2, enAz: 0, enCok: 6, adim: 1, birim: "dilim" }, { ad: "p", etiket: "Beyaz peynir (30 g)", ilk: 2, enAz: 0, enCok: 4, adim: 1, birim: "dilim" }, { ad: "z", etiket: "Zeytin", ilk: 6, enAz: 0, enCok: 12, adim: 1, birim: "tane" },
      { ad: "c", etiket: "Hazır çorba", ilk: 0, enAz: 0, enCok: 2, adim: 1, birim: "kâse" }, { ad: "t", etiket: "Turşu", ilk: 0, enAz: 0, enCok: 4, adim: 1, birim: "tane" }, { ad: "a", etiket: "Ayran", ilk: 0, enAz: 0, enCok: 3, adim: 1, birim: "kâse" },
    ],
    oku: (d) => [["Sodyum", sodyum(d), "mg"], ["Tuz karşılığı", sodyum(d) * 0.0025, "g"]],
    gorevler: [
      { metin: "Kahvaltı 1490 mg sodyum. Peynir ve zeytin tabakta kalsın, 800 mg'ın altına in.", sabit: ["e", "c", "t", "a"], tamam: (d) => sodyum(d) < 800 && d.p > 0 && d.z > 0, hedef: { p: 1, z: 1 }, cozum: ["Ekmek :: 2·160 = 320 mg", "Bir dilim peynir :: 360 mg, toplam 680 mg", "Zeytine kalan pay :: 1 tane, 75 mg"] },
      { metin: "Bir günün listesi. Tek bir besini çıkararak 2000 mg'ın altına in.", ayar: GUN, tamam: (d) => sodyum(d) < 2000 && TUZLULAR.filter(([a]) => d[a] !== GUN[a]).length === 1, hedef: { c: 0 }, cozum: ["Toplam :: 640 + 360 + 300 + 850 + 270 + 240 = 2660 mg", "En az 660 mg azalmalı :: tek başına yeten hazır çorba", "Yeni toplam :: 2660 − 850 = 1810 mg"] },
      { metin: "Yüksek riskli hasta: çorba, ayran ve en az 2 dilim ekmek kalsın, 1500 mg'ı aşma.", ayar: GUN, tamam: (d) => sodyum(d) <= 1500 && d.c > 0 && d.a > 0 && d.e >= 2, hedef: { e: 2, p: 0, z: 0, t: 0 }, cozum: ["Kalması istenenler :: 850 + 240 + 320 = 1410 mg", "Peynir ve turşuya yer kalmaz, en çok 1 zeytin sığar :: 1500 − 1410 = 90 mg"] },
    ],
  },
};
