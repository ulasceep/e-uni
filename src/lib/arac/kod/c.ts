import type { Adim, Goster, Iz } from "./iz";
import { EN_COK_ADIM, KodHatasi, sabitle } from "./iz.ts";

/** Derse yetecek kadar C: temel türler, dizi, işaretçi, struct, fonksiyon, özyineleme ve sık kullanılan kütüphane fonksiyonları. */

// ================= Türler =================
type Tur =
  | { k: "s"; ad: string; boy: number; isaretsiz?: boolean; ondalik?: boolean }
  | { k: "v" }
  | { k: "p"; of: Tur }
  | { k: "d"; of: Tur; n: number }
  | { k: "y"; ad: string; alanlar: { ad: string; tur: Tur; yer: number }[]; n: number; boy: number; hiza: number };
const s = (ad: string, boy: number, ek: object = {}): Tur => ({ k: "s", ad, boy, ...ek });
const INT = s("int", 4), CHAR = s("char", 1), DOUBLE = s("double", 8, { ondalik: true }), FLOAT = s("float", 4, { ondalik: true }), LONG = s("long", 8), VOID: Tur = { k: "v" };
const UINT = s("unsigned", 4, { isaretsiz: true }), ULONG = s("unsigned long", 8, { isaretsiz: true });
const isaretci = (of: Tur): Tur => ({ k: "p", of });
/** Bellekte kaplanan göz sayısı: her temel değer bir göz */
const goz = (t: Tur): number => (t.k === "d" ? t.n * goz(t.of) : t.k === "y" ? t.n : 1);
const boyut = (t: Tur): number => (t.k === "d" ? t.n * boyut(t.of) : t.k === "v" ? 1 : t.k === "p" ? 8 : t.boy);
const hiza = (t: Tur): number => (t.k === "d" ? hiza(t.of) : t.k === "y" ? t.hiza : boyut(t));

