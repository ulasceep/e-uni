import type { D, Deney } from "../deney";

const yakin = (a: number, b: number, t = 1e-6) => Math.abs(a - b) <= t;
const der = Math.PI / 180;
export const bileske = (d: D) => { const x = d.F1 + d.F2 * Math.cos(d.t * der), y = d.F2 * Math.sin(d.t * der); return { x, y, R: Math.hypot(x, y) }; };
export const uckuvvet = (d: D) => { const k = [[d.F1, 0], [d.F2, d.t2], [d.F3, d.t3]].map(([F, t]) => [F * Math.cos(t * der), F * Math.sin(t * der)]); return { k, x: k[0][0] + k[1][0] + k[2][0], y: k[0][1] + k[1][1] + k[2][1] }; };
/** Basit kiriş, L = 6 m: P (kN) a noktasında, w (kN/m) boydan boya */
export const L = 6;
export const kiris = (d: D) => { const P = d.P, w = d.w ?? 0, Rb = (P * d.a) / L + (w * L) / 2, Ra = P + w * L - Rb; return { Ra, Rb, V: (x: number) => Ra - w * x - (x > d.a ? P : 0), M: (x: number) => Ra * x - (w * x * x) / 2 - (x > d.a ? P * (x - d.a) : 0) }; };
export const enBuyukMoment = (d: D) => { const { M } = kiris(d); let m = 0; for (let i = 0; i <= 600; i++) m = Math.max(m, M((i * L) / 600)); return m; };
export const mohr = (d: D) => { const o = (d.x + d.y) / 2, f = (d.x - d.y) / 2, t = 2 * d.t * der; return { o, R: Math.hypot(f, d.s), sx: o + f * Math.cos(t) + d.s * Math.sin(t), sy: o - f * Math.cos(t) - d.s * Math.sin(t), txy: -f * Math.sin(t) + d.s * Math.cos(t) }; };
export const KOLON = [1, 2, 0.7, 0.5];
export const euler = (d: D) => (Math.PI ** 2 * 200e9 * ((Math.PI * (d.d / 1000) ** 4) / 64)) / (KOLON[d.u] * d.L) ** 2 / 1000; // kN
/** Yumuşak çelik çekme eğrisi: ölçeksiz şema (yatay eksen 0–100) */
export const cekme = (e: number) => (e <= 15 ? (e / 15) * 250 : e <= 25 ? 250 : e <= 65 ? 400 - 150 * ((65 - e) / 40) ** 2 : 400 - 80 * ((e - 65) / 30) ** 2);
export const cekmeBolgesi = (e: number) => (e <= 15 ? "Elastik" : e <= 25 ? "Akma" : e < 65 ? "Pekleşme" : e < 95 ? "Boyun verme" : "Kopma");
const sehim = (d: D) => (d.P * 1000 * d.L ** 3) / (48 * 10e9 * ((0.1 * (d.h / 100) ** 3) / 12)) * 1000; // mm; ahşap E = 10 GPa, b = 10 cm
const cekmeGerilmesi = (d: D) => (d.F * 1000) / ((Math.PI * d.d * d.d) / 4);
const burulma = (d: D) => (16 * d.T * 1e6) / (Math.PI * d.d ** 3);
export const burulmaAcisi = (d: D) => (d.T * 1000) / (80e9 * ((Math.PI * (d.d / 1000) ** 4) / 32)) / der;
const surtunmeAyarlari = [{ ad: "t", etiket: "Eğim açısı", ilk: 10, enAz: 0, enCok: 60, adim: 1, birim: "°" }, { ad: "m", etiket: "μ", ilk: 0.5, enAz: 0.1, enCok: 1, adim: 0.05 }];
export const kayar = (d: D) => Math.tan(d.t * der) > d.m + 1e-9;
const kesitAyarlari = [{ ad: "b", etiket: "Genişlik b", ilk: 10, enAz: 4, enCok: 20, adim: 1, birim: "cm" }, { ad: "h", etiket: "Yükseklik h", ilk: 10, enAz: 4, enCok: 30, adim: 1, birim: "cm" }];
export const atalet = (d: D) => (d.b * d.h ** 3) / 12;
const egilme = (d: D) => (6 * d.M * 1e6) / (d.b * 10 * (d.h * 10) ** 2);

