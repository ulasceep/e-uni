import type { D, Deney } from "../deney";

const der = Math.PI / 180, G = 9.81;
const yakin = (a: number, b: number, t = 1e-6) => Math.abs(a - b) <= t;

/** Hareketler: düzlem (sagital, frontal, transvers), eksen (medial-lateral, ön-arka, dikey), hareketin sonundaki açı. `ters`: açı büyükten sıfıra iner */
export const DUZLEMLER = ["Sagital", "Frontal", "Transvers"], EKSENLER = ["Medial-lateral", "Ön-arka", "Dikey"];
export const HAREKETLER: { ad: string; duzlem: number; eksen: number; aci: number; ters?: boolean }[] = [
  { ad: "Dirsek fleksiyonu", duzlem: 0, eksen: 0, aci: 140 }, { ad: "Diz fleksiyonu", duzlem: 0, eksen: 0, aci: 120 },
  { ad: "Omuz abduksiyonu", duzlem: 1, eksen: 1, aci: 170 }, { ad: "Kalça adduksiyonu", duzlem: 1, eksen: 1, aci: 40, ters: true }, { ad: "Gövde yana eğilmesi", duzlem: 1, eksen: 1, aci: 35 },
  { ad: "Baş rotasyonu", duzlem: 2, eksen: 2, aci: 70 }, { ad: "Gövde rotasyonu", duzlem: 2, eksen: 2, aci: 40 }, { ad: "Omuz dış rotasyonu", duzlem: 2, eksen: 2, aci: 70 },
];
export const hareketAcisi = (d: D) => { const h = HAREKETLER[d.h], k = d.a / 100; return h.aci * (h.ters ? 1 - k : k); };
const duzlemDogru = (d: D) => HAREKETLER[d.h].duzlem === d.d && HAREKETLER[d.h].eksen === d.e;

/** Önkol + el: vücut ağırlığının %2,2'si, ağırlık merkezi dirsekten yaklaşık 17 cm uzakta (yetişkin için yaklaşık). Statik hesap: ivme yok sayılır. */
export const ONKOL_KM = 17;
export const moment = (d: D) => { const s = Math.sin(d.a * der); return { kol: d.r * s, yuk: (d.m * G * d.r * s) / 100, onkol: (0.022 * d.v * G * ONKOL_KM * s) / 100 }; };

/** Yatay çubuk, dik kuvvetler; kas gerçekte eğik çeker. Fyukari ve R yukarı artıdır. */
export const kaldirac = (d: D) => {
  const df = Math.abs(d.f - d.e), dy = Math.abs(d.y - d.e), ayri = df > 0 && dy > 0, tek = (d.f - d.e) * (d.y - d.e) > 0;
  const tip = !ayri || d.f === d.y ? 0 : !tek ? 1 : dy < df ? 2 : 3, F = df > 0 ? (d.W * dy) / df : Infinity;
  return { df, dy, tip, F, yukari: tek, R: d.W - (tek ? F : -F) };
};
/** Hazır örnekler: eksen, yük, kuvvet yerleri (cm) ve yük (N); yetişkin için yaklaşık, sadeleştirilmiş uzaklıklar */
export const ORNEKLER: (D | null)[] = [null, { e: 20, y: 23, f: 15, W: 60 }, { e: 30, y: 18, f: 13, W: 700 }, { e: 4, y: 36, f: 8, W: 50 }];

/** Tendon gerilmesi (MPa), şematik: %2'ye dek kıvrımlar açılır, %6,5'e dek eğim 12 MPa/%, %8'de tepe (≈75 MPa), %10'da kopuk. Hız eğriyi dikleştirir. */
export const HIZ = [0.85, 1, 1.2];
export const gerilme = (e: number, h = 1) => HIZ[h] * (e <= 2 ? 3 * e * e : e <= 6.5 ? 12 + 12 * (e - 2) : e <= 8 ? 75 - 4 * (8 - e) ** 2 : Math.max(0, 37.5 * (10 - e)));
export const DOKU_BOLGE: [number, string][] = [[2, "toe"], [4, "doğrusal"], [8, "mikro yırtık"], [12, "kopma"]];
export const dokuBolge = (e: number) => DOKU_BOLGE.findIndex(([u], i) => e < u || i === 3);