// ================= Sözcükler =================
type Sozcuk = { t: "ad" | "sayi" | "kar" | "dize" | "im" | "son"; y: string; v?: number; tur?: Tur; satir: number };
const IM = ["<<=", ">>=", "...", "->", "++", "--", "<<", ">>", "<=", ">=", "==", "!=", "&&", "||", "+=", "-=", "*=", "/=", "%=", "&=", "|=", "^=", ..."+-*/%=<>!&|^~?:;,.()[]{}"];
const KACIS: Record<string, string> = { n: "\n", t: "\t", r: "\r", "0": "\0", a: "\x07", b: "\b", "\\": "\\", "'": "'", '"': '"', "?": "?" };
function sozcukler(kod: string): Sozcuk[] {
  const l: Sozcuk[] = [], tanim = new Map<string, Sozcuk[]>();
  const satirlar = kod.replace(/\r/g, "").split("\n");
  let blok = false;
  satirlar.forEach((ham, no) => {
    const satir = no + 1, hata = (m: string): never => { throw new KodHatasi(m, satir); };
    let i = 0, m = ham.match(/^\s*#\s*(\w+)\s*(.*)$/);
    if (!blok && m) {
      if (m[1] === "define") {
        const d = m[2].match(/^(\w+)(\(?)\s*(.*)$/);
        if (!d || d[2]) hata("Yalnızca sabit tanımlayan #define kullanılabilir.");
        tanim.set(d![1], oku(d![3], satir));
      }
      return;
    }
    l.push(...oku(ham, satir));
    function oku(k: string, satir: number): Sozcuk[] {
      const cik: Sozcuk[] = [];
      for (i = 0; i < k.length; ) {
        if (blok) { const b = k.indexOf("*/", i); if (b < 0) return cik; blok = false; i = b + 2; continue; }
        const r = k.slice(i);
        if (/^\s/.test(r)) { i++; continue; }
        if (r.startsWith("//")) break;
        if (r.startsWith("/*")) { blok = true; i += 2; continue; }
        if ((m = r.match(/^(0[xX][\da-fA-F]+|\d+)([uUlL]*)(?![\d.eE])/))) {
          const v = /^0[0-7]+$/.test(m[1]) ? parseInt(m[1], 8) : Number(m[1]);
          cik.push({ t: "sayi", y: m[0], v, tur: /l/i.test(m[2]) || v > 2147483647 ? LONG : /u/i.test(m[2]) ? UINT : INT, satir }); i += m[0].length; continue;
        }
        if ((m = r.match(/^(\d+\.\d*|\.\d+|\d+)([eE][+-]?\d+)?([fFlL]?)/))) { cik.push({ t: "sayi", y: m[0], v: Number(m[1] + (m[2] ?? "")), tur: /f/i.test(m[3]) ? FLOAT : DOUBLE, satir }); i += m[0].length; continue; }
        if ((m = r.match(/^[A-Za-z_]\w*/))) { i += m[0].length; const d = tanim.get(m[0]); cik.push(...(d ? d.map((x) => ({ ...x, satir })) : [{ t: "ad" as const, y: m[0], satir }])); continue; }
        if (r[0] === '"' || r[0] === "'") {
          let j = 1, y = "";
          while (j < r.length && r[j] !== r[0]) { if (r[j] === "\\") { y += KACIS[r[j + 1]] ?? hata(`\\${r[j + 1]} diye bir kaçış yok.`); j += 2; } else y += r[j++]; }
          if (j >= r.length) hata(r[0] === '"' ? "Metnin kapanış tırnağı eksik." : "Karakterin kapanış tırnağı eksik.");
          if (r[0] === "'") { const b = bayt(y); if (b.length !== 1) hata("Tek tırnak içinde tek karakter olur."); cik.push({ t: "kar", y, v: (b[0] << 24) >> 24, satir }); }
          else if (cik.at(-1)?.t === "dize") cik.at(-1)!.y += y; else cik.push({ t: "dize", y, satir });
          i += j + 1; continue;
        }
        const im = IM.find((x) => r.startsWith(x)) ?? hata(`“${r[0]}” burada kullanılamaz.`);
        cik.push({ t: "im", y: im, satir }); i += im.length;
      }
      return cik;
    }
  });
  // Yan yana yazılan metinler birleşir
  for (let i = l.length - 1; i > 0; i--) if (l[i].t === "dize" && l[i - 1].t === "dize") { l[i - 1].y += l[i].y; l.splice(i, 1); }
  l.push({ t: "son", y: "dosya sonu", satir: l.at(-1)?.satir ?? 1 });
  return l;
}
const bayt = (y: string) => [...new TextEncoder().encode(y)];

// ================= Ayrıştırma =================
type Ifade = { t: string; satir: number; a?: Ifade; b?: Ifade; c?: Ifade; op?: string; ad?: string; v?: number; tur?: Tur; y?: string; l?: Ifade[]; adr?: number };
type Bildirim = { ad: string; tur: Tur; ilk?: Ifade; satir: number; bos?: boolean; adr?: number };
type Komut = { t: string; satir: number; e?: Ifade; bas?: Komut; adim?: Ifade; g?: Komut; d?: Komut; l?: Komut[]; b?: Bildirim[]; v?: Ifade; statik?: boolean };
type Fonk = { ad: string; donus: Tur; par: Bildirim[]; govde: Komut; satir: number };
type Program = { fonk: Map<string, Fonk>; genel: Komut[] };

const TUR_SOZCUK = new Set(["int", "char", "short", "long", "unsigned", "signed", "float", "double", "void", "const", "static", "struct", "enum", "size_t", "bool", "extern", "register"]);
const ONCELIK: Record<string, number> = { "||": 1, "&&": 2, "|": 3, "^": 4, "&": 5, "==": 6, "!=": 6, "<": 7, ">": 7, "<=": 7, ">=": 7, "<<": 8, ">>": 8, "+": 9, "-": 9, "*": 10, "/": 10, "%": 10 };

function ayristir(kod: string): Program {
  const l = sozcukler(kod), yapilar = new Map<string, Tur & { k: "y" }>(), takma = new Map<string, Tur>(), sabit = new Map<string, number>();
  let i = 0;
  const bak = (y: string, n = 0) => l[i + n]?.y === y && l[i + n].t !== "dize" && l[i + n].t !== "kar";
  const ye = (y: string) => bak(y) && !!++i;
  const hata = (m: string, satir = l[i].satir): never => { throw new KodHatasi(m, satir); };
  const iste = (y: string) => { if (!ye(y)) hata(y === ";" || y === ")" ? `“${y}” eksik.` : `“${y}” bekleniyordu, “${l[i].y}” geldi.`, y === ";" ? l[Math.max(0, i - 1)].satir : l[i].satir); };
  const ad = () => (l[i].t === "ad" ? l[i++].y : hata(`Burada bir ad bekleniyordu, “${l[i].y}” geldi.`));
  const turMu = (n = 0) => l[i + n].t === "ad" && (TUR_SOZCUK.has(l[i + n].y) || takma.has(l[i + n].y));
  let statik = false;

  function temelTur(): Tur {
    const w: string[] = [];
    let t: Tur | undefined;
    statik = false;
    while (turMu()) {
      const y = l[i].y;
      if (y === "const" || y === "extern" || y === "register" || y === "signed") i++;
      else if (y === "static") { statik = true; i++; }
      else if (y === "struct") { i++; t = yapi(); }
      else if (y === "enum") { i++; if (l[i].t === "ad") i++; if (ye("{")) { let v = 0; while (!ye("}")) { const a = ad(); if (ye("=")) v = sabitDeger(uclu()); sabit.set(a, v++); ye(","); } } t = INT; }
      else if (takma.has(y)) { if (w.length || t) break; i++; t = takma.get(y); }
      else { w.push(y); i++; }
    }
    if (t) return t;
    const var_ = (x: string) => w.includes(x);
    if (var_("void")) return VOID;
    if (var_("double")) return DOUBLE;
    if (var_("float")) return FLOAT;
    if (var_("size_t")) return ULONG;
    if (var_("bool")) return INT;
    const u = var_("unsigned");
    if (var_("char")) return u ? s("unsigned char", 1, { isaretsiz: true }) : CHAR;
    if (var_("short")) return u ? s("unsigned short", 2, { isaretsiz: true }) : s("short", 2);
    if (var_("long")) return u ? ULONG : LONG;
    return u ? UINT : INT;
  }
  function yapi(): Tur {
    const isim = l[i].t === "ad" ? ad() : `yapi${i}`;
    let t = yapilar.get(isim);
    if (!t) yapilar.set(isim, (t = { k: "y", ad: isim, alanlar: [], n: 0, boy: 0, hiza: 1 }));
    if (ye("{")) {
      while (!ye("}")) {
        const temel = temelTur();
        do { const b = bildirici(temel); t.alanlar.push({ ad: b.ad, tur: b.tur, yer: t.n }); t.n += goz(b.tur); const h = hiza(b.tur); t.hiza = Math.max(t.hiza, h); t.boy = Math.ceil(t.boy / h) * h + boyut(b.tur); } while (ye(","));
        iste(";");
      }
      t.boy = Math.ceil(t.boy / t.hiza) * t.hiza;
    }
    return t;
  }
  /** Yıldızlar, ad ve köşeli parantezler */
  function bildirici(t: Tur, adsiz = false): Bildirim {
    const satir = l[i].satir;
    while (ye("*")) { t = isaretci(t); ye("const"); }
    if (bak("(") && bak("*", 1)) hata("Fonksiyon işaretçisi bu araçta yok.");
    const isim = adsiz && l[i].t !== "ad" ? "" : ad();
    const boylar: number[] = [];
    let bos = false;
    while (ye("[")) { if (ye("]")) { boylar.push(0); bos = true; } else { boylar.push(sabitDeger(uclu(), true)); iste("]"); } }
    for (const n of boylar.reverse()) t = { k: "d", of: t, n };
    return { ad: isim, tur: t, satir, bos };
  }
  function sabitDeger(e: Ifade, dizi = false): number {
    if (e.t === "sayi") return e.v!;
    if (e.t === "iki") { const a = sabitDeger(e.a!, dizi), b = sabitDeger(e.b!, dizi); return ({ "+": a + b, "-": a - b, "*": a * b, "/": Math.trunc(a / b) } as Record<string, number>)[e.op!] ?? hata("Sabit değer bekleniyordu."); }
    if (e.t === "tek" && e.op === "-") return -sabitDeger(e.a!);
    return hata(dizi ? "Dizi boyutu sabit bir sayı olmalı." : "Sabit değer bekleniyordu.", e.satir);
  }

  // ---- İfadeler ----
  const ifade = (): Ifade => { let e = atama(); while (bak(",")) { const satir = l[i++].satir; e = { t: "virgul", satir, a: e, b: atama() }; } return e; };
  function atama(): Ifade {
    const e = uclu(), y = l[i].y;
    if (l[i].t === "im" && /^([-+*/%&|^]|<<|>>)?=$/.test(y)) { const satir = l[i++].satir; return { t: "ata", satir, op: y.slice(0, -1), a: e, b: atama() }; }
    return e;
  }
  function uclu(): Ifade {
    const e = ikili(1);
    if (!bak("?")) return e;
    const satir = l[i++].satir, b = ifade(); iste(":");
    return { t: "uclu", satir, a: e, b, c: uclu() };
  }
  function ikili(n: number): Ifade {
    let e = tekli();
    while (l[i].t === "im" && ONCELIK[l[i].y] >= n) { const { y, satir } = l[i++]; e = { t: "iki", satir, op: y, a: e, b: ikili(ONCELIK[y] + 1) }; }
    return e;
  }
  function tekli(): Ifade {
    const { y, satir, t } = l[i];
    if (t === "im") {
      if (y === "++" || y === "--") { i++; return { t: "on", satir, op: y, a: tekli() }; }
      if ("-+!~*&".includes(y)) { i++; return { t: "tek", satir, op: y, a: tekli() }; }
      if (y === "(" && turMu(1)) { i++; let tur = temelTur(); while (ye("*")) tur = isaretci(tur); iste(")"); return { t: "cevir", satir, tur, a: tekli() }; }
    }
    if (t === "ad" && y === "sizeof") {
      i++;
      if (bak("(") && turMu(1)) { i++; const b = bildirici(temelTur(), true); iste(")"); return { t: "boy", satir, tur: b.tur }; }
      return { t: "boy", satir, a: tekli() };
    }
    return sonek();
  }
  function sonek(): Ifade {
    const x = l[i++], satir = x.satir;
    let e: Ifade;
    if (x.t === "sayi") e = { t: "sayi", satir, v: x.v, tur: x.tur };
    else if (x.t === "kar") e = { t: "sayi", satir, v: x.v, tur: INT };
    else if (x.t === "dize") e = { t: "dize", satir, y: x.y };
    else if (x.y === "(" && x.t === "im") { e = ifade(); iste(")"); }
    else if (x.t === "ad") e = sabit.has(x.y) ? { t: "sayi", satir, v: sabit.get(x.y), tur: INT } : x.y === "NULL" ? { t: "sayi", satir, v: 0, tur: isaretci(VOID) } : { t: "ad", satir, ad: x.y };
    else { i--; return hata(`“${x.y}” burada beklenmiyordu.`, x.t === "son" ? satir : l[i].satir); }
    for (;;) {
      if (ye("[")) { const b = ifade(); iste("]"); e = { t: "ind", satir, a: e, b }; }
      else if (ye("(")) { const a: Ifade[] = []; if (!ye(")")) { do a.push(atama()); while (ye(",")); iste(")"); } if (e.t !== "ad") hata("Yalnızca adı bilinen fonksiyon çağrılabilir."); e = { t: "cagri", satir, ad: e.ad, l: a }; }
      else if (ye(".")) e = { t: "alan", satir, a: e, ad: ad() };
      else if (ye("->")) e = { t: "alan", satir, a: { t: "tek", satir, op: "*", a: e }, ad: ad() };
      else if (bak("++") || bak("--")) e = { t: "son", satir, op: l[i++].y, a: e };
      else return e;
    }
  }

  // ---- Komutlar ----
  function ilkDeger(): Ifade {
    if (!bak("{")) return atama();
    const satir = l[i++].satir, liste: Ifade[] = [];
    while (!ye("}")) { liste.push(ilkDeger()); if (!bak("}")) iste(","); }
    return { t: "kume", satir, l: liste };
  }
  function bildirim(temel: Tur, ilk: Bildirim, st: boolean): Komut {
    const b: Bildirim[] = [];
    for (let x = ilk; ; x = bildirici(temel)) {
      if (ye("=")) x.ilk = ilkDeger();
      if (x.bos && x.tur.k === "d") { if (!x.ilk) hata("Dizi boyutu ya da ilk değerleri yazılmalı.", x.satir); x.tur = { ...x.tur, n: x.ilk!.t === "dize" ? bayt(x.ilk!.y!).length + 1 : x.ilk!.l!.length }; }
      b.push(x);
      if (!ye(",")) break;
    }
    iste(";");
    return { t: "bildirim", satir: ilk.satir, b, statik: st };
  }
  function komut(): Komut {
    const { y, satir, t } = l[i];
    if (t === "im" && y === "{") { i++; const k: Komut[] = []; while (!ye("}")) { if (l[i].t === "son") hata("“}” eksik."); k.push(komut()); } return { t: "blok", satir, l: k }; }
    if (ye(";")) return { t: "blok", satir, l: [] };
    if (t === "ad") switch (y) {
      case "if": { i++; iste("("); const e = ifade(); iste(")"); const g = komut(); return { t: "if", satir, e, g, d: ye("else") ? komut() : undefined }; }
      case "while": { i++; iste("("); const e = ifade(); iste(")"); return { t: "while", satir, e, g: komut() }; }
      case "do": { i++; const g = komut(), s2 = l[i].satir; iste("while"); iste("("); const e = ifade(); iste(")"); iste(";"); return { t: "do", satir: s2, e, g }; }
      case "for": {
        i++; iste("(");
        let bas: Komut | undefined;
        if (!ye(";")) { if (turMu()) { const tt = temelTur(); bas = bildirim(tt, bildirici(tt), false); } else { bas = { t: "ifade", satir, e: ifade() }; iste(";"); } }
        const e = bak(";") ? undefined : ifade(); iste(";");
        const adim = bak(")") ? undefined : ifade(); iste(")");
        return { t: "for", satir, bas, e, adim, g: komut() };
      }
      case "switch": { i++; iste("("); const e = ifade(); iste(")"); return { t: "switch", satir, e, g: komut() }; }
      case "case": { i++; const v = uclu(); iste(":"); return { t: "case", satir, v }; }
      case "default": i++; iste(":"); return { t: "case", satir };
      case "break": case "continue": i++; iste(";"); return { t: y, satir };
      case "return": { i++; const e = bak(";") ? undefined : ifade(); iste(";"); return { t: "return", satir, e }; }
      case "goto": hata("goto bu araçta yok."); break;
      case "else": hata("Bu else hiçbir if'e bağlı değil.");
    }
    if (ye("typedef")) { takmaAd(); return { t: "blok", satir, l: [] }; }
    if (turMu()) { const temel = temelTur(), st = statik; if (ye(";")) return { t: "blok", satir, l: [] }; return bildirim(temel, bildirici(temel), st); }
    const e = ifade(); iste(";");
    return { t: "ifade", satir, e };
  }

  function takmaAd() { const temel = temelTur(); do { const b = bildirici(temel); takma.set(b.ad, b.tur); } while (ye(",")); iste(";"); }

  const p: Program = { fonk: new Map(), genel: [] };
  while (l[i].t !== "son") {
    if (ye("typedef")) { takmaAd(); continue; }
    if (!turMu()) hata(`“${l[i].y}” burada beklenmiyordu.`);
    const temel = temelTur();
    if (ye(";")) continue;
    const b = bildirici(temel);
    if (!ye("(")) { p.genel.push(bildirim(temel, b, false)); continue; }
    const par: Bildirim[] = [];
    if (!ye(")")) {
      if (bak("void") && bak(")", 1)) i++;
      else do { const x = bildirici(temelTur(), true); if (x.tur.k === "d") x.tur = isaretci(x.tur.of); par.push(x); } while (ye(","));
      iste(")");
    }
    if (ye(";")) continue;
    if (!bak("{")) hata("Fonksiyonun gövdesi eksik.");
    p.fonk.set(b.ad, { ad: b.ad, donus: b.tur, par, govde: komut(), satir: b.satir });
  }
  if (!p.fonk.has("main")) throw new KodHatasi("main fonksiyonu yok.", 1);
  return p;
}

// ================= Çalıştırma =================
type Deger = { tur: Tur; v: number; ayir?: number; sifir?: boolean };
type Kutu = { tur: Tur; adr: number };
type Cerceve = { no: number; ad: string; kapsam: Map<string, Kutu>[]; donus?: string };
type Blok = { bas: number; son: number; ad: string; tur: Tur; no: number; canli: boolean };
type Sonuc = "break" | "continue" | { v: Deger } | undefined;

export function cCalistir(kod: string, girdi = ""): Iz {
  const adimlar: Adim[] = [];
  let satir = 1;
  try {
    const p = ayristir(kod);
    calistir(p, girdi, adimlar, (n) => { satir = n; });
  } catch (h) {
    if (h instanceof KodHatasi) return { adimlar, hata: `${h.satir || satir}. satır: ${h.message}` };
    if (h instanceof RangeError) return { adimlar, hata: `${satir}. satır: Fonksiyon kendini durmadan çağırıyor; temel durumu denetle.` };
    throw h;
  }
  return { adimlar };
}

function calistir(p: Program, girdi: string, adimlar: Adim[], satirda: (n: number) => void) {
  const bellek: (number | undefined | null)[] = [null], bloklar: Blok[] = [], cerceveler: Cerceve[] = [], genel = new Map<string, Kutu>();
  const cikti: number[] = [];
  let simdi = 1, ciktiYazi = "", gi = 0, sayac = 0, yigin = 0;
  const statikler = new Map<Bildirim, Kutu>();
  const g = bayt(girdi);
  const hata = (m: string): never => { throw new KodHatasi(m, simdi); };

  // ---- Bellek ----
  /** Her blok arasında bir koruma gözü durur; taşma böyle yakalanır */
  function ayir(tur: Tur, ad: string, n = goz(tur), sifir = false): number {
    const bas = bellek.length;
    if (bas + n > 200_000) hata("Çok fazla bellek ayrıldı.");
    for (let k = 0; k < n; k++) bellek.push(sifir ? 0 : undefined);
    bellek.push(null);
    bloklar.push({ bas, son: bas + n, ad, tur, no: cerceveler.at(-1)?.no ?? 0, canli: true });
    return bas;
  }
  const blokBul = (adr: number) => bloklar.findLast((b) => adr >= b.bas && adr <= b.son);
  function denetle(adr: number) {
    if (!adr) hata("NULL işaretçinin gösterdiği yere bakılamaz.");
    const b = blokBul(adr);
    if (!b || adr >= b.son || bellek[adr] === null) hata(b && !b.canli ? "Bu bellek artık geçerli değil (free edildi ya da fonksiyon bitti)." : "Dizinin sınırı aşıldı.");
  }
  function oku(tur: Tur, adr: number): Deger {
    if (tur.k === "d") return { tur: isaretci(tur.of), v: adr };
    if (tur.k === "y") return { tur, v: adr };
    denetle(adr);
    const v = bellek[adr];
    if (v === undefined) hata("Henüz değer verilmemiş bir değişken okunuyor.");
    return { tur, v: v! };
  }
  function yaz(tur: Tur, adr: number, d: Deger): Deger {
    if (tur.k === "y") { for (let k = 0; k < tur.n; k++) bellek[adr + k] = bellek[d.v + k]; return d; }
    denetle(adr);
    const c = cevir(d, tur);
    bellek[adr] = c.v;
    return c;
  }
  function cevir(d: Deger, tur: Tur): Deger {
    if (tur.k === "p") {
      if (d.ayir !== undefined && tur.of.k !== "v") { const n = Math.floor(d.ayir / boyut(tur.of)); return { tur, v: ayir({ k: "d", of: tur.of, n }, `malloc ${++yigin}`, n * goz(tur.of), d.sifir) }; }
      return { ...d, tur };
    }
    if (tur.k !== "s") return d;
    let v = d.v;
    if (tur.ondalik) return { tur, v: tur.boy === 4 ? Math.fround(v) : v };
    v = Math.trunc(v);
    if (tur.boy === 8) { if (Math.abs(v) > Number.MAX_SAFE_INTEGER) hata("Sayı bu araç için çok büyük."); return { tur, v }; }
    v = tur.boy === 1 ? (tur.isaretsiz ? v & 255 : (v << 24) >> 24) : tur.boy === 2 ? (tur.isaretsiz ? v & 65535 : (v << 16) >> 16) : tur.isaretsiz ? v >>> 0 : v | 0;
    return { tur, v };
  }

  // ---- Görünüm ----
  const karYaz = (v: number) => { const c = v & 255; return c === 0 ? "'\\0'" : c === 10 ? "'\\n'" : c === 9 ? "'\\t'" : c >= 32 && c < 127 ? `'${String.fromCharCode(c)}'` : String(v); };
  const ondalikYaz = (v: number) => { if (!Number.isFinite(v)) return String(v); const y = String(+v.toPrecision(6)); return /[.e]/.test(y) ? y : `${y}.0`; };
  function hedefAdi(adr: number): string {
    const b = blokBul(adr);
    if (!b || !b.canli) return "geçersiz";
    let ad = b.ad, t = b.tur, k = adr - b.bas;
    while (t.k === "d" || (t.k === "y" && k > 0)) {
      if (t.k === "d") { const n = goz(t.of); ad += `[${Math.floor(k / n)}]`; k %= n; t = t.of; }
      else { const a: { ad: string; tur: Tur; yer: number } = t.alanlar.findLast((x) => x.yer <= k)!; ad += `.${a.ad}`; k -= a.yer; t = a.tur; }
    }
    return ad;
  }
  function kisa(t: Tur, adr: number): string {
    if (t.k === "d" && t.of.k === "s" && t.of.boy === 1) { const b: number[] = []; for (let k = 0; k < t.n && bellek[adr + k]; k++) b.push(bellek[adr + k]! & 255); return `"${new TextDecoder().decode(new Uint8Array(b))}"`; }
    if (t.k === "d") return `{${Array.from({ length: t.n }, (_, k) => kisa(t.of, adr + k * goz(t.of))).join(", ")}}`;
    if (t.k === "y") return `{${t.alanlar.map((a) => kisa(a.tur, adr + a.yer)).join(", ")}}`;
    const v = bellek[adr];
    if (v === undefined || v === null) return "?";
    if (t.k === "p") return v ? `→ ${hedefAdi(v)}` : "NULL";
    if (t.k === "s" && t.ondalik) return ondalikYaz(v);
    return t.k === "s" && t.boy === 1 ? karYaz(v) : String(v);
  }
  function goster(t: Tur, adr: number): Goster {
    if (t.k === "d" && t.n <= 40) {
      const { of } = t, n = goz(of);
      if (of.k === "d" && !(of.of.k === "s" && of.of.boy === 1)) return { sutun: of.n, h: Array.from({ length: t.n * of.n }, (_, k) => [`[${Math.floor(k / of.n)}][${k % of.n}]`, kisa(of.of, adr + k * goz(of.of))]) };
      if (of.k === "y") return { h: Array.from({ length: t.n }, (_, k) => of.alanlar.map((a): [string, string] => [`[${k}].${a.ad}`, kisa(a.tur, adr + k * n + a.yer)])).flat(), sutun: of.alanlar.length };
      return { h: Array.from({ length: t.n }, (_, k) => [`[${k}]`, kisa(of, adr + k * n)]) };
    }
    if (t.k === "y") return { h: t.alanlar.map((a) => [`.${a.ad}`, kisa(a.tur, adr + a.yer)]) };
    return { y: kisa(t, adr) };
  }
  function adimEkle(satir: number, dal = false) {
    simdi = satir || simdi; satirda(simdi);
    if (adimlar.length >= EN_COK_ADIM) hata("Program çok uzun sürdü; sonsuz döngü olabilir.");
    const c = cerceveler.map((f) => {
      const d = new Map<string, Goster>();
      for (const k of f.kapsam) for (const [ad, b] of k) { d.delete(ad); d.set(ad, goster(b.tur, b.adr)); }
      return { no: f.no, ad: f.ad, d: [...d], donus: f.donus };
    });
    const gd = [...genel].map(([ad, b]): [string, Goster] => [ad, goster(b.tur, b.adr)]), y = bloklar.filter((b) => b.canli && b.ad.startsWith("malloc"));
    if (gd.length) c.unshift({ no: 0, ad: "Genel", d: gd, donus: undefined });
    if (y.length) c.unshift({ no: -1, ad: "Yığın bellek", d: y.map((b) => [b.ad, goster(b.tur, b.bas)]), donus: undefined });
    adimlar.push({ satir, dal, cerceveler: c, cikti: ciktiYazi });
  }
  const bas = (b: number[]) => { cikti.push(...b); if (cikti.length > 20_000) hata("Ekrana çok fazla yazıldı."); ciktiYazi = new TextDecoder().decode(new Uint8Array(cikti)); };

  // ---- İfadeler ----
  const bul = (ad: string): Kutu => {
    const f = cerceveler.at(-1);
    for (let k = (f?.kapsam.length ?? 0) - 1; k >= 0; k--) { const b = f!.kapsam[k].get(ad); if (b) return b; }
    return genel.get(ad) ?? hata(p.fonk.has(ad) ? `${ad} bir fonksiyon; parantezle çağrılır.` : `${ad} tanımlı değil.`);
  };
  function adresi(e: Ifade): Kutu {
    simdi = e.satir;
    if (e.t === "ad") return bul(e.ad!);
    if (e.t === "tek" && e.op === "*") { const d = hesapla(e.a!); if (d.tur.k !== "p") return hata("* yalnızca işaretçinin önüne yazılır."); return { tur: d.tur.of, adr: d.v }; }
    if (e.t === "ind") {
      const a = e.a!.t === "ad" || e.a!.t === "alan" || e.a!.t === "ind" ? adresi(e.a!) : null, i = tam(hesapla(e.b!));
      if (a?.tur.k === "d") { if (i < 0 || i >= a.tur.n) hata(`İndis sınırın dışında: ${i}. Geçerli aralık 0–${a.tur.n - 1}.`); return { tur: a.tur.of, adr: a.adr + i * goz(a.tur.of) }; }
      const d = a ? oku(a.tur, a.adr) : hesapla(e.a!);
      if (d.tur.k !== "p") return hata("Köşeli parantez yalnızca dizi ya da işaretçiyle kullanılır.");
      const adr = d.v + i * goz(d.tur.of), b = d.v ? blokBul(d.v) : undefined;
      if (b && (adr < b.bas || adr >= b.son)) hata(`İndis dizinin dışına çıkıyor: ${i}.`);
      return { tur: d.tur.of, adr };
    }
    if (e.t === "alan") {
      const d = e.a!.t === "cagri" ? hesapla(e.a!) : null, a = d ? { tur: d.tur, adr: d.v } : adresi(e.a!);
      if (a.tur.k !== "y") return hata(a.tur.k === "p" ? "İşaretçide . yerine -> kullanılır." : `“.${e.ad}” yalnızca struct değişkeninde olur.`);
      if (!a.adr) hata("NULL işaretçinin gösterdiği yere bakılamaz.");
      const f = a.tur.alanlar.find((x) => x.ad === e.ad);
      if (!f) return hata(`Bu yapıda ${e.ad} alanı yok.`);
      return { tur: f.tur, adr: a.adr + f.yer };
    }
    return hata("Buraya değer yazılamaz.");
  }
  const tam = (d: Deger) => (d.tur.k === "s" && !d.tur.ondalik ? d.v : hata("Burada tam sayı gerekir."));
  /** Aritmetikte ortak tür: ondalık > long > unsigned > int */
  const ortak = (a: Tur, b: Tur): Tur => {
    if (a.k !== "s" || b.k !== "s") return hata("Bu iki tür birlikte hesaplanamaz.");
    if (a.ondalik || b.ondalik) return [a, b].some((t) => t.ondalik && t.boy === 8) ? DOUBLE : FLOAT;
    if (a.boy === 8 || b.boy === 8) return (a.boy === 8 && a.isaretsiz) || (b.boy === 8 && b.isaretsiz) ? ULONG : LONG;
    return (a.boy === 4 && a.isaretsiz) || (b.boy === 4 && b.isaretsiz) ? UINT : INT;
  };
  function ikili(op: string, a: Deger, b: Deger): Deger {
    if (a.tur.k === "p" || b.tur.k === "p") {
      if (["==", "!=", "<", ">", "<=", ">="].includes(op)) return { tur: INT, v: +karsilastir(op, a.v, b.v) };
      if (a.tur.k === "p" && b.tur.k === "p" && op === "-") return { tur: LONG, v: (a.v - b.v) / goz(a.tur.of) };
      const [q, n, isaret] = a.tur.k === "p" ? [a, b, op === "-" ? -1 : 1] : [b, a, 1];
      if ((op !== "+" && op !== "-") || (op === "-" && a.tur.k !== "p") || q.tur.k !== "p") return hata("İşaretçiyle bu işlem yapılmaz.");
      return { tur: q.tur, v: q.v + isaret * tam(n) * goz(q.tur.of) };
    }
    const t = op === "<<" || op === ">>" ? ortak(a.tur, INT) : ortak(a.tur, b.tur), o = t.k === "s" && t.ondalik;
    const x = cevir(a, t).v, y = op === "<<" || op === ">>" ? b.v : cevir(b, t).v;
    switch (op) {
      case "+": return cevir({ tur: t, v: x + y }, t);
      case "-": return cevir({ tur: t, v: x - y }, t);
      case "*": return cevir({ tur: t, v: !o && boyut(t) === 4 ? Math.imul(x, y) : x * y }, t);
      case "/": if (!o && y === 0) hata("Sıfıra bölme."); return cevir({ tur: t, v: x / y }, t);
      case "%": if (o) hata("% yalnızca tam sayılarla kullanılır."); if (y === 0) hata("Sıfıra bölme."); return { tur: t, v: x % y + 0 };
      case "&": case "|": case "^": case "<<": case ">>": {
        if (o) hata(`${op} yalnızca tam sayılarla kullanılır.`);
        const m = BigInt(x), n = BigInt(y);
        return cevir({ tur: t, v: Number(op === "&" ? m & n : op === "|" ? m | n : op === "^" ? m ^ n : op === "<<" ? BigInt.asIntN(boyut(t) * 8, m << n) : m >> n) }, t);
      }
    }
    return { tur: INT, v: +karsilastir(op, x, y) };
  }
  const karsilastir = (op: string, x: number, y: number) => (op === "==" ? x === y : op === "!=" ? x !== y : op === "<" ? x < y : op === ">" ? x > y : op === "<=" ? x <= y : x >= y);

  function hesapla(e: Ifade): Deger {
    simdi = e.satir;
    switch (e.t) {
      case "sayi": return { tur: e.tur!, v: e.v! };
      case "dize": {
        if (e.adr === undefined || !bloklar.some((b) => b.bas === e.adr)) { const b = bayt(e.y!); e.adr = ayir({ k: "d", of: CHAR, n: b.length + 1 }, `"${e.y}"`); [...b, 0].forEach((c, k) => { bellek[e.adr! + k] = (c << 24) >> 24; }); }
        return { tur: isaretci(CHAR), v: e.adr! };
      }
      case "ad": case "ind": case "alan": { if (e.ad === "stdin" && e.t === "ad") return { tur: INT, v: 0 }; const k = adresi(e); return oku(k.tur, k.adr); }
      case "virgul": hesapla(e.a!); return hesapla(e.b!);
      case "uclu": return hesapla(hesapla(e.a!).v ? e.b! : e.c!);
      case "cevir": return cevir(hesapla(e.a!), e.tur!);
      case "boy": return { tur: ULONG, v: boyut(e.tur ?? turu(e.a!)) };
      case "tek": {
        if (e.op === "&") { const k = adresi(e.a!); return { tur: isaretci(k.tur), v: k.adr }; }
        if (e.op === "*") { const k = adresi(e); return oku(k.tur, k.adr); }
        const d = hesapla(e.a!);
        if (e.op === "!") return { tur: INT, v: +!d.v };
        const t = ortak(d.tur, INT);
        return cevir({ tur: t, v: e.op === "-" ? -d.v : e.op === "~" ? ~d.v : d.v }, t);
      }
      case "on": case "son": { const k = adresi(e.a!), eski = oku(k.tur, k.adr), yeni = yaz(k.tur, k.adr, ikili(e.op![0], eski, { tur: INT, v: 1 })); return e.t === "on" ? yeni : eski; }
      case "iki": {
        if (e.op === "&&") return { tur: INT, v: +!!(hesapla(e.a!).v && hesapla(e.b!).v) };
        if (e.op === "||") return { tur: INT, v: +!!(hesapla(e.a!).v || hesapla(e.b!).v) };
        const a = hesapla(e.a!), b = hesapla(e.b!);
        simdi = e.satir;
        return ikili(e.op!, a, b);
      }
      case "ata": {
        const d = hesapla(e.b!), k = adresi(e.a!);
        if (k.tur.k === "d") return hata("Diziye = ile değer atanmaz; elemanlarına tek tek yazılır.");
        return yaz(k.tur, k.adr, e.op ? ikili(e.op, oku(k.tur, k.adr), d) : d);
      }
      case "cagri": return cagir(e.ad!, e.l!, e.satir);
    }
    return hata("Bu ifade çözülemedi.");
  }
  /** sizeof için: ifadeyi çalıştırmadan türü */
  function turu(e: Ifade): Tur {
    if (e.t === "ad") return bul(e.ad!).tur;
    if (e.t === "dize") return { k: "d", of: CHAR, n: bayt(e.y!).length + 1 };
    if (e.t === "sayi") return e.tur!;
    if (e.t === "ind" || (e.t === "tek" && e.op === "*")) { const t = turu(e.a!); return t.k === "d" || t.k === "p" ? t.of : hata("sizeof çözülemedi."); }
    if (e.t === "alan") { const t = turu(e.a!); return (t.k === "y" && t.alanlar.find((x) => x.ad === e.ad)?.tur) || hata("sizeof çözülemedi."); }
    if (e.t === "iki") return ortak(turu(e.a!), turu(e.b!));
    if (e.t === "cevir") return e.tur!;
    return INT;
  }

  // ---- Fonksiyonlar ----
  function cagir(ad: string, arg: Ifade[], satir: number): Deger {
    const f = p.fonk.get(ad);
    if (!f) return kutuphane(ad, arg.map((a) => hesapla(a)), satir);
    if (arg.length !== f.par.length) hata(`${ad} ${f.par.length} değer bekliyor, ${arg.length} verildi.`);
    const d = arg.map((a, k) => cevir(hesapla(a), f.par[k].tur));
    if (cerceveler.length > 200) hata("Fonksiyon kendini durmadan çağırıyor; temel durumu denetle.");
    const kapsam = new Map<string, Kutu>(), blokNo = bloklar.length;
    const c: Cerceve = { no: ++sayac, ad: `${ad}(${d.map((x, k) => (f.par[k].tur.k === "y" ? "…" : degerYaz(x))).join(", ")})`, kapsam: [kapsam] };
    cerceveler.push(c);
    f.par.forEach((q, k) => { const adr = ayir(q.tur, q.ad); yaz(q.tur, adr, d[k]); kapsam.set(q.ad, { tur: q.tur, adr }); });
    const r = calis(f.govde, true);
    let sonuc: Deger = { tur: VOID, v: 0 };
    if (r && typeof r === "object") {
      sonuc = f.donus.k === "v" ? r.v : cevir(r.v, f.donus);
      if (sonuc.tur.k === "y") { const adr = ayir(sonuc.tur, "dönüş"); yaz(sonuc.tur, adr, sonuc); sonuc = { tur: sonuc.tur, v: adr }; }
      if (ad !== "main" && f.donus.k !== "v") { c.donus = degerYaz(sonuc); adimEkle(simdi); }
    }
    if (ad === "main") adimEkle(0);
    for (const b of bloklar.slice(blokNo)) if (b.no === c.no && !b.ad.startsWith("malloc") && !b.ad.startsWith('"') && b.ad !== "dönüş" && ![...statikler.values()].some((k) => k.adr === b.bas)) { b.canli = false; bellek.fill(null, b.bas, b.son); }
    cerceveler.pop();
    simdi = satir;
    return sonuc;
  }
  const degerYaz = (d: Deger): string => {
    if (d.tur.k === "y") return kisa(d.tur, d.v);
    if (d.tur.k === "p") return d.v ? `→ ${hedefAdi(d.v)}` : "NULL";
    return d.tur.k === "s" && d.tur.ondalik ? ondalikYaz(d.v) : d.tur.k === "s" && d.tur.boy === 1 ? karYaz(d.v) : String(d.v);
  };

  function metin(adr: number): number[] { const b: number[] = []; for (let k = adr; ; k++) { denetle(k); const v = bellek[k]; if (v === undefined) hata("Metnin sonunda '\\0' yok."); if (!v) return b; b.push(v & 255); } }
  const metinYaz = (adr: number, b: number[]) => [...b, 0].forEach((c, k) => { denetle(adr + k); bellek[adr + k] = (c << 24) >> 24; });
  function bicimle(b: string, arg: Deger[]): string {
    let k = 0;
    // %…: bayrak, genişlik, duyarlık, tür
    return b.replace(/%([-+ 0#]*)(\*|\d+)?(?:\.(\*|\d+))?(hh|h|ll|l|z)?([a-zA-Z%])/g, (_, bayrak: string, gen: string, duy: string, _u, t: string) => {
      if (t === "%") return "%";
      const al = () => arg[k++] ?? hata("printf'te % sayısı kadar değer yok.");
      const w = gen === "*" ? al().v : Number(gen ?? 0), d = duy === "*" ? al().v : duy === undefined ? undefined : Number(duy), x = al();
      const ond = x.tur.k === "s" && !!x.tur.ondalik;
      let y: string;
      if (t === "d" || t === "i" || t === "u" || t === "x" || t === "X" || t === "o") {
        if (ond) hata(`%${t} tam sayı bekler, ondalık sayı verildi.`);
        if (x.tur.k === "p") hata(`%${t} sayı bekler, adres verildi.`);
        const v = t === "d" || t === "i" ? x.v : x.v < 0 ? x.v >>> 0 : x.v;
        y = t === "x" ? v.toString(16) : t === "X" ? v.toString(16).toUpperCase() : t === "o" ? v.toString(8) : String(v);
        if (d !== undefined) y = y.replace(/\d+/, (r) => r.padStart(d, "0"));
      } else if (t === "f" || t === "F" || t === "e" || t === "g" || t === "E" || t === "G") {
        if (!ond) hata(`%${t} ondalık sayı bekler, tam sayı verildi.`);
        const us = (m: string) => m.replace(/e([+-])(\d)$/, "e$10$2");
        if (!Number.isFinite(x.v)) y = Number.isNaN(x.v) ? "nan" : x.v < 0 ? "-inf" : "inf";
        else if (t === "f" || t === "F") y = sabitle(x.v, d ?? 6);
        else if (t === "e" || t === "E") y = us(x.v.toExponential(d ?? 6));
        else { const n = d === 0 ? 1 : d ?? 6, u = x.v ? Math.floor(Math.log10(Math.abs(+x.v.toPrecision(n)))) : 0; y = u < -4 || u >= n ? us(x.v.toExponential(n - 1).replace(/\.?0+e/, "e")) : String(+x.v.toPrecision(n)); }
        if (t === "E" || t === "G") y = y.toUpperCase();
      } else if (t === "c") return hizala(String.fromCharCode(x.v & 255), w, bayrak.replace("0", ""));
      else if (t === "s") { if (x.tur.k !== "p") hata("%s metin bekler."); let m = metin(x.v); if (d !== undefined) m = m.slice(0, d); return hizala(String.fromCharCode(...m), w, bayrak.replace("0", "")); }
      else if (t === "p") return hizala(x.v ? `0x${(0x7ffd1000 + x.v * 4).toString(16)}` : "(nil)", w, bayrak);
      else return hata(`%${t} bu araçta yok.`);
      if (bayrak.includes("+") && !y.startsWith("-")) y = `+${y}`; else if (bayrak.includes(" ") && !y.startsWith("-")) y = ` ${y}`;
      return hizala(y, w, bayrak);
    });
  }
  const hizala = (y: string, w: number, bayrak: string) => (w < 0 || bayrak.includes("-") ? y.padEnd(Math.abs(w)) : bayrak.includes("0") ? y.replace(/^([+-]?)(.*)$/, (_, i: string, r: string) => i + r.padStart(w - i.length, "0")) : y.padStart(w));

  function tara(b: string, arg: Deger[]): number {
    let k = 0, n = 0;
    const bosluk = (c: number) => c === 32 || (c >= 9 && c <= 13);
    for (let i = 0; i < b.length; i++) {
      if (/\s/.test(b[i])) { while (gi < g.length && bosluk(g[gi])) gi++; continue; }
      if (b[i] !== "%") { if (g[gi] === b.charCodeAt(i)) { gi++; continue; } return n; }
      const m = b.slice(i).match(/^%(\d*)(ll|l|h)?([a-z])/);
      if (!m) return hata("scanf biçimi okunamadı.");
      i += m[0].length - 1;
      const h = arg[k++] ?? hata("scanf'te % sayısı kadar adres yok.");
      if (h.tur.k !== "p") return hata("scanf değişkenin adresini ister: & eksik.");
      if (m[3] !== "c") while (gi < g.length && bosluk(g[gi])) gi++;
      if (gi >= g.length) return n || -1;
      if (m[3] === "c") { yaz(CHAR, h.v, { tur: INT, v: g[gi++] }); n++; continue; }
      let y = "";
      const uygun = m[3] === "s" ? /^\S+$/ : m[3] === "d" || m[3] === "u" || m[3] === "i" ? /^[+-]?\d*$/ : /^[+-]?\d*\.?\d*(e[+-]?\d*)?$/i;
      while (gi < g.length && !bosluk(g[gi]) && uygun.test(y + String.fromCharCode(g[gi])) && y.length < Number(m[1] || 1e9)) y += String.fromCharCode(g[gi++]);
      if (m[3] === "s") { metinYaz(h.v, [...y].map((c) => c.charCodeAt(0))); n++; continue; }
      if (!/\d/.test(y)) return n;
      const beklenen = m[3] === "d" || m[3] === "i" || m[3] === "u" ? (m[2] ? LONG : INT) : m[2] ? DOUBLE : FLOAT;
      if (h.tur.of.k === "s" && (!!h.tur.of.ondalik !== !!(beklenen.k === "s" && beklenen.ondalik) || boyut(h.tur.of) !== boyut(beklenen))) hata(`${m[0]} ile ${h.tur.of.ad} okunmaz.`);
      yaz(h.tur.of, h.v, { tur: DOUBLE, v: Number(y) }); n++;
    }
    return n;
  }
  const ham = (y: string) => [...y].map((c) => c.charCodeAt(0) & 255);
  const yaziOku = (d: Deger) => String.fromCharCode(...metin(d.v));

  function kutuphane(ad: string, a: Deger[], satir: number): Deger {
    simdi = satir;
    const t = (v: number): Deger => ({ tur: INT, v }), o = (v: number): Deger => ({ tur: DOUBLE, v }), c = a[0]?.v;
    const harf = (x: number) => (x >= 65 && x <= 90) || (x >= 97 && x <= 122);
    switch (ad) {
      case "printf": { if (a[0]?.tur.k !== "p") hata("printf'in ilk değeri tırnak içinde metin olmalı."); const b = ham(bicimle(yaziOku(a[0]), a.slice(1))); bas(b); return t(b.length); }
      case "sprintf": { const b = ham(bicimle(yaziOku(a[1]), a.slice(2))); metinYaz(c, b); return t(b.length); }
      case "puts": bas([...metin(c), 10]); return t(1);
      case "putchar": bas([c & 255]); return t(c);
      case "getchar": return t(gi < g.length ? g[gi++] : -1);
      case "scanf": return t(tara(yaziOku(a[0]), a.slice(1)));
      case "fgets": { const b: number[] = []; while (gi < g.length && b.length < a[1].v - 1) { b.push(g[gi]); if (g[gi++] === 10) break; } if (!b.length) return { tur: isaretci(CHAR), v: 0 }; metinYaz(c, b); return a[0]; }
      case "strlen": return { tur: ULONG, v: metin(c).length };
      case "strcspn": { const kume = metin(a[1].v), m = metin(c), k = m.findIndex((x) => kume.includes(x)); return { tur: ULONG, v: k < 0 ? m.length : k }; }
      case "strcpy": metinYaz(c, metin(a[1].v)); return a[0];
      case "strncpy": { const m = metin(a[1].v); for (let k = 0; k < a[2].v; k++) { denetle(c + k); bellek[c + k] = m[k] ?? 0; } return a[0]; }
      case "strcat": metinYaz(c + metin(c).length, metin(a[1].v)); return a[0];
      case "strcmp": case "strncmp": { const n = a[2]?.v ?? Infinity, x = [...metin(c), 0], y = [...metin(a[1].v), 0]; for (let k = 0; k < Math.min(n, x.length); k++) if (x[k] !== (y[k] ?? 0)) return t(x[k] < (y[k] ?? 0) ? -1 : 1); return t(0); }
      case "strchr": { const k = [...metin(c), 0].indexOf(a[1].v & 255); return { tur: isaretci(CHAR), v: k < 0 ? 0 : c + k }; }
      case "strstr": { const k = yaziOku(a[0]).indexOf(yaziOku(a[1])); return { tur: isaretci(CHAR), v: k < 0 ? 0 : c + k }; }
      case "toupper": return t(c >= 97 && c <= 122 ? c - 32 : c);
      case "tolower": return t(c >= 65 && c <= 90 ? c + 32 : c);
      case "isupper": return t(+(c >= 65 && c <= 90));
      case "islower": return t(+(c >= 97 && c <= 122));
      case "isalpha": return t(+harf(c));
      case "isdigit": return t(+(c >= 48 && c <= 57));
      case "isalnum": return t(+(harf(c) || (c >= 48 && c <= 57)));
      case "isspace": return t(+(c === 32 || (c >= 9 && c <= 13)));
      case "ispunct": return t(+(c > 32 && c < 127 && !harf(c) && !(c >= 48 && c <= 57)));
      case "abs": case "labs": return { tur: a[0].tur, v: Math.abs(c) };
      case "atoi": return t(parseInt(yaziOku(a[0]), 10) || 0);
      case "atof": return o(parseFloat(yaziOku(a[0])) || 0);
      case "sqrt": return o(Math.sqrt(c));
      case "fabs": return o(Math.abs(c));
      case "pow": return o(c ** a[1].v);
      case "ceil": return o(Math.ceil(c));
      case "floor": return o(Math.floor(c));
      case "round": return o(Math.sign(c) * Math.round(Math.abs(c)));
      case "fmod": return o(c % a[1].v);
      case "sin": return o(Math.sin(c));
      case "cos": return o(Math.cos(c));
      case "tan": return o(Math.tan(c));
      case "exp": return o(Math.exp(c));
      case "log": return o(Math.log(c));
      case "log10": return o(Math.log10(c));
      case "malloc": return { tur: isaretci(VOID), v: 0, ayir: c };
      case "calloc": return { tur: isaretci(VOID), v: 0, ayir: c * a[1].v, sifir: true };
      case "realloc": { const b = bloklar.find((x) => x.bas === c && x.canli); if (!b || b.tur.k !== "d") return hata("realloc yalnızca malloc ile alınan bellekle çalışır."); const { of } = b.tur, n = Math.floor(a[1].v / boyut(of)), yeni = ayir({ k: "d", of, n }, b.ad, n * goz(of)); for (let k = 0; k < Math.min(b.son - b.bas, n * goz(of)); k++) bellek[yeni + k] = bellek[b.bas + k]; b.canli = false; bellek.fill(null, b.bas, b.son); return { tur: isaretci(of), v: yeni }; }
      case "free": { if (!c) return { tur: VOID, v: 0 }; const b = bloklar.find((x) => x.bas === c && x.ad.startsWith("malloc")); if (!b) hata("free yalnızca malloc ile alınan belleği geri verir."); if (!b!.canli) hata("Bu bellek zaten geri verilmiş."); b!.canli = false; bellek.fill(null, b!.bas, b!.son); return { tur: VOID, v: 0 }; }
      case "exit": throw new Bitti();
    }
    return hata(`${ad} fonksiyonu tanımlı değil.`);
  }

  // ---- Komutlar ----
  function ilkYaz(tur: Tur, adr: number, e: Ifade) {
    if (tur.k === "d" && e.t === "dize") { const b = [...bayt(e.y!), 0]; if (b.length - 1 > tur.n) hata("Metin diziye sığmıyor."); for (let k = 0; k < tur.n; k++) bellek[adr + k] = ((b[k] ?? 0) << 24) >> 24; return; }
    if (e.t !== "kume") { if (tur.k === "d") hata("Dizinin ilk değerleri { } içinde yazılır."); yaz(tur, adr, hesapla(e)); return; }
    for (let k = 0; k < goz(tur); k++) bellek[adr + k] = 0; // eksik kalanlar sıfırlanır
    if (tur.k === "d" && tur.of.k === "d" && e.l![0] && e.l![0].t !== "kume" && e.l![0].t !== "dize") { // iç parantezsiz tablo: {1, 2, 3, 4}
      let ic: Tur = tur; while (ic.k === "d") ic = ic.of;
      e.l!.forEach((x, k) => { if (k >= goz(tur)) hata("Dizinin boyutundan fazla ilk değer var."); ilkYaz(ic, adr + k, x); });
    } else if (tur.k === "d") { if (e.l!.length > tur.n) hata("Dizinin boyutundan fazla ilk değer var."); e.l!.forEach((x, k) => ilkYaz(tur.of, adr + k * goz(tur.of), x)); }
    else if (tur.k === "y") e.l!.forEach((x, k) => { const a = tur.alanlar[k] ?? hata("Yapıda bu kadar alan yok."); ilkYaz(a.tur, adr + a.yer, x); });
    else if (e.l!.length) yaz(tur, adr, hesapla(e.l![0]));
  }
  function bildir(k: Komut, hedef: Map<string, Kutu>, genelMi: boolean) {
    for (const b of k.b!) {
      if (b.tur.k === "v") hata("void türünde değişken olmaz.");
      if (hedef.has(b.ad)) hata(`${b.ad} bu blokta zaten tanımlı.`);
      const eski = k.statik ? statikler.get(b) : undefined;
      if (eski) { hedef.set(b.ad, eski); continue; }
      const kutu = { tur: b.tur, adr: ayir(b.tur, b.ad, goz(b.tur), genelMi || k.statik) };
      if (k.statik) statikler.set(b, kutu);
      hedef.set(b.ad, kutu);
      if (b.ilk) ilkYaz(b.tur, kutu.adr, b.ilk);
    }
  }
  function calis(k: Komut, govde = false): Sonuc {
    const f = cerceveler.at(-1)!;
    const kapsamda = (is: () => Sonuc): Sonuc => { f.kapsam.push(new Map()); try { return is(); } finally { f.kapsam.pop(); } };
    switch (k.t) {
      case "blok": { const is = () => { for (const x of k.l!) { const r = calis(x); if (r) return r; } }; return govde ? is() : kapsamda(is); }
      case "bildirim": if (k.b!.some((b) => b.ilk)) adimEkle(k.satir); else simdi = k.satir; bildir(k, f.kapsam.at(-1)!, false); return;
      case "ifade": adimEkle(k.satir); hesapla(k.e!); return;
      case "if": adimEkle(k.satir, true); return hesapla(k.e!).v ? calis(k.g!) : k.d && calis(k.d);
      case "while": for (;;) { adimEkle(k.satir, true); if (!hesapla(k.e!).v) return; const r = calis(k.g!); if (r === "break") return; if (r && r !== "continue") return r; }
      case "do": for (;;) { const r = calis(k.g!); if (r === "break") return; if (r && r !== "continue") return r; adimEkle(k.satir, true); if (!hesapla(k.e!).v) return; }
      case "for": return kapsamda(() => {
        adimEkle(k.satir, true);
        if (k.bas) { if (k.bas.t === "bildirim") bildir(k.bas, f.kapsam.at(-1)!, false); else hesapla(k.bas.e!); }
        for (;;) {
          if (k.e && !hesapla(k.e).v) return;
          const r = calis(k.g!);
          if (r === "break") return;
          if (r && r !== "continue") return r;
          adimEkle(k.satir, true);
          if (k.adim) hesapla(k.adim);
        }
      });
      case "switch": return kapsamda(() => {
        adimEkle(k.satir, true);
        const v = tam(hesapla(k.e!)), l = k.g!.l ?? [k.g!];
        let i = l.findIndex((x) => x.t === "case" && x.v && hesapla(x.v).v === v);
        if (i < 0) i = l.findIndex((x) => x.t === "case" && !x.v);
        if (i >= 0) for (; i < l.length; i++) { const r = calis(l[i]); if (r === "break") return; if (r) return r; }
      });
      case "case": return;
      case "break": case "continue": adimEkle(k.satir); return k.t;
      case "return": adimEkle(k.satir); return { v: k.e ? hesapla(k.e) : { tur: VOID, v: 0 } };
    }
  }

  for (const k of p.genel) { simdi = k.satir; satirda(simdi); bildir(k, genel, true); }
  try { cagir("main", [], p.fonk.get("main")!.satir); } catch (h) { if (!(h instanceof Bitti)) throw h; adimEkle(0); }
  cerceveler.length = 0;
}
class Bitti extends Error {}