export const KUVVET: Record<string, Deney> = {
  "kuv/bileske": {
    ayarlar: [{ ad: "F1", etiket: "F₁", ilk: 3, enAz: 0, enCok: 10, adim: 1, birim: "N" }, { ad: "F2", etiket: "F₂", ilk: 4, enAz: 0, enCok: 10, adim: 1, birim: "N" }, { ad: "t", etiket: "Aradaki açı", ilk: 30, enAz: 0, enCok: 180, adim: 5, birim: "°" }],
    oku: (d) => [["Bileşke", bileske(d).R, "N"]],
    gorevler: [
      { metin: "F₁ = 3 N, F₂ = 4 N. Bileşke 5 N olsun.", ayar: { F1: 3, F2: 4, t: 30 }, sabit: ["F1", "F2"], tamam: (d) => d.t === 90, hedef: { t: 90 }, cozum: ["Kosinüs teoremini yaz :: R² = 9 + 16 + 24 cos θ = 25", "cos θ sıfır olmalı :: θ = 90°"] },
      { metin: "İki kuvvet de 6 N. Bileşke yine 6 N olsun.", ayar: { F1: 6, F2: 6, t: 30 }, sabit: ["F1", "F2"], gizli: true, tamam: (d) => d.t === 120, hedef: { t: 120 }, cozum: ["Kosinüs teoremini yaz :: 36 = 36 + 36 + 72 cos θ", "Açıyı bul :: cos θ = −1/2 ⇒ θ = 120°"] },
      { metin: "F₁ = 8 N, F₂ = 5 N. Bileşke en küçük olsun.", ayar: { F1: 8, F2: 5, t: 60 }, sabit: ["F1", "F2"], gizli: true, tamam: (d) => d.t === 180, hedef: { t: 180 }, cozum: ["Zıt yönlü kuvvetler birbirini götürür :: R = 8 − 5 = 3 N, θ = 180°"] },
    ],
  },
  "kuv/denge": {
    ayarlar: [
      { ad: "F1", etiket: "F₁ (0°)", ilk: 30, enAz: 0, enCok: 100, adim: 5, birim: "N" }, { ad: "F2", etiket: "F₂", ilk: 40, enAz: 0, enCok: 100, adim: 5, birim: "N" }, { ad: "t2", etiket: "F₂ açısı", ilk: 90, enAz: 0, enCok: 355, adim: 5, birim: "°" },
      { ad: "F3", etiket: "F₃", ilk: 30, enAz: 0, enCok: 100, adim: 5, birim: "N" }, { ad: "t3", etiket: "F₃ açısı", ilk: 180, enAz: 0, enCok: 359, adim: 1, birim: "°" },
    ],
    oku: (d) => { const u = uckuvvet(d); return [["ΣFx", u.x, "N"], ["ΣFy", u.y, "N"]]; },
    gorevler: [
      { metin: "F₃'ü ayarla, halka dengede kalsın.", ayar: { F1: 30, F2: 40, t2: 90, F3: 30, t3: 180 }, sabit: ["F1", "F2", "t2"], tamam: (d) => Math.hypot(uckuvvet(d).x, uckuvvet(d).y) < 2, hedef: { F3: 50, t3: 233 }, cozum: ["Bileşenlerin toplamı sıfır olmalı :: F₃x = −30, F₃y = −40", "Büyüklüğü bul :: F₃ = √(30² + 40²) = 50 N", "Yönü bul (üçüncü bölge) :: θ = 180° + 53° = 233°"] },
      { metin: "F₁ = F₂ = 50 N, aralarındaki açı 120°. Dengeleyen F₃'ü bul.", ayar: { F1: 50, F2: 50, t2: 120, F3: 20, t3: 180 }, sabit: ["F1", "F2", "t2"], gizli: true, tamam: (d) => Math.hypot(uckuvvet(d).x, uckuvvet(d).y) < 2, hedef: { F3: 50, t3: 240 }, cozum: ["Bileşkeyi bul :: R = 50 N, yönü 60°", "Dengeleyen kuvvet tam tersidir :: F₃ = 50 N, 240°"] },
    ],
  },
  "kuv/moment": {
    ayarlar: [{ ad: "F", etiket: "Kuvvet", ilk: 100, enAz: 10, enCok: 200, adim: 10, birim: "N" }, { ad: "r", etiket: "Kol", ilk: 0.4, enAz: 0.1, enCok: 1, adim: 0.05, birim: "m" }, { ad: "t", etiket: "Kolla açı", ilk: 30, enAz: 0, enCok: 180, adim: 5, birim: "°" }],
    oku: (d) => [["Dik uzaklık", d.r * Math.sin(d.t * der), "m"], ["Moment", d.F * d.r * Math.sin(d.t * der), "N·m"]],
    gorevler: [
      { metin: "F = 100 N, kol 0,4 m. Momenti en büyük yap.", ayar: { F: 100, r: 0.4, t: 30 }, sabit: ["F", "r"], tamam: (d) => d.t === 90, hedef: { t: 90 }, cozum: ["Momenti yaz :: M = F·r·sin θ", "sin θ en büyük olsun :: θ = 90° ⇒ M = 40 N·m"] },
      { metin: "F = 100 N, kol 0,5 m. Moment 25 N·m olsun.", ayar: { F: 100, r: 0.5, t: 90 }, sabit: ["F", "r"], gizli: true, tamam: (d) => d.t === 30 || d.t === 150, hedef: { t: 30 }, cozum: ["Yerine koy :: 25 = 100·0,5·sin θ", "Açıyı bul :: sin θ = 0,5 ⇒ θ = 30° ya da 150°"] },
      { metin: "80 N'luk dik kuvvetle 60 N·m elde et.", ayar: { F: 80, r: 0.3, t: 90 }, sabit: ["F", "t"], gizli: true, tamam: (d) => yakin(d.r, 0.75), hedef: { r: 0.75 }, cozum: ["Kolu bul :: r = M/F = 60/80 = 0,75 m"] },
    ],
  },
  "kuv/mesnet": {
    ayarlar: [{ ad: "P", etiket: "Yük", ilk: 12, enAz: 0, enCok: 20, adim: 1, birim: "kN" }, { ad: "a", etiket: "A'dan uzaklık", ilk: 1, enAz: 0, enCok: 6, adim: 0.5, birim: "m" }],
    oku: (d) => [["A mesneti", kiris(d).Ra, "kN"], ["B mesneti", kiris(d).Rb, "kN"]],
    gorevler: [
      { metin: "6 m'lik kirişte P = 12 kN. İki mesnet eşit yük taşısın.", ayar: { P: 12, a: 1 }, sabit: ["P"], tamam: (d) => d.a === 3, hedef: { a: 3 }, cozum: ["Yük ortadaysa simetri var :: A = B = 12/2 = 6 kN"] },
      { metin: "A mesneti 8 kN taşısın.", ayar: { P: 12, a: 5 }, sabit: ["P"], gizli: true, tamam: (d) => d.a === 2, hedef: { a: 2 }, cozum: ["Düşey denge :: B = 12 − 8 = 4 kN", "A'ya göre moment :: 12·a = 4·6 ⇒ a = 2 m"] },
      { metin: "P = 18 kN iken B mesneti 15 kN taşısın.", ayar: { P: 18, a: 1 }, sabit: ["P"], gizli: true, tamam: (d) => d.a === 5, hedef: { a: 5 }, cozum: ["A'ya göre moment :: 18·a = 15·6 ⇒ a = 5 m"] },
    ],
  },
  "kuv/kiris": {
    ayarlar: [{ ad: "P", etiket: "Tekil yük P", ilk: 12, enAz: 0, enCok: 20, adim: 1, birim: "kN" }, { ad: "a", etiket: "P'nin yeri", ilk: 1, enAz: 0.5, enCok: 5.5, adim: 0.5, birim: "m" }, { ad: "w", etiket: "Yayılı yük w", ilk: 0, enAz: 0, enCok: 6, adim: 0.5, birim: "kN/m" }],
    oku: (d) => [["A mesneti", kiris(d).Ra, "kN"], ["B mesneti", kiris(d).Rb, "kN"], ["En büyük moment", enBuyukMoment(d), "kNm"]],
    gorevler: [
      { metin: "P = 12 kN ile en büyük moment 18 kNm olsun.", ayar: { P: 12, a: 1, w: 0 }, sabit: ["P", "w"], tamam: (d) => d.a === 3, hedef: { a: 3 }, cozum: ["Tekil yükte tepe değeri :: M = P·a·(L − a)/L", "Yük ortadayken :: M = 12·3·3/6 = 18 kNm"] },
      { metin: "Tekil yük yok. Aynı momenti yayılı yükle elde et.", ayar: { P: 0, a: 3, w: 1 }, sabit: ["P", "a"], gizli: true, tamam: (d) => d.w === 4, hedef: { w: 4 }, cozum: ["Yayılı yükte tepe değeri :: M = wL²/8", "w'yi bul :: 18 = w·36/8 ⇒ w = 4 kN/m"] },
      { metin: "P = 9 kN. Yükün sağında kesme kuvveti −6 kN olsun.", ayar: { P: 9, a: 2, w: 0 }, sabit: ["P", "w"], gizli: true, tamam: (d) => d.a === 4, hedef: { a: 4 }, cozum: ["Sağdaki kesme B tepkisinin eksi değeridir :: V = −B = −6 kN", "Momentten :: 9·a = 6·6 ⇒ a = 4 m"] },
    ],
  },
  "kuv/kafes": {
    ayarlar: [{ ad: "P", etiket: "Yük", ilk: 20, enAz: 10, enCok: 50, adim: 10, birim: "kN" }, { ad: "t", etiket: "Taban açısı", ilk: 60, enAz: 15, enCok: 75, adim: 5, birim: "°" }],
    oku: (d) => [["Eğik çubuklar (basınç)", d.P / (2 * Math.sin(d.t * der)), "kN"], ["Alt çubuk (çekme)", d.P / (2 * Math.tan(d.t * der)), "kN"]],
    gorevler: [
      { metin: "P = 20 kN. Eğik çubuklarda da 20 kN basınç oluşsun.", ayar: { P: 20, t: 60 }, sabit: ["P"], tamam: (d) => d.t === 30, hedef: { t: 30 }, cozum: ["Tepe düğümünde düşey denge :: 2F sin θ = 20", "F = 20 olsun :: sin θ = 0,5 ⇒ θ = 30°"] },
      { metin: "P = 40 kN. Alt çubukta 20 kN çekme oluşsun.", ayar: { P: 40, t: 60 }, sabit: ["P"], gizli: true, tamam: (d) => d.t === 45, hedef: { t: 45 }, cozum: ["Mesnet düğümünde :: F sin θ = 20, F cos θ = 20", "Oranla :: tan θ = 1 ⇒ θ = 45°"] },
    ],
  },
  "kuv/surtunme": {
    ayarlar: surtunmeAyarlari,
    oku: (d) => [["tan θ", Math.tan(d.t * der)], ["Durum", kayar(d) ? "kayıyor" : "duruyor"]],
    gorevler: [
      { metin: "μ = 0,5. Bloğun kaymaya başladığı en küçük açıyı bul.", ayar: { t: 10, m: 0.5 }, sabit: ["m"], tamam: (d) => d.t === 27, hedef: { t: 27 }, cozum: ["Sınırda sürtünme tam yeter :: mg sin θ = μ·mg cos θ", "Açıyı bul :: tan θ = 0,5 ⇒ θ ≈ 26,6°"] },
      { metin: "Eğim 30°. Bloğu durduran en küçük μ kaç?", ayar: { t: 30, m: 0.2 }, sabit: ["t"], gizli: true, tamam: (d) => yakin(d.m, 0.6), hedef: { m: 0.6 }, cozum: ["Durma koşulu :: μ ≥ tan 30° ≈ 0,577", "Sürgüde onu geçen ilk değer :: μ = 0,60"] },
    ],
  },
  "fiz/egik": {
    ayarlar: surtunmeAyarlari,
    oku: (d) => [["Eğim boyunca ağırlık", 10 * Math.sin(d.t * der), "N/kg"], ["En büyük sürtünme", 10 * d.m * Math.cos(d.t * der), "N/kg"], ["İvme", kayar(d) ? 10 * (Math.sin(d.t * der) - d.m * Math.cos(d.t * der)) : 0, "m/s²"]],
    gorevler: [
      { metin: "μ = 0,5. Bloğun kaymaya başladığı en küçük açıyı bul.", ayar: { t: 10, m: 0.5 }, sabit: ["m"], tamam: (d) => d.t === 27, hedef: { t: 27 }, cozum: ["Sınırda iki kuvvet eşittir :: mg sin θ = μ·mg cos θ", "Açıyı bul :: tan θ = 0,5 ⇒ θ ≈ 26,6°"] },
      { metin: "Eğim 37° (sin 0,6; cos 0,8). İvme 2 m/s² olsun (g = 10).", ayar: { t: 37, m: 0.2 }, sabit: ["t"], gizli: true, tamam: (d) => yakin(d.m, 0.5), hedef: { m: 0.5 }, cozum: ["Hareket denklemini yaz :: a = g(sin θ − μ cos θ)", "Yerine koy :: 2 = 10(0,6 − 0,8μ)", "μ'yü bul :: μ = 0,5"] },
      { metin: "Eğim 30° iken blok kaymasın: en küçük μ kaç?", ayar: { t: 30, m: 0.2 }, sabit: ["t"], gizli: true, tamam: (d) => yakin(d.m, 0.6), hedef: { m: 0.6 }, cozum: ["Durma koşulu :: μ ≥ tan 30° ≈ 0,577"] },
    ],
  },
  "kuv/atalet": {
    ayarlar: kesitAyarlari,
    oku: (d) => [["Alan", d.b * d.h, "cm²"], ["I (yatay eksen)", atalet(d), "cm⁴"]],
    gorevler: [
      { metin: "Alan 100 cm² kalsın, atalet momenti 4 katına çıksın.", ayar: { b: 10, h: 10 }, tamam: (d) => d.b * d.h === 100 && d.h === 20, hedef: { b: 5, h: 20 }, cozum: ["Alanla yaz :: I = bh³/12 = A·h²/12", "A sabitken 4 kat için h 2 katına çıkar :: h = 20, b = 5"] },
      { metin: "b = 12 cm iken I = 1000 cm⁴ olsun.", ayar: { b: 12, h: 20 }, sabit: ["b"], gizli: true, tamam: (d) => d.h === 10, hedef: { h: 10 }, cozum: ["Formüle koy :: 12·h³/12 = 1000", "h'yi bul :: h = 10 cm"] },
    ],
  },
  "muk/egilme": {
    ayarlar: [{ ad: "M", etiket: "Moment", ilk: 20, enAz: 5, enCok: 40, adim: 5, birim: "kNm" }, ...kesitAyarlari],
    oku: (d) => [["Alan", d.b * d.h, "cm²"], ["En büyük gerilme", egilme(d), "MPa"]],
    gorevler: [
      { metin: "M = 20 kNm, b = 10 cm. Gerilme 120 MPa'yı geçmesin: en küçük h kaç?", ayar: { M: 20, b: 10, h: 6 }, sabit: ["M", "b"], tamam: (d) => d.h === 10, hedef: { h: 10 }, cozum: ["Dikdörtgen kesitte :: σ = 6M/(bh²)", "Yerine koy :: 120 = 6·20·10⁶/(100·h²)", "h'yi bul :: h² = 10⁴ mm² ⇒ h = 100 mm = 10 cm"] },
      { metin: "Malzemeyi artırmadan (120 cm²) gerilmeyi yarıya indir.", ayar: { M: 20, b: 10, h: 12 }, sabit: ["M"], tamam: (d) => d.b * d.h === 120 && d.h >= 24, hedef: { b: 5, h: 24 }, cozum: ["Alanla yaz :: σ = 6M/(A·h)", "A sabitken yarısı için h 2 katına çıkar :: h = 24, b = 5"] },
    ],
  },
  "muk/cubuk": {
    ayarlar: [{ ad: "F", etiket: "Kuvvet", ilk: 50, enAz: 10, enCok: 200, adim: 10, birim: "kN" }, { ad: "d", etiket: "Çap", ilk: 12, enAz: 8, enCok: 60, adim: 1, birim: "mm" }],
    oku: (d) => [["Gerilme", cekmeGerilmesi(d), "MPa"], ["Emniyet katsayısı (akma 250 MPa)", 250 / cekmeGerilmesi(d)]],
    gorevler: [
      { metin: "F = 50 kN. Gerilme 160 MPa'yı geçmesin: en küçük çap kaç mm?", ayar: { F: 50, d: 12 }, sabit: ["F"], tamam: (d) => d.d === 20, hedef: { d: 20 }, cozum: ["Gerekli alanı bul :: A = 50 000/160 = 312,5 mm²", "Çapı bul :: d = √(4A/π) = 19,9 ⇒ 20 mm"] },
      { metin: "F = 100 kN. Emniyet katsayısı en az 2 olsun: en küçük çap?", ayar: { F: 100, d: 20 }, sabit: ["F"], gizli: true, tamam: (d) => d.d === 32, hedef: { d: 32 }, cozum: ["İzin verilen gerilme :: 250/2 = 125 MPa", "Gerekli alan :: A = 100 000/125 = 800 mm²", "Çapı bul :: d = √(4·800/π) = 31,9 ⇒ 32 mm"] },
    ],
  },
  "muk/cekme": {
    ayarlar: [{ ad: "e", etiket: "Uzama", ilk: 5, enAz: 0, enCok: 95, adim: 1, oynat: true }],
    oku: (d) => [["Bölge", cekmeBolgesi(d.e)], ["Gerilme", cekme(d.e), "MPa"], ["Yük kalkınca", d.e <= 15 ? "ilk boyuna döner" : d.e < 95 ? "kalıcı uzama kalır" : "koptu"]],
    gorevler: [
      { metin: "Numuneyi yükle; yük kalkınca hâlâ ilk boyuna döneceği en son noktada dur.", tamam: (d) => d.e >= 13 && d.e <= 15, hedef: { e: 15 }, cozum: ["Elastik bölgenin sonu, akmanın başıdır :: σ = E·ε, σ_ak = 250 MPa"] },
      { metin: "En büyük gerilmeye (çekme dayanımına) ulaş.", tamam: (d) => yakin(d.e, 65, 2), hedef: { e: 65 }, cozum: ["Eğrinin tepesi çekme dayanımıdır :: σ_ç = 400 MPa"] },
      { metin: "Numunede boyun oluştur ama koparma.", tamam: (d) => d.e > 67 && d.e < 95, hedef: { e: 80 }, cozum: ["Tepeden sonra kesit bir yerde daralır, mühendislik gerilmesi düşer :: 65 < uzama < 95"] },
    ],
  },
  "muk/burulma": {
    ayarlar: [{ ad: "T", etiket: "Burulma momenti", ilk: 1, enAz: 0.2, enCok: 5, adim: 0.2, birim: "kNm" }, { ad: "d", etiket: "Mil çapı", ilk: 30, enAz: 20, enCok: 100, adim: 1, birim: "mm" }],
    oku: (d) => [["En büyük kayma gerilmesi", burulma(d), "MPa"], ["1 m'de dönme", burulmaAcisi(d), "°"]],
    gorevler: [
      { metin: "T = 1 kNm. Kayma gerilmesi 60 MPa'yı geçmesin: en küçük çap?", ayar: { T: 1, d: 30 }, sabit: ["T"], tamam: (d) => d.d === 44, hedef: { d: 44 }, cozum: ["Dolu milde :: τ = 16T/(πd³)", "Çapı bul :: d³ = 16·10⁶/(π·60) = 84 883", "Küp kökünü al :: d = 43,9 ⇒ 44 mm"] },
      { metin: "d = 40 mm'deki gerilmeyi sekizde birine indir.", ayar: { T: 1, d: 40 }, sabit: ["T"], gizli: true, tamam: (d) => d.d === 80, hedef: { d: 80 }, cozum: ["Gerilme çapın küpüyle ters orantılıdır :: 1/2³ = 1/8", "Çap iki katına çıkar :: d = 80 mm"] },
    ],
  },
  "muk/mohr": {
    ayarlar: [
      { ad: "x", etiket: "σx", ilk: 60, enAz: -100, enCok: 100, adim: 10, birim: "MPa" }, { ad: "y", etiket: "σy", ilk: 20, enAz: -100, enCok: 100, adim: 10, birim: "MPa" }, { ad: "s", etiket: "τxy", ilk: 20, enAz: -60, enCok: 60, adim: 5, birim: "MPa" },
      { ad: "t", etiket: "θ", ilk: 0, enAz: -90, enCok: 90, adim: 0.5, birim: "°" },
    ],
    oku: (d) => { const m = mohr(d); return [["Düzlemdeki σ", m.sx, "MPa"], ["Düzlemdeki τ", m.txy, "MPa"], ["Yarıçap R", m.R, "MPa"]]; },
    gorevler: [
      { metin: "σ_x = 60, σ_y = 20, τ_xy = 20 MPa. Kaymanın sıfır olduğu düzlemi bul.", ayar: { x: 60, y: 20, s: 20, t: 0 }, sabit: ["x", "y", "s"], tamam: (d) => Math.abs(mohr(d).txy) < 0.5, hedef: { t: 22.5 }, cozum: ["Asal düzlem formülü :: tan 2θ = 2·20/(60 − 20) = 1", "Açıyı bul :: 2θ = 45° ⇒ θ = 22,5°"] },
      { metin: "Aynı noktada kaymanın en büyük olduğu düzlemi bul.", ayar: { x: 60, y: 20, s: 20, t: 0 }, sabit: ["x", "y", "s"], gizli: true, tamam: (d) => yakin(Math.abs(mohr(d).txy), mohr(d).R, 0.05), hedef: { t: -22.5 }, cozum: ["Asal düzlemden 45° uzaktadır :: θ = 22,5° − 45° = −22,5°", "Değeri yarıçaptır :: τ = R = 28,3 MPa"] },
      { metin: "σ_x = 80, σ_y = 20 MPa. Çemberin yarıçapı 50 MPa olsun.", ayar: { x: 80, y: 20, s: 10, t: 0 }, sabit: ["x", "y"], gizli: true, tamam: (d) => Math.abs(d.s) === 40, hedef: { s: 40 }, cozum: ["Yarıçapı yaz :: R² = ((80 − 20)/2)² + τ² = 2500", "τ'yu bul :: τ² = 1600 ⇒ τ = 40 MPa"] },
    ],
  },
  "muk/sehim": {
    ayarlar: [{ ad: "P", etiket: "Ortadaki yük", ilk: 5, enAz: 1, enCok: 20, adim: 1, birim: "kN" }, { ad: "L", etiket: "Açıklık", ilk: 4, enAz: 1, enCok: 6, adim: 0.5, birim: "m" }, { ad: "h", etiket: "Kesit yüksekliği", ilk: 14, enAz: 10, enCok: 30, adim: 1, birim: "cm" }],
    oku: (d) => [["Sehim", sehim(d), "mm"], ["Sınır L/400", (d.L * 1000) / 400, "mm"]],
    gorevler: [
      { metin: "10 cm genişlikte ahşap kiriş (E = 10 GPa), P = 5 kN, L = 4 m. Sehim L/400'ü geçmesin: en küçük h?", ayar: { P: 5, L: 4, h: 14 }, sabit: ["P", "L"], tamam: (d) => d.h === 20, hedef: { h: 20 }, cozum: ["Sınırı bul :: 4000/400 = 10 mm", "Sehim formülü :: δ = PL³/(48EI)", "I'yı ve h'yi bul :: I = 6667 cm⁴ = 10h³/12 ⇒ h = 20 cm"] },
      { metin: "Yük ve kesit aynı. L = 2 m'deki sehim 8 katına çıksın.", ayar: { P: 5, L: 2, h: 20 }, sabit: ["P", "h"], gizli: true, tamam: (d) => d.L === 4, hedef: { L: 4 }, cozum: ["Sehim L³ ile artar :: 2³ = 8", "Açıklık iki katına çıkar :: L = 4 m"] },
    ],
  },
  "muk/burkulma": {
    ayarlar: [
      { ad: "u", etiket: "Uçlar", ilk: 0, secenekler: ["Mafsallı–mafsallı", "Ankastre–serbest", "Ankastre–mafsallı", "Ankastre–ankastre"] },
      { ad: "L", etiket: "Boy", ilk: 3, enAz: 1, enCok: 6, adim: 0.5, birim: "m" }, { ad: "d", etiket: "Çap", ilk: 40, enAz: 20, enCok: 100, adim: 2, birim: "mm" },
    ],
    oku: (d) => [["Etkin boy KL", KOLON[d.u] * d.L, "m"], ["Kritik yük", euler(d), "kN"]],
    gorevler: [
      { metin: "Boyu ve çapı değiştirmeden kritik yükü 4 katına çıkar.", ayar: { u: 0, L: 3, d: 40 }, sabit: ["L", "d"], tamam: (d) => d.u === 3, hedef: { u: 3 }, cozum: ["Kritik yük etkin boyun karesiyle ters orantılıdır :: P = π²EI/(KL)²", "K yarıya inmeli :: K = 0,5, iki uç ankastre"] },
      { metin: "Mafsallı kolon, d = 50 mm, E = 200 GPa. 100 kN'u taşıyan en uzun boy?", ayar: { u: 0, L: 5, d: 50 }, sabit: ["u", "d"], tamam: (d) => d.L === 2, hedef: { L: 2 }, cozum: ["I'yı bul :: πd⁴/64 = 3,07·10⁻⁷ m⁴", "L'yi bul :: L² = π²EI/P = 6,06 ⇒ L = 2,46 m", "Sürgüde sığan boy :: L = 2 m"] },
    ],
  },
};