/** Eklem: 0 omuz (konveks humerus başı, R ≈ 24 mm), 1 diz (konkav tibia, femur kondili R ≈ 20 mm). Skapula ve femur sabit sayılır; yarıçaplar yaklaşık.
 * sapma: hareket eden kemiğin yuvarlanmadan arta kalan yer değişimi (omuzda yukarı, dizde tibianın geride kalması) */
export const YARICAP = [24, 20], SINIR = [8, 10];
export const kayma = (d: D) => {
  const yuv = YARICAP[d.e] * d.a * der, kay = (yuv * d.k) / 100, dogruYon = d.e ? d.y === 0 : d.y === 1;
  return { yuv, kay, dogruYon, sapma: dogruYon ? yuv - kay : yuv + kay };
};
const kaymaDurum = (d: D) => { const { sapma } = kayma(d); return sapma < SINIR[d.e] ? "eklem yüzeyi üstünde" : d.e ? (sapma > 22 ? "tibia yüzeyden düşüyor" : "tibia geride kalıyor") : "subakromiyal sıkışma"; };

/** İnsan sarkomeri: aktin 1,27 µm, miyozin 1,6 µm; plato 2,64–2,81 µm. Çıkan kol ve pasif eğri şematiktir. Kuvvetler izometrik en büyüğün yüzdesi. */
export const aktif = (b: number) => 100 * (b <= 1.27 ? 0 : b < 1.7 ? ((b - 1.27) / 0.43) * 0.84 : b < 2.64 ? 0.84 + ((b - 1.7) / 0.94) * 0.16 : b <= 2.81 ? 1 : b < 4.24 ? (4.24 - b) / 1.43 : 0);
export const pasif = (b: number) => (b <= 2.7 ? 0 : (100 * (Math.exp(2.2 * (b - 2.7)) - 1)) / (Math.exp(2.2 * 1.5) - 1));
/** Hill eğrisi; v: kısalma hızı (Vmax yüzdesi), eksi değer uzama (eksantrik), en çok ≈1,5 kat */
export const hizCarpani = (v: number) => { const x = v / 100; return x >= 0 ? (1 - x) / (1 + 4 * x) : 1 + (0.5 * -x) / (-x + 0.12); };
export const kas = (d: D) => { const a = aktif(d.b) * hizCarpani(d.v), p = pasif(d.b); return { a, p, t: a + p }; };
export const kasilma = (v: number) => (v > 0 ? "konsantrik" : v < 0 ? "eksantrik" : "izometrik");

