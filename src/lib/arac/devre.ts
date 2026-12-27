/**
 * Devre masasının hesap kısmı: kapılar, teller, lambaların değeri ve görev kontrolü. Ekran: components/arac/DevreMasasi.tsx
 * Uç adları: giriş "A", kapı çıkışı "k1", flip-flop'un tümleyen çıkışı "k1'", kapı girişi "k1:0", lamba "=F".
 */

export type Bit = 0 | 1;
export type KapiTuru = "VE" | "VEYA" | "DEGIL" | "NAND" | "NOR" | "XOR" | "XNOR" | "D" | "T" | "JK";
export type Kapi = { id: string; tur: KapiTuru; x: number; y: number }; // x, y: masanın 0–1 oranı
export type Devre = { kapilar: Kapi[]; teller: Record<string, string> }; // hedef uç → kaynak uç
export type Degerler = Record<string, Bit | undefined>;

const v = (x: boolean): Bit => (x ? 1 : 0);
export const KAPILAR: Record<KapiTuru, { ad: string; giris: string[]; hesap?: (a: Bit, b: Bit) => Bit; sonraki?: (q: Bit, a: Bit, b: Bit) => Bit }> = {
  VE: { ad: "VE", giris: ["1. giriş", "2. giriş"], hesap: (a, b) => v(a === 1 && b === 1) },
  VEYA: { ad: "VEYA", giris: ["1. giriş", "2. giriş"], hesap: (a, b) => v(a === 1 || b === 1) },
  DEGIL: { ad: "DEĞİL", giris: ["giriş"], hesap: (a) => v(a === 0) },
  NAND: { ad: "NAND", giris: ["1. giriş", "2. giriş"], hesap: (a, b) => v(!(a && b)) },
  NOR: { ad: "NOR", giris: ["1. giriş", "2. giriş"], hesap: (a, b) => v(!(a || b)) },
  XOR: { ad: "XOR", giris: ["1. giriş", "2. giriş"], hesap: (a, b) => v(a !== b) },
  XNOR: { ad: "XNOR", giris: ["1. giriş", "2. giriş"], hesap: (a, b) => v(a === b) },
  D: { ad: "D flip-flop", giris: ["D"], sonraki: (_q, d) => d },
  T: { ad: "T flip-flop", giris: ["T"], sonraki: (q, t) => v(q !== t) },
  JK: { ad: "JK flip-flop", giris: ["J", "K"], sonraki: (q, j, k) => (j && k ? v(q === 0) : j ? 1 : k ? 0 : q) },
};
export const flipFlopMu = (t: KapiTuru) => !!KAPILAR[t].sonraki;

