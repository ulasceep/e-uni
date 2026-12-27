import type { D, Deney } from "../deney";

const yakin = (a: number, b: number, t = 1e-6) => Math.abs(a - b) <= t;
const der = Math.PI / 180;
export const atis = (d: D) => { const vx = d.v * Math.cos(d.t * der), vy = d.v * Math.sin(d.t * der); return { vx, vy, sure: (2 * vy) / 10, menzil: (2 * vx * vy) / 10, tepe: (vy * vy) / 20 }; };
export const carpisma = (d: D) => { const v = (d.m1 * d.v1 + d.m2 * d.v2) / (d.m1 + d.m2); return { v, a: d.y === 0 ? 2 * v - d.v1 : v, b: d.y === 0 ? 2 * v - d.v2 : v }; };
/** E alanı x = 1 m'de, q'lar µC, konumlar 0 ve 4 m: kN/C */
export const alan = (d: D) => { const f = (q: number, u: number) => (u === 0 ? 0 : (8.99 * q * Math.sign(u)) / (u * u)); return f(d.q1, d.x) + f(d.q2, d.x - 4); };
export const direnc = (d: D) => { const R = d.y === 0 ? d.R1 + d.R2 : (d.R1 * d.R2) / (d.R1 + d.R2); return { R, I: d.V / R }; };
export const rlc = (d: D) => { const w = 2 * Math.PI * d.f, XL = (w * d.L) / 1000, XC = 1e6 / (w * d.C), Z = Math.hypot(d.R, XL - XC); return { XL, XC, Z, I: 10 / Z, f0: 1 / (2 * Math.PI * Math.sqrt(d.L * d.C * 1e-9)) }; };
const konum = (d: D) => d.x0 + d.v0 * d.t + 0.5 * d.a * d.t * d.t;
const rampa = (d: D) => 10 * d.h * d.m;
const periyot = (d: D) => 2 * Math.PI * Math.sqrt(d.m / d.k);