export const BIYOMEKANIK: Record<string, Deney> = {
  "biy/duzlem": {
    ayarlar: [
      { ad: "h", etiket: "Hareket", ilk: 0, secenekler: HAREKETLER.map((h) => h.ad) }, { ad: "d", etiket: "Düzlem", ilk: 0, secenekler: DUZLEMLER }, { ad: "e", etiket: "Eksen", ilk: 0, secenekler: EKSENLER },
      { ad: "a", etiket: "Hareketi yap", ilk: 50, enAz: 0, enCok: 100, adim: 1, birim: "%", oynat: true }, { ad: "b", etiket: "Bakış açısı", ilk: 40, enAz: -80, enCok: 80, adim: 5, birim: "°" },
    ],
    oku: (d) => [["Eklem açısı", Math.round(hareketAcisi(d)), "°"], ["Düzlem", HAREKETLER[d.h].duzlem === d.d ? "harekete uyuyor" : "uymuyor"], ["Eksen", HAREKETLER[d.h].eksen === d.e ? "harekete uyuyor" : "uymuyor"]],
    gorevler: [
      { metin: "Dirsek fleksiyonunun düzlemini ve eksenini seç.", ayar: { h: 0, d: 1, e: 2 }, sabit: ["h"], gizli: true, tamam: duzlemDogru, hedef: { d: 0, e: 0 }, cozum: ["Önkol öne ve yukarı gider :: ön-arka yönde hareket", "Bedeni sağ ve sola ayıran düzlem :: sagital", "Eksen düzleme diktir :: medial-lateral"] },
      { metin: "Kalça adduksiyonunun düzlemini ve eksenini seç.", ayar: { h: 3, d: 0, e: 0 }, sabit: ["h"], gizli: true, tamam: duzlemDogru, hedef: { d: 1, e: 1 }, cozum: ["Bacak yandan orta hatta yaklaşır :: sağ-sol yönde hareket", "Bedeni ön ve arkaya ayıran düzlem :: frontal", "Eksen düzleme diktir :: ön-arka"] },
      { metin: "Baş rotasyonunun düzlemini ve eksenini seç.", ayar: { h: 5, d: 0, e: 0 }, sabit: ["h"], gizli: true, tamam: duzlemDogru, hedef: { d: 2, e: 2 }, cozum: ["Burun yere paralel bir yay çizer :: yatay hareket", "Bedeni üst ve alta ayıran düzlem :: transvers", "Eksen düzleme diktir :: dikey"] },
      { metin: "Dirsek 90° bükülü, omuz dış rotasyon yapıyor. Düzlemi ve ekseni seç.", ayar: { h: 7, d: 1, e: 1 }, sabit: ["h"], gizli: true, tamam: duzlemDogru, hedef: { d: 2, e: 2 }, cozum: ["Önkol yere paralel döner :: yatay hareket", "Yatay düzlem :: transvers", "Humerusun uzun ekseni çevresinde dönüş :: dikey eksen"] },
    ],
  },
  "biy/moment": {
    ayarlar: [
      { ad: "a", etiket: "Dirsek fleksiyonu", ilk: 90, enAz: 0, enCok: 140, adim: 1, birim: "°", oynat: true }, { ad: "m", etiket: "Yük", ilk: 5, enAz: 0, enCok: 15, adim: 0.5, birim: "kg" },
      { ad: "r", etiket: "Yükün dirsekten uzaklığı", ilk: 35, enAz: 10, enCok: 35, adim: 1, birim: "cm" }, { ad: "v", etiket: "Vücut ağırlığı", ilk: 70, enAz: 40, enCok: 120, adim: 5, birim: "kg" },
    ],
    oku: (d) => { const m = moment(d); return [["Yükün moment kolu", m.kol, "cm"], ["Yükün momenti", m.yuk, "N·m"], ["Önkol ve elin momenti", m.onkol, "N·m"], ["Toplam dış moment", m.yuk + m.onkol, "N·m"]]; },
    gorevler: [
      { metin: "Yükün momentini en büyük yapan dirsek açısını bul.", ayar: { a: 40 }, sabit: ["m", "r", "v"], tamam: (d) => Math.sin(d.a * der) > 0.9995, hedef: { a: 90 }, cozum: ["Moment kolu yatay uzaklıktır :: d = r·sin θ", "Sinüsün en büyük değeri :: sin 90° = 1", "Önkol yere paralelken :: d = r = 35 cm"] },
      { metin: "Yük ve uzaklık aynı. Yükün momentini 90°'dekinin yarısına indir.", ayar: { a: 90 }, sabit: ["m", "r", "v"], tamam: (d) => yakin(moment(d).kol, d.r / 2, 0.6), hedef: { a: 30 }, cozum: ["Yarı moment için yarı moment kolu :: sin θ = 0,5", "Açıyı bul :: θ = 30°", "Yeni moment :: 5·9,81·0,35·0,5 ≈ 8,58 N·m"] },
      { metin: "6 kg, dirsekten 15 cm uzakta. Aynı momenti 3 kg ile oluştur.", ayar: { a: 90, m: 6, r: 15 }, sabit: ["a", "v"], gizli: true, tamam: (d) => d.m === 3 && yakin(d.m * d.r, 90), hedef: { m: 3, r: 30 }, cozum: ["İlk moment :: 6·9,81·0,15 ≈ 8,83 N·m", "Moment aynı kalmalı :: 3·9,81·r = 8,83", "Yarı yük, iki kat uzaklık :: r = 30 cm"] },
      { metin: "10 kg'lık yükü dirsek 90°'de taşı, toplam moment 20 N·m'yi geçmesin.", ayar: { a: 90, m: 10, r: 32 }, sabit: ["a", "m", "v"], tamam: (d) => { const m = moment(d); return m.yuk + m.onkol <= 20; }, hedef: { r: 17 }, cozum: ["Önkol ve elin momenti :: 0,022·70·9,81·0,17 ≈ 2,57 N·m", "Yüke kalan :: 20 − 2,57 = 17,43 N·m", "En büyük uzaklık :: 17,43/(10·9,81) ≈ 0,178 m"] },
    ],
  },
  "biy/kaldirac": {
    ayarlar: [
      { ad: "o", etiket: "Örnek", ilk: 0, secenekler: ["Boş çubuk", "Baş ve atlas", "Parmak ucunda yükselme", "Dirsek fleksiyonu"] },
      { ad: "e", etiket: "Eksen", ilk: 20, enAz: 0, enCok: 40, adim: 0.5, birim: "cm" }, { ad: "y", etiket: "Yük", ilk: 36, enAz: 0, enCok: 40, adim: 0.5, birim: "cm" }, { ad: "f", etiket: "Kuvvet", ilk: 6, enAz: 0, enCok: 40, adim: 0.5, birim: "cm" },
      { ad: "W", etiket: "Yükün ağırlığı", ilk: 100, enAz: 10, enCok: 800, adim: 10, birim: "N" },
    ],
    oku: (d) => { const k = kaldirac(d); return [["Tip", k.tip ? `${k.tip}. tip` : "belirsiz"], ["Kuvvet kolu", k.df, "cm"], ["Yük kolu", k.dy, "cm"], ["Mekanik avantaj", k.dy ? k.df / k.dy : "belirsiz"], ["Gereken kuvvet", Number.isFinite(k.F) ? k.F : "bulunmaz", "N"], ["Eksendeki tepki", Number.isFinite(k.R) ? Math.abs(k.R) : "bulunmaz", "N"]]; },
    gorevler: [
      { metin: "İkinci tip kaldıraç kur, mekanik avantaj en az 2 olsun.", ayar: { o: 0, e: 20, y: 36, f: 6 }, sabit: ["o", "W"], gizli: true, tamam: (d) => { const k = kaldirac(d); return k.tip === 2 && k.df >= 2 * k.dy; }, hedef: { e: 4, y: 18, f: 36 }, cozum: ["İkinci tipte ortada olan :: yük", "Kuvvet kolu yük kolunun iki katı :: 32/14 ≈ 2,29", "Gereken kuvvet yükten küçük :: F = 100/2,29 ≈ 43,8 N"] },
      { metin: "Üçüncü tip kaldıraç kur, mekanik avantaj 0,25 olsun.", ayar: { o: 0, e: 20, y: 36, f: 6 }, sabit: ["o", "W"], gizli: true, tamam: (d) => { const k = kaldirac(d); return k.tip === 3 && yakin(k.df / k.dy, 0.25, 0.005); }, hedef: { e: 4, y: 36, f: 12 }, cozum: ["Üçüncü tipte ortada olan :: kuvvet", "Mekanik avantaj :: 8/32 = 0,25", "Gereken kuvvet yükün dört katı :: F = 100/0,25 = 400 N"] },
      { metin: "Önkolda kasın yapışma yerini değiştir, gereken kuvvet 250 N'un altına insin.", ayar: { o: 3, ...ORNEKLER[3] }, sabit: ["o", "e", "y", "W"], tamam: (d) => kaldirac(d).F < 250, hedef: { f: 11 }, cozum: ["Yükün momenti :: 50·0,32 = 16 N·m", "En küçük kuvvet kolu :: 16/250 = 0,064 m", "Yapışma yeri uzaklaşınca kuvvet azalır :: 16/0,07 ≈ 229 N"] },
      { metin: "Baş öne kaymış: ağırlığı eksenin 6 cm önünde. Boyun kaslarının kuvvetini yarıya indir.", ayar: { o: 1, ...ORNEKLER[1], y: 26 }, sabit: ["o", "e", "f", "W"], tamam: (d) => { const k = kaldirac(d); return k.tip === 1 && k.F <= 36; }, hedef: { y: 23 }, cozum: ["Şimdiki kuvvet :: 60·6/5 = 72 N", "Yarısı için yük kolu da yarıya iner :: 6/2 = 3 cm", "Başı geri al :: 60·3/5 = 36 N"] },
    ],
  },
  "biy/doku": {
    ayarlar: [{ ad: "e", etiket: "Gerinim", ilk: 0, enAz: 0, enCok: 12, adim: 0.1, birim: "%", oynat: true }, { ad: "h", etiket: "Germe hızı", ilk: 1, secenekler: ["Yavaş", "Orta", "Hızlı"] }],
    oku: (d) => [["Gerilme (yaklaşık)", gerilme(d.e, d.h), "MPa"], ["10 cm'lik tendonun uzaması", d.e, "mm"], ["Bölge", DOKU_BOLGE[dokuBolge(d.e)][1]]],
    gorevler: [
      { metin: "Kıvrımlı lifleri düzleştir, mikro yırtık başlamasın.", tamam: (d) => d.e >= 2 && d.e < 4, hedef: { e: 3 }, cozum: ["Toe bölgesinde kıvrımlar açılır :: %0 → ≈%2", "Doğrusal bölgede düz lifler gerilir :: ≈%2 → %4", "Mikro yırtık başlar :: ≈%4"] },
      { metin: "10 cm'lik tendon 3 mm uzadı. Gerinimi ayarla.", sabit: ["h"], gizli: true, tamam: (d) => yakin(d.e, 3, 0.05), hedef: { e: 3 }, cozum: ["Uzamayı ilk boya böl :: 3 mm / 100 mm", "Yüzde olarak yaz :: 0,03 = %3"] },
      { metin: "Aynı %3,5 gerinimde gerilmeyi artır.", ayar: { e: 3.5 }, sabit: ["e"], tamam: (d) => gerilme(d.e, d.h) > gerilme(d.e, 1), hedef: { h: 2 }, cozum: ["Tendon viskoelastiktir :: davranışı hıza bağlı", "Hızlı germede eğri dikleşir :: aynı gerinim, daha çok gerilme"] },
      { metin: "Mikro yırtıklar başlasın, gerilme 50 MPa'yı geçmesin.", ayar: { e: 1 }, sabit: ["h"], tamam: (d) => dokuBolge(d.e) === 2 && gerilme(d.e, d.h) <= 50, hedef: { e: 5 }, cozum: ["Mikro yırtık başlar :: gerinim ≥ %4", "Eğrinin eğimi :: ≈12 MPa / %1", "%5'te gerilme :: 12 + 12·3 = 48 MPa"] },
    ],
  },
  "biy/kayma": {
    ayarlar: [
      { ad: "e", etiket: "Hareket eden yüzey", ilk: 0, secenekler: ["Konveks (omuz)", "Konkav (diz)"] }, { ad: "a", etiket: "Hareket", ilk: 45, enAz: 0, enCok: 90, adim: 1, birim: "°", oynat: true },
      { ad: "y", etiket: "Kaymanın yönü (yuvarlanmaya göre)", ilk: 0, secenekler: ["Aynı yön", "Ters yön"] }, { ad: "k", etiket: "Kayma / yuvarlanma", ilk: 0, enAz: 0, enCok: 100, adim: 5, birim: "%" },
    ],
    oku: (d) => { const k = kayma(d); return [["Yuvarlanma", k.yuv, "mm"], ["Kayma", k.kay, "mm"], [d.e ? "Tibianın sapması" : "Humerus başının sapması", k.sapma, "mm"], ["Durum", kaymaDurum(d)]]; },
    gorevler: [
      { metin: "Omuz abduksiyonu: humerus başını glenoidin ortasında tut.", ayar: { e: 0, a: 90 }, sabit: ["e", "a"], tamam: (d) => kayma(d).sapma <= 3, hedef: { y: 1, k: 100 }, cozum: ["Hareket eden yüzey :: humerus başı, konveks", "Konveks kuralı :: kayma yuvarlanmanın tersine", "Baş yukarı yuvarlanır :: aşağı kayar"] },
      { metin: "Diz ekstansiyonu: tibiayı femurun üstünde tut.", ayar: { e: 1, a: 90, y: 1 }, sabit: ["e", "a"], tamam: (d) => kayma(d).sapma <= 3, hedef: { y: 0, k: 100 }, cozum: ["Hareket eden yüzey :: tibia platosu, konkav", "Konkav kuralı :: kayma yuvarlanmayla aynı yönde", "Tibia öne yuvarlanır :: öne kayar"] },
      { metin: "Omuzda hiç kayma yok. Sıkışmanın başladığı açıyı bul.", ayar: { e: 0, a: 90, y: 1, k: 0 }, sabit: ["e", "y", "k"], tamam: (d) => { const s = kayma(d).sapma; return s >= SINIR[0] && s < SINIR[0] + 1.5; }, hedef: { a: 20 }, cozum: ["Baş yalnızca yuvarlanır :: yukarı kayma = R·θ", "Modelde sıkışma sınırı :: 24·θ = 8 mm", "Açı :: θ = 0,333 rad ≈ 19°"] },
      { metin: "Omuz 90° abduksiyonda. Sıkışmayı önleyen en küçük kayma oranını bul.", ayar: { e: 0, a: 90, y: 1, k: 100 }, sabit: ["e", "a", "y"], tamam: (d) => { const s = kayma(d).sapma; return s < SINIR[0] && s > SINIR[0] - 1.9; }, hedef: { k: 80 }, cozum: ["Yuvarlanma :: 24·1,571 ≈ 37,7 mm", "En az kayma :: 37,7 − 8 = 29,7 mm", "Oran :: 29,7/37,7 ≈ %79 ⇒ %80"] },
    ],
  },
  "biy/kas": {
    ayarlar: [
      { ad: "g", etiket: "Eğri", ilk: 0, secenekler: ["Uzunluk-gerilim", "Kuvvet-hız"] }, { ad: "b", etiket: "Sarkomer boyu", ilk: 2.7, enAz: 1.4, enCok: 4.2, adim: 0.05, birim: "µm", oynat: true },
      { ad: "v", etiket: "Kısalma hızı (− uzama)", ilk: 0, enAz: -100, enCok: 100, adim: 1, birim: "%", oynat: true },
    ],
    oku: (d) => { const k = kas(d); return [["Aktif kuvvet", k.a, "%"], ["Pasif kuvvet", k.p, "%"], ["Toplam", k.t, "%"], ["Kasılma", kasilma(d.v)]]; },
    gorevler: [
      { metin: "İzometrik kasılmada aktif kuvveti en büyük yapan sarkomer boyunu bul.", ayar: { g: 0, b: 1.6, v: 0 }, sabit: ["g", "v"], tamam: (d) => aktif(d.b) > 99, hedef: { b: 2.7 }, cozum: ["Aktif kuvvet çapraz köprü sayısına bağlıdır :: aktin-miyozin örtüşmesi", "Çok kısa boyda aktinler çakışır :: köprü azalır", "En iyi örtüşme :: ≈2,6–2,8 µm (insan)"] },
      { metin: "Kası ger: pasif kuvvet aktif kuvveti geçsin.", ayar: { g: 0, b: 2.7, v: 0 }, sabit: ["g", "v"], tamam: (d) => { const k = kas(d); return k.p > k.a; }, hedef: { b: 3.8 }, cozum: ["Boy uzadıkça örtüşme azalır :: aktif kuvvet ↓", "Titin ve bağ dokusu gerilir :: pasif kuvvet ↑", "Modelde eğriler kesişir :: ≈3,75 µm"] },
      { metin: "Aynı kas boyunda, izometrikten daha büyük kuvvet üret.", ayar: { g: 1, b: 2.7, v: 30 }, sabit: ["g", "b"], tamam: (d) => hizCarpani(d.v) > 1.1, hedef: { v: -30 }, cozum: ["Kısalan kasta köprüler hızlı kopar :: konsantrik < izometrik", "Kas kuvvet üretirken uzar :: eksantrik", "Kuvvetlerin sırası :: eksantrik > izometrik > konsantrik"] },
      { metin: "Kısalan kasın kuvvetini izometrik kuvvetin yarısına ayarla.", ayar: { g: 1, b: 2.7, v: 60 }, sabit: ["g", "b"], tamam: (d) => d.v > 0 && yakin(hizCarpani(d.v), 0.5, 0.02), hedef: { v: 17 }, cozum: ["Hill eğrisi (bu modelde) :: F = (1 − v)/(1 + 4v)", "Yarısına eşitle :: 1 − v = 0,5 + 2v", "Hız :: v = 0,5/3 ≈ %17"] },
    ],
  },
};