/** Bir ucun sahibi olan kapının kimliği ("k1'" ve "k1:0" → "k1") */
export const sahibi = (uc: string) => uc.replace(/'$|:\d$/, "");

/**
 * Kapıları değerler durulana kadar çalıştırır. Önceki değerler verilirse geri beslemeli devre (tutucu) hafızasını korur;
 * flip-flop çıkışı yalnızca `saatVer` ile değişir. Bağlı olmayan uç "bilinmiyor" (undefined) taşır.
 */
export function calistir(devre: Devre, girdi: Record<string, Bit>, onceki: Degerler = {}): { deger: Degerler; duruldu: boolean } {
  const d: Degerler = { ...girdi };
  for (const k of devre.kapilar) {
    d[k.id] = onceki[k.id] ?? 0;
    if (flipFlopMu(k.tur)) d[`${k.id}'`] = v(d[k.id] === 0);
  }
  const giris = (hedef: string) => (devre.teller[hedef] === undefined ? undefined : d[devre.teller[hedef]]);
  let degisti = true;
  for (let tur = 0; degisti && tur < devre.kapilar.length * 2 + 2; tur++) {
    degisti = false;
    for (const k of devre.kapilar) {
      const { hesap, giris: g } = KAPILAR[k.tur];
      if (!hesap) continue;
      const gelen = g.map((_, i) => giris(`${k.id}:${i}`));
      const yeni = gelen.includes(undefined) ? undefined : hesap(gelen[0]!, gelen[1] ?? 0);
      if (yeni !== d[k.id]) { d[k.id] = yeni; degisti = true; }
    }
  }
  for (const [hedef, kaynak] of Object.entries(devre.teller)) d[hedef] = d[kaynak];
  return { deger: d, duruldu: !degisti };
}

/** Saat darbesi: bütün flip-flop'lar girişlerini aynı anda okur, sonra kapılar yeniden durulur */
export function saatVer(devre: Devre, girdi: Record<string, Bit>, deger: Degerler): Degerler {
  const yeni: Degerler = { ...deger };
  for (const k of devre.kapilar) {
    const f = KAPILAR[k.tur].sonraki;
    const a = deger[`${k.id}:0`], b = KAPILAR[k.tur].giris.length > 1 ? deger[`${k.id}:1`] : 0;
    if (f && a !== undefined && b !== undefined) yeni[k.id] = f(deger[k.id] ?? 0, a, b);
  }
  return calistir(devre, girdi, yeni).deger;
}

// ---- Boole ifadesi ----
export type Ifade = { t: "ad"; ad: string } | { t: KapiTuru; g: Ifade[] };

/** Öncelik: ' > · > ⊕ > +. Kapı adıyla da yazılır: NAND(A, B), T(Q₀) */
export function ifadeOku(metin: string): Ifade {
  const s = metin.match(/[A-Za-z][A-Za-z0-9₀-₉]*|\S/g) ?? [];
  let i = 0;
  const al = (x: string) => { if (s[i++] !== x) throw new Error(`"${metin}": ${x} bekleniyordu`); };
  const zincir = (alt: () => Ifade, isaret: string, t: KapiTuru) => (): Ifade => {
    let sol = alt();
    while (s[i] === isaret) { i++; sol = { t, g: [sol, alt()] }; }
    return sol;
  };
  const tek = (): Ifade => {
    const x = s[i++];
    let e: Ifade;
    if (x === "(") { e = veya(); al(")"); }
    else if (x in KAPILAR && s[i] === "(") {
      const g: Ifade[] = [];
      do { i++; g.push(veya()); } while (s[i] === ",");
      al(")");
      e = { t: x as KapiTuru, g };
    } else e = { t: "ad", ad: x };
    while (s[i] === "'") { i++; e = { t: "DEGIL", g: [e] }; }
    return e;
  };
  const veya = zincir(zincir(zincir(tek, "·", "VE"), "⊕", "XOR"), "+", "VEYA");
  const sonuc = veya();
  if (i !== s.length) throw new Error(`"${metin}" sonuna kadar okunamadı`);
  return sonuc;
}

export function ifadeHesapla(e: Ifade, d: Record<string, Bit>): Bit {
  if (e.t === "ad") return e.ad === "1" ? 1 : e.ad === "0" ? 0 : d[e.ad];
  return KAPILAR[e.t].hesap!(ifadeHesapla(e.g[0], d), e.g[1] ? ifadeHesapla(e.g[1], d) : 0);
}

// ---- Görevler ----
export type DevreGorevi = {
  metin: string;
  girisler: string[]; // "1" adı sabit 1 kaynağıdır
  /** lamba → beklenen ifade; durumlu devrelerde durum adları da kullanılır */
  cikislar: Record<string, string>;
  parcalar: KapiTuru[];
  enCok?: number;
  /** Sonucu önemsenmeyen tablo satırları (don't care) */
  onemsiz?: number[];
  /** Hafızalı devre: durum adı → bir sonraki değeri. `saatsiz` ise durum giriş değişince hemen güncellenir (tutucu) */
  durum?: Record<string, string>;
  saatsiz?: boolean;
  /** Hafızalı devrede sırayla verilen girişler; giriş yoksa yalnızca saat sayısı kadar boş satır */
  dizi?: Bit[][];
  /** Örnek çözüm (beklenen ifadeden farklı kapılarla kurulacaksa). Adlar birbirine başvurabilir: { Q: "NOR(R, P)", P: "NOR(S, Q)" } */
  cozum?: Record<string, string>;
};
export type Satir = { girdi: Bit[]; beklenen: (Bit | undefined)[]; bulunan: (Bit | undefined)[]; dogru: boolean };

const girisAdlari = (g: DevreGorevi) => g.girisler.filter((x) => x !== "1");

/** Görevin tablosu: hafızasız devrede bütün giriş durumları, hafızalı devrede sıralı adımlar */
export function beklenenTablo(g: DevreGorevi): { girdi: Bit[]; beklenen: (Bit | undefined)[] }[] {
  const adlar = girisAdlari(g);
  const cikis = Object.values(g.cikislar).map(ifadeOku);
  if (!g.durum) {
    return Array.from({ length: 2 ** adlar.length }, (_, n) => {
      const girdi = adlar.map((_, i) => ((n >> (adlar.length - 1 - i)) & 1) as Bit);
      const d = Object.fromEntries(adlar.map((a, i) => [a, girdi[i]]));
      return { girdi, beklenen: cikis.map((e) => (g.onemsiz?.includes(n) ? undefined : ifadeHesapla(e, d))) };
    });
  }
  const gecis = Object.entries(g.durum).map(([ad, e]) => [ad, ifadeOku(e)] as const);
  let durum: Record<string, Bit> = Object.fromEntries(gecis.map(([ad]) => [ad, 0]));
  return g.dizi!.map((girdi) => {
    const giris = Object.fromEntries(adlar.map((a, i) => [a, girdi[i]]));
    const ilerle = () => { const d = { ...giris, ...durum }; durum = Object.fromEntries(gecis.map(([ad, e]) => [ad, ifadeHesapla(e, d)])); };
    if (g.saatsiz) ilerle();
    const beklenen = cikis.map((e) => ifadeHesapla(e, { ...giris, ...durum }));
    if (!g.saatsiz) ilerle();
    return { girdi, beklenen };
  });
}

/** Öğrencinin devresini görevin tablosuyla karşılaştırır */
export function kontrolEt(devre: Devre, g: DevreGorevi): { satirlar: Satir[]; dogru: boolean; mesaj: string } {
  const adlar = girisAdlari(g), lambalar = Object.keys(g.cikislar);
  let deger: Degerler = {};
  let durulmadi = false;
  const satirlar = beklenenTablo(g).map(({ girdi, beklenen }) => {
    const giris: Record<string, Bit> = { "1": 1, ...Object.fromEntries(adlar.map((a, i) => [a, girdi[i]])) };
    const s = calistir(devre, giris, g.durum ? deger : {});
    deger = s.deger;
    durulmadi ||= !s.duruldu;
    const bulunan = lambalar.map((l) => deger[`=${l}`]);
    if (g.durum && !g.saatsiz) deger = saatVer(devre, giris, deger);
    return { girdi, beklenen, bulunan, dogru: beklenen.every((b, i) => b === undefined || b === bulunan[i]) };
  });
  const bosLamba = lambalar.find((l) => !devre.teller[`=${l}`]);
  const bosKapi = devre.kapilar.find((k) => KAPILAR[k.tur].giris.some((_, i) => !devre.teller[`${k.id}:${i}`]));
  const yanlis = satirlar.filter((s) => !s.dogru).length;
  const fazla = g.enCok !== undefined && devre.kapilar.length > g.enCok;
  const mesaj = bosLamba ? `${bosLamba} lambası bağlı değil.`
    : yanlis && bosKapi ? `Bir ${KAPILAR[bosKapi.tur].ad} kapısının girişi boş.`
    : durulmadi ? "Devre durulmuyor: çıkış kendi girişine geri dönüyor."
    : yanlis ? `${satirlar.length} satırın ${yanlis} tanesi tutmuyor.`
    : fazla ? `Tablo doğru, ama en çok ${g.enCok} kapı kullanabilirsin.`
    : "Doğru, bütün satırlar tutuyor.";
  return { satirlar, dogru: !bosLamba && !yanlis && !fazla && !durulmadi, mesaj };
}

/** Görevin örnek çözümünü kurar ve kapıları soldan sağa dizer. Aynı ara sonuç tek kapıyla kurulur. */
export function cozumDevresi(g: DevreGorevi): Devre {
  const tanim = Object.fromEntries(Object.entries(g.cozum ?? g.cikislar).map(([ad, e]) => [ad, ifadeOku(e)]));
  const kapilar: Kapi[] = [], teller: Record<string, string> = {}, kurulan = new Map<string, string>(), derinlik: Record<string, number> = {};
  const kur = (e: Ifade): string => {
    if (e.t === "ad") return !g.girisler.includes(e.ad) && tanim[e.ad] ? kur(tanim[e.ad]) : e.ad;
    // Flip-flop çıkışının tersi için ayrı kapı gerekmez
    if (e.t === "DEGIL" && e.g[0].t === "ad" && !g.girisler.includes(e.g[0].ad)) {
      const t = tanim[e.g[0].ad];
      if (t && t.t !== "ad" && flipFlopMu(t.t)) return `${kur(t)}'`;
    }
    const iz = JSON.stringify(e);
    if (kurulan.has(iz)) return kurulan.get(iz)!;
    const id = `k${kapilar.length + 1}`;
    kurulan.set(iz, id);
    kapilar.push({ id, tur: e.t, x: 0, y: 0 });
    derinlik[id] = 0;
    const kaynaklar = e.g.map(kur);
    kaynaklar.forEach((k, i) => { teller[`${id}:${i}`] = k; });
    derinlik[id] = g.saatsiz ? 1 : 1 + Math.max(0, ...kaynaklar.map((k) => derinlik[sahibi(k)] ?? 0));
    return id;
  };
  for (const l of Object.keys(g.cikislar)) teller[`=${l}`] = kur({ t: "ad", ad: tanim[l] ? l : g.cikislar[l] });
  const sutunSayisi = Math.max(1, ...kapilar.map((k) => derinlik[k.id]));
  const yukseklik: Record<string, number> = Object.fromEntries(g.girisler.map((a, i) => [a, (i + 0.5) / g.girisler.length]));
  for (let s = 1; s <= sutunSayisi; s++) {
    const sutun = kapilar.filter((k) => derinlik[k.id] === s).map((k) => {
      const ys = KAPILAR[k.tur].giris.map((_, i) => yukseklik[sahibi(teller[`${k.id}:${i}`])] ?? 0.5);
      return { k, ort: ys.reduce((a, b) => a + b, 0) / ys.length };
    }).sort((a, b) => a.ort - b.ort);
    sutun.forEach(({ k, ort }, i) => {
      k.x = sutunSayisi === 1 ? 0.5 : 0.12 + (0.84 * (s - 1)) / (sutunSayisi - 1);
      k.y = sutun.length === 1 ? Math.min(0.9, Math.max(0.1, ort)) : i / (sutun.length - 1);
      yukseklik[k.id] = k.y;
    });
  }
  return { kapilar, teller };
}