export const FIZIK: Record<string, Deney> = {
  "fiz/konum": {
    ayarlar: [
      { ad: "x0", etiket: "x₀", ilk: 0, enAz: -10, enCok: 10, adim: 1, birim: "m" }, { ad: "v0", etiket: "v₀", ilk: 4, enAz: -10, enCok: 10, adim: 1, birim: "m/s" },
      { ad: "a", etiket: "a", ilk: 0, enAz: -4, enCok: 4, adim: 0.5, birim: "m/s²" }, { ad: "t", etiket: "t", ilk: 2, enAz: 0, enCok: 10, adim: 0.5, birim: "s", oynat: true },
    ],
    oku: (d) => [["Konum", konum(d), "m"], ["Hız", d.v0 + d.a * d.t, "m/s"]],
    gorevler: [
      { metin: "v₀ = 8 m/s. Araç tam 4 saniyede dursun.", ayar: { x0: 0, v0: 8, a: 0, t: 4 }, sabit: ["x0", "v0", "t"], tamam: (d) => d.a === -2, hedef: { a: -2 }, cozum: ["Hızı sıfırla :: 0 = 8 + a·4", "İvmeyi bul :: a = −2 m/s²"] },
      { metin: "Durgun araç a = 2 m/s² ile hızlanıyor. 25 m'yi kaç saniyede alır?", ayar: { x0: 0, v0: 0, a: 2, t: 2 }, sabit: ["x0", "v0", "a"], gizli: true, tamam: (d) => d.t === 5, hedef: { t: 5 }, cozum: ["Konum denklemini yaz :: 25 = ½·2·t²", "Süreyi bul :: t = 5 s"] },
      { metin: "v₀ = 6 m/s, a = −2 m/s². Araç başladığı yere ne zaman döner?", ayar: { x0: 0, v0: 6, a: -2, t: 1 }, sabit: ["x0", "v0", "a"], gizli: true, tamam: (d) => d.t === 6, hedef: { t: 6 }, cozum: ["Konumu sıfıra eşitle :: 6t − t² = 0", "Sıfırdan farklı kök :: t = 6 s"] },
    ],
  },
  "fiz/atis": {
    ayarlar: [{ ad: "v", etiket: "İlk hız", ilk: 20, enAz: 5, enCok: 30, adim: 1, birim: "m/s" }, { ad: "t", etiket: "Açı", ilk: 30, enAz: 5, enCok: 85, adim: 1, birim: "°" }],
    oku: (d) => { const a = atis(d); return [["Menzil", a.menzil, "m"], ["Tepe yüksekliği", a.tepe, "m"], ["Uçuş süresi", a.sure, "s"]]; },
    gorevler: [
      { metin: "v₀ = 20 m/s. En uzağa düşür (g = 10 m/s²).", ayar: { v: 20, t: 20 }, sabit: ["v"], tamam: (d) => d.t === 45, hedef: { t: 45 }, cozum: ["Menzili yaz :: R = v₀² sin 2θ/g", "sin 2θ en büyük olsun :: 2θ = 90° ⇒ θ = 45°, R = 40 m"] },
      { metin: "θ = 30°. Tepe yüksekliği 5 m olsun.", ayar: { v: 10, t: 30 }, sabit: ["t"], gizli: true, tamam: (d) => d.v === 20, hedef: { v: 20 }, cozum: ["Tepe yüksekliğini yaz :: h = (v₀ sin θ)²/(2g) = 5", "Hızı bul :: v₀·0,5 = 10 ⇒ v₀ = 20 m/s"] },
      { metin: "v₀ = 20 m/s iken 30° ile aynı yere düşen öteki açı kaç?", ayar: { v: 20, t: 45 }, sabit: ["v"], gizli: true, tamam: (d) => d.t === 60, hedef: { t: 60 }, cozum: ["Tümler açıların menzili eşittir :: sin 60° = sin 120°", "Öteki açı :: 90° − 30° = 60°"] },
    ],
  },
  "fiz/enerji": {
    ayarlar: [{ ad: "h", etiket: "Rampa yüksekliği", ilk: 3, enAz: 0.5, enCok: 10, adim: 0.05, birim: "m" }, { ad: "m", etiket: "Kütle", ilk: 1, enAz: 0.5, enCok: 5, adim: 0.5, birim: "kg" }],
    oku: (d) => [["Tepede potansiyel enerji", rampa(d), "J"], ["Aşağıda hız", Math.sqrt(20 * d.h), "m/s"]],
    gorevler: [
      { metin: "Sürtünmesiz rampanın dibinde hız 10 m/s olsun (g = 10).", ayar: { h: 2, m: 1 }, sabit: ["m"], tamam: (d) => yakin(d.h, 5), hedef: { h: 5 }, cozum: ["Enerji korunur :: mgh = ½mv²", "Yüksekliği bul :: h = 100/20 = 5 m"] },
      { metin: "h = 5 m'deki hızı yarıya indir.", ayar: { h: 5, m: 1 }, sabit: ["m"], gizli: true, tamam: (d) => yakin(d.h, 1.25), hedef: { h: 1.25 }, cozum: ["Hız yüksekliğin karekökü ile değişir :: v = √(2gh)", "Yarı hız için yükseklik dörtte bire iner :: h = 1,25 m"] },
      { metin: "Dipteki hız 10 m/s kalsın, enerji 150 J olsun.", ayar: { h: 5, m: 1 }, tamam: (d) => yakin(d.h, 5) && d.m === 3, hedef: { h: 5, m: 3 }, cozum: ["Hız kütleye bağlı değil :: h = 5 m kalır", "Enerjiden kütleyi bul :: 150 = m·10·5 ⇒ m = 3 kg"] },
    ],
  },
  "fiz/carpisma": {
    ayarlar: [
      { ad: "y", etiket: "Çarpışma", ilk: 0, secenekler: ["Esnek", "Tam esnek olmayan"] }, { ad: "m1", etiket: "m₁", ilk: 2, enAz: 1, enCok: 5, adim: 1, birim: "kg" }, { ad: "m2", etiket: "m₂", ilk: 1, enAz: 1, enCok: 5, adim: 1, birim: "kg" },
      { ad: "v1", etiket: "v₁", ilk: 3, enAz: 0, enCok: 6, adim: 1, birim: "m/s" }, { ad: "v2", etiket: "v₂", ilk: 0, enAz: -6, enCok: 0, adim: 1, birim: "m/s" },
    ],
    oku: (d) => { const c = carpisma(d), K = (a: number, b: number) => (d.m1 * a * a + d.m2 * b * b) / 2; return [["Momentum", d.m1 * d.v1 + d.m2 * d.v2, "kg·m/s"], ["v₁′", c.a, "m/s"], ["v₂′", c.b, "m/s"], ["Kaybolan enerji", K(d.v1, d.v2) - K(c.a, c.b), "J"]]; },
    gorevler: [
      { metin: "Esnek çarpışmada birinci cisim tam dursun, ikinci onun hızıyla gitsin.", ayar: { y: 0, m1: 3, m2: 1, v1: 4, v2: 0 }, sabit: ["y", "m2", "v1", "v2"], tamam: (d) => d.m1 === 1, hedef: { m1: 1 }, cozum: ["Birinci cismin son hızı :: v₁′ = (m₁ − m₂)v₁/(m₁ + m₂)", "Sıfır olması için :: m₁ = m₂ = 1 kg"] },
      { metin: "Yapışan cisimler çarpışmadan sonra dursun.", ayar: { y: 1, m1: 2, m2: 3, v1: 3, v2: 0 }, sabit: ["y", "m1", "m2", "v1"], gizli: true, tamam: (d) => d.v2 === -2, hedef: { v2: -2 }, cozum: ["Toplam momentum sıfır olmalı :: 2·3 + 3·v₂ = 0", "v₂'yi bul :: v₂ = −2 m/s"] },
      { metin: "m₁ = 1 kg, v₁ = 6 m/s, m₂ durgun. Yapışınca hız 2 m/s olsun.", ayar: { y: 1, m1: 1, m2: 5, v1: 6, v2: 0 }, sabit: ["y", "m1", "v1", "v2"], gizli: true, tamam: (d) => d.m2 === 2, hedef: { m2: 2 }, cozum: ["Momentum korunur :: 1·6 = (1 + m₂)·2", "m₂'yi bul :: m₂ = 2 kg"] },
    ],
  },
  "fiz/yay": {
    ayarlar: [{ ad: "m", etiket: "Kütle", ilk: 1, enAz: 0.5, enCok: 8, adim: 0.5, birim: "kg" }, { ad: "k", etiket: "k", ilk: 100, enAz: 25, enCok: 400, adim: 25, birim: "N/m" }, { ad: "t", etiket: "t", ilk: 0, enAz: 0, enCok: 3, adim: 0.05, birim: "s", oynat: true }],
    oku: (d) => [["Periyot", periyot(d), "s"], ["Açısal frekans", Math.sqrt(d.k / d.m), "rad/s"]],
    gorevler: [
      { metin: "k = 100 N/m, m = 1 kg. Periyodu iki katına çıkar.", ayar: { m: 1, k: 100 }, sabit: ["k"], tamam: (d) => d.m === 4, hedef: { m: 4 }, cozum: ["Periyodu yaz :: T = 2π√(m/k)", "İki kat için kütle 4 katına çıkar :: m = 4 kg"] },
      { metin: "m = 2 kg. Açısal frekans 10 rad/s olsun.", ayar: { m: 2, k: 50 }, sabit: ["m"], gizli: true, tamam: (d) => d.k === 200, hedef: { k: 200 }, cozum: ["Formülü yaz :: ω² = k/m", "k'yi bul :: k = 100·2 = 200 N/m"] },
    ],
  },
  "fiz/coulomb": {
    ayarlar: [{ ad: "q1", etiket: "q₁", ilk: 3, enAz: -10, enCok: 10, adim: 1, birim: "µC" }, { ad: "q2", etiket: "q₂", ilk: -5, enAz: -10, enCok: 10, adim: 1, birim: "µC" }, { ad: "r", etiket: "Uzaklık", ilk: 0.2, enAz: 0.1, enCok: 1, adim: 0.05, birim: "m" }],
    oku: (d) => [["Kuvvet", (8.99e-3 * Math.abs(d.q1 * d.q2)) / d.r ** 2, "N"], ["Yön", d.q1 * d.q2 === 0 ? "kuvvet yok" : d.q1 * d.q2 > 0 ? "iterler" : "çekerler"]],
    gorevler: [
      { metin: "r = 0,2 m'deki kuvveti dörtte bire indir.", ayar: { q1: 3, q2: -5, r: 0.2 }, sabit: ["q1", "q2"], gizli: true, tamam: (d) => yakin(d.r, 0.4), hedef: { r: 0.4 }, cozum: ["Kuvvet uzaklığın karesiyle ters orantılıdır :: F ∝ 1/r²", "Dörtte bir için uzaklık iki katına çıkar :: r = 0,4 m"] },
      { metin: "q₁ = 4 µC. İtme kuvveti, 0,3 m'de yaklaşık 2 N olsun.", ayar: { q1: 4, q2: -2, r: 0.3 }, sabit: ["q1", "r"], tamam: (d) => d.q2 === 5, hedef: { q2: 5 }, cozum: ["İtme için aynı işaret gerekir :: q₂ > 0", "Coulomb yasasından :: q₂ = F·r²/(k·q₁) = 2·0,09/(8,99·10⁹·4·10⁻⁶)", "Değeri bul :: q₂ ≈ 5 µC"] },
    ],
  },
  "fiz/alan": {
    ayarlar: [{ ad: "q1", etiket: "q₁ (x = 0)", ilk: 4, enAz: -9, enCok: 9, adim: 1, birim: "µC" }, { ad: "q2", etiket: "q₂ (x = 4 m)", ilk: 4, enAz: -9, enCok: 9, adim: 1, birim: "µC" }, { ad: "x", etiket: "Ölçüm noktası", ilk: 1, enAz: 0.5, enCok: 3.5, adim: 0.1, birim: "m" }],
    oku: (d) => [["E", alan(d), "kN/C"]],
    gorevler: [
      { metin: "İki yük de 4 µC. Alanın sıfır olduğu noktayı bul.", ayar: { q1: 4, q2: 4, x: 1 }, sabit: ["q1", "q2"], tamam: (d) => yakin(d.x, 2), hedef: { x: 2 }, cozum: ["Eşit yüklerde simetri vardır :: tam ortada alanlar birbirini götürür, x = 2 m"] },
      { metin: "q₁ = 9 µC, q₂ = 1 µC. Alan nerede sıfır?", ayar: { q1: 9, q2: 1, x: 1 }, sabit: ["q1", "q2"], gizli: true, tamam: (d) => yakin(d.x, 3), hedef: { x: 3 }, cozum: ["Alanları eşitle :: 9/x² = 1/(4 − x)²", "Karekök al :: 3/x = 1/(4 − x) ⇒ x = 3 m"] },
      { metin: "x = 1 m'de alan sıfır olsun; q₁ = 1 µC.", ayar: { q1: 1, q2: 1, x: 1 }, sabit: ["q1", "x"], gizli: true, tamam: (d) => d.q2 === 9, hedef: { q2: 9 }, cozum: ["Alanları eşitle :: 1/1² = q₂/3²", "q₂'yi bul :: q₂ = 9 µC"] },
    ],
  },
  "fiz/devre": {
    ayarlar: [{ ad: "y", etiket: "Bağlantı", ilk: 0, secenekler: ["Seri", "Paralel"] }, { ad: "V", etiket: "Pil", ilk: 12, enAz: 1, enCok: 24, adim: 1, birim: "V" }, { ad: "R1", etiket: "R₁", ilk: 4, enAz: 1, enCok: 20, adim: 1, birim: "Ω" }, { ad: "R2", etiket: "R₂", ilk: 8, enAz: 1, enCok: 20, adim: 1, birim: "Ω" }],
    oku: (d) => { const { R, I } = direnc(d); return [["Eşdeğer direnç", R, "Ω"], ["Ana kol akımı", I, "A"], ["R₁'in gücü", d.y === 0 ? I * I * d.R1 : (d.V * d.V) / d.R1, "W"]]; },
    gorevler: [
      { metin: "R₁ = R₂ = 6 Ω. Eşdeğer direnç 3 Ω olsun.", ayar: { y: 0, V: 12, R1: 6, R2: 6 }, sabit: ["V", "R1", "R2"], tamam: (d) => d.y === 1, hedef: { y: 1 }, cozum: ["Paralelde :: 1/R = 1/6 + 1/6", "Eşdeğer :: R = 3 Ω"] },
      { metin: "Seri bağlı, V = 12 V, R₁ = 4 Ω. Akım 1 A olsun.", ayar: { y: 0, V: 12, R1: 4, R2: 2 }, sabit: ["y", "V", "R1"], gizli: true, tamam: (d) => d.R2 === 8, hedef: { R2: 8 }, cozum: ["Toplam direnç :: R = V/I = 12 Ω", "R₂'yi bul :: 12 − 4 = 8 Ω"] },
      { metin: "Paralel bağlı, V = 12 V, R₁ = 12 Ω. Ana kol akımı 3 A olsun.", ayar: { y: 1, V: 12, R1: 12, R2: 12 }, sabit: ["y", "V", "R1"], gizli: true, tamam: (d) => d.R2 === 6, hedef: { R2: 6 }, cozum: ["R₁'in akımı :: 12/12 = 1 A", "R₂'ye kalan akım :: 3 − 1 = 2 A ⇒ R₂ = 12/2 = 6 Ω"] },
    ],
  },
  "fiz/rc": {
    ayarlar: [{ ad: "R", etiket: "R", ilk: 10, enAz: 1, enCok: 50, adim: 1, birim: "kΩ" }, { ad: "C", etiket: "C", ilk: 100, enAz: 10, enCok: 500, adim: 10, birim: "µF" }, { ad: "t", etiket: "t", ilk: 1, enAz: 0, enCok: 10, adim: 0.1, birim: "s", oynat: true }],
    oku: (d) => { const tau = (d.R * d.C) / 1000; return [["τ = RC", tau, "s"], ["Doluluk", (1 - Math.exp(-d.t / tau)) * 100, "%"]]; },
    gorevler: [
      { metin: "C = 100 µF. Kondansatör 2 saniyede %63 dolsun.", ayar: { R: 5, C: 100, t: 2 }, sabit: ["C", "t"], tamam: (d) => d.R === 20, hedef: { R: 20 }, cozum: ["%63 bir zaman sabitinde dolar :: τ = 2 s", "R'yi bul :: R = τ/C = 2/(100·10⁻⁶) = 20 kΩ"] },
      { metin: "R = 10 kΩ, C = 100 µF. Yarısı ne zaman dolar?", ayar: { R: 10, C: 100, t: 2 }, sabit: ["R", "C"], gizli: true, tamam: (d) => yakin(d.t, 0.7), hedef: { t: 0.7 }, cozum: ["Dolma denklemi :: 1 − e^{−t/τ} = 0,5", "Süreyi bul :: t = τ ln 2 = 1·0,693 ≈ 0,7 s"] },
    ],
  },
  "fiz/rlc": {
    ayarlar: [
      { ad: "R", etiket: "R", ilk: 20, enAz: 5, enCok: 100, adim: 5, birim: "Ω" }, { ad: "L", etiket: "L", ilk: 100, enAz: 50, enCok: 500, adim: 10, birim: "mH" }, { ad: "C", etiket: "C", ilk: 25, enAz: 5, enCok: 100, adim: 1, birim: "µF" },
      { ad: "f", etiket: "f", ilk: 50, enAz: 20, enCok: 200, adim: 1, birim: "Hz" },
    ],
    oku: (d) => { const r = rlc(d); return [["X_L", r.XL, "Ω"], ["X_C", r.XC, "Ω"], ["Z", r.Z, "Ω"], ["Akım (10 V)", r.I, "A"]]; },
    gorevler: [
      { metin: "L = 100 mH, C = 25 µF. Akımı en büyük yapan frekansı bul.", ayar: { R: 20, L: 100, C: 25, f: 50 }, sabit: ["R", "L", "C"], tamam: (d) => yakin(d.f, 100.66, 1), hedef: { f: 101 }, cozum: ["Rezonansta reaktanslar eşittir :: X_L = X_C", "Frekansı bul :: f = 1/(2π√(LC)) ≈ 100,7 Hz"] },
      { metin: "f = 50 Hz, L = 200 mH. C'yi seçip rezonansa getir.", ayar: { R: 20, L: 200, C: 20, f: 50 }, sabit: ["R", "L", "f"], gizli: true, tamam: (d) => yakin(d.C, 50.7, 0.8), hedef: { C: 51 }, cozum: ["Rezonans koşulu :: C = 1/(ω²L)", "Yerine koy :: C = 1/(314,2²·0,2) ≈ 50,7 µF"] },
    ],
  },
};
