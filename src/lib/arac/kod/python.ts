import type { Adim, Goster, Iz } from "./iz";
import { EN_COK_ADIM, KodHatasi, sabitle } from "./iz.ts";

/** Derse yetecek kadar Python: temel türler, liste/demet/sözlük/küme, fonksiyon, özyineleme, üreteçler, f-string ve hata yakalama. */

// ================= Sözcükler =================
type Sozcuk = { t: "ad" | "tam" | "ond" | "dize" | "f" | "im" | "satir" | "gir" | "cik" | "son"; y: string; satir: number };
const IM = ["**=", "//=", ">>=", "<<=", "...", "**", "//", "==", "!=", "<=", ">=", "->", ":=", "+=", "-=", "*=", "/=", "%=", "&=", "|=", "^=", "<<", ">>", ..."+-*/%<>=()[]{}:,.;|&^~@"];
const KACIS: Record<string, string> = { n: "\n", t: "\t", r: "\r", "\\": "\\", "'": "'", '"': '"', a: "\x07", b: "\b", "0": "\0" };
function sozcukler(kod: string, ilkSatir = 1, tekIfade = false): Sozcuk[] {
  const l: Sozcuk[] = [], girinti = [0], k = kod.replace(/\r/g, "");
  let i = 0, satir = ilkSatir, derin = 0, basta = !tekIfade;
  const hata = (m: string): never => { throw new KodHatasi(m, satir); };
  while (i < k.length) {
    if (basta) {
      const m = k.slice(i).match(/^[ \t]*/)![0], son = k[i + m.length];
      if (son === "\n") { i += m.length + 1; satir++; continue; }
      if (son === "#") { while (i < k.length && k[i] !== "\n") i++; continue; }
      if (son === undefined) break;
      const n = m.replace(/\t/g, "        ").length;
      if (n > girinti.at(-1)!) { girinti.push(n); l.push({ t: "gir", y: "", satir }); }
      while (n < girinti.at(-1)!) { girinti.pop(); l.push({ t: "cik", y: "", satir }); }
      if (n !== girinti.at(-1)!) hata("Girinti hiçbir üst satırla aynı hizada değil.");
      i += m.length; basta = false;
    }
    const c = k[i], r = k.slice(i, i + 400);
    if (c === "\n") { i++; if (!derin && !tekIfade) { if (l.length && l.at(-1)!.t !== "satir") l.push({ t: "satir", y: "satır sonu", satir }); basta = true; } satir++; continue; }
    if (c === " " || c === "\t") { i++; continue; }
    if (c === "#") { while (i < k.length && k[i] !== "\n") i++; continue; }
    if (c === "\\" && k[i + 1] === "\n") { i += 2; satir++; continue; }
    let m = r.match(/^([fFrRbB]{0,2})("""|'''|"|')/);
    if (m) {
      const tirnak = m[2], f = /f/i.test(m[1]), ham = /r/i.test(m[1]), bas = satir;
      let j = i + m[0].length, y = "";
      while (k.slice(j, j + tirnak.length) !== tirnak) {
        if (j >= k.length || (tirnak.length === 1 && k[j] === "\n")) hata("Metnin kapanış tırnağı eksik.");
        if (k[j] === "\n") satir++;
        if (k[j] === "\\" && !ham) { if (k[j + 1] === "\n") { j += 2; satir++; continue; } const e = KACIS[k[j + 1]]; y += e === undefined ? k.slice(j, j + 2) : f && e === "\\" ? "\\" : e; j += 2; }
        else y += k[j++];
      }
      i = j + tirnak.length;
      l.push({ t: f ? "f" : "dize", y, satir: bas });
      continue;
    }
    if ((m = r.match(/^(0[xX][\da-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+)/))) { l.push({ t: "tam", y: m[0].replace(/_/g, ""), satir }); i += m[0].length; continue; }
    if ((m = r.match(/^(\d[\d_]*\.?[\d_]*|\.\d[\d_]*)([eE][+-]?\d+)?/))) { l.push({ t: /[.eE]/.test(m[0]) ? "ond" : "tam", y: m[0].replace(/_/g, ""), satir }); i += m[0].length; continue; }
    if ((m = r.match(/^[\p{L}_][\p{L}\p{N}_]*/u))) { l.push({ t: "ad", y: m[0], satir }); i += m[0].length; continue; }
    const im = IM.find((x) => r.startsWith(x)) ?? hata(c === "!" ? "Değil demek için not yazılır." : `“${c}” burada kullanılamaz.`);
    if ("([{".includes(im)) derin++; else if (")]}".includes(im)) derin--;
    l.push({ t: "im", y: im, satir }); i += im.length;
  }
  if (!tekIfade) { if (l.length && l.at(-1)!.t !== "satir") l.push({ t: "satir", y: "satır sonu", satir }); while (girinti.pop()! > 0) l.push({ t: "cik", y: "", satir }); }
  l.push({ t: "son", y: "dosya sonu", satir });
  return l;
}

// ================= Ayrıştırma =================
type Ifade = { t: string; satir: number; ad?: string; v?: V; op?: string; a?: Ifade; b?: Ifade; c?: Ifade; l?: Ifade[]; l2?: Ifade[]; adlar?: (string | undefined)[]; dongu?: Dongu[]; par?: Par[]; parca?: FParca[]; ops?: string[] };
type Dongu = { hedef: Ifade; kaynak: Ifade; sart: Ifade[] };
type Par = { ad: string; ilk?: Ifade; yildiz?: string };
type FParca = string | { e: Ifade; r?: boolean; bicim?: FParca[] };
type Komut = { t: string; satir: number; e?: Ifade; hedef?: Ifade[]; op?: string; g?: Komut[]; d?: Komut[]; son?: Komut[]; ad?: string; par?: Par[]; adlar?: string[]; yerel?: Set<string>; yakala?: { satir: number; tur?: Ifade; ad?: string; g: Komut[] }[]; moduller?: [string, string][]; modul?: string };

const ANAHTAR = new Set("False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield".split(" "));
const YOK = { class: "class", with: "with", yield: "yield", async: "async", await: "await" } as Record<string, string>;

function ayristir(l: Sozcuk[]) {
  let i = 0;
  const bak = (y: string, n = 0) => (l[i + n]?.t === "im" || l[i + n]?.t === "ad") && l[i + n].y === y;
  const ye = (y: string) => bak(y) && !!++i;
  const hata = (m: string, satir = l[i].satir): never => { throw new KodHatasi(m, satir); };
  const geldi = () => (l[i].t === "satir" || l[i].t === "son" ? "satır bitti" : l[i].t === "gir" ? "fazladan girinti var" : `“${l[i].y}” geldi`);
  const iste = (y: string) => { if (!ye(y)) hata(y === ":" ? "Satırın sonunda “:” eksik." : `“${y}” bekleniyordu, ${geldi()}.`); };
  const ad = () => (l[i].t === "ad" && !ANAHTAR.has(l[i].y) ? l[i++].y : hata(`Burada bir ad bekleniyordu, ${geldi()}.`));

  // ---- İfadeler ----
  function ifade(): Ifade {
    if (bak("lambda")) { const satir = l[i++].satir, par: Par[] = []; if (!bak(":")) do par.push(parametre(false)); while (ye(",")); iste(":"); return { t: "lambda", satir, par, a: ifade() }; }
    const a = veya();
    if (!bak("if")) return a;
    const satir = l[i++].satir, b = veya(); iste("else");
    return { t: "uclu", satir, a: b, b: a, c: ifade() };
  }
  function parametre(turlu: boolean): Par { const yildiz = ye("**") ? "**" : ye("*") ? "*" : undefined, p: Par = { ad: ad(), yildiz }; if (turlu && ye(":")) ifade(); if (ye("=")) p.ilk = ifade(); return p; }
  const veya = (): Ifade => { let e = ve(); while (bak("or")) { const satir = l[i++].satir; e = { t: "veya", satir, a: e, b: ve() }; } return e; };
  const ve = (): Ifade => { let e = degil(); while (bak("and")) { const satir = l[i++].satir; e = { t: "ve", satir, a: e, b: degil() }; } return e; };
  const degil = (): Ifade => (bak("not") ? { t: "degil", satir: l[i++].satir, a: degil() } : karsi());
  function karsi(): Ifade {
    const e = ikili(0), ops: string[] = [], terim = [e];
    for (;;) {
      let op = l[i].y;
      if (l[i].t === "im" && ["<", ">", "<=", ">=", "==", "!="].includes(op)) i++;
      else if (bak("in")) i++;
      else if (bak("not") && bak("in", 1)) { op = "not in"; i += 2; }
      else if (bak("is")) { i++; op = ye("not") ? "is not" : "is"; }
      else break;
      ops.push(op); terim.push(ikili(0));
    }
    return ops.length ? { t: "karsi", satir: e.satir, l: terim, ops } : e;
  }
  const SEVIYE = [["|"], ["^"], ["&"], ["<<", ">>"], ["+", "-"], ["*", "/", "//", "%"]];
  function ikili(n: number): Ifade {
    if (n === SEVIYE.length) return tekli();
    let e = ikili(n + 1);
    while (l[i].t === "im" && SEVIYE[n].includes(l[i].y)) { const { y, satir } = l[i++]; e = { t: "iki", satir, op: y, a: e, b: ikili(n + 1) }; }
    return e;
  }
  function tekli(): Ifade {
    if (l[i].t === "im" && "+-~".includes(l[i].y)) { const { y, satir } = l[i++]; return { t: "tek", satir, op: y, a: tekli() }; }
    const e = sonek();
    if (!bak("**")) return e;
    const satir = l[i++].satir;
    return { t: "iki", satir, op: "**", a: e, b: tekli() };
  }
  function sonek(): Ifade {
    let e = atom();
    for (;;) {
      const satir = l[i].satir;
      if (ye(".")) e = { t: "uye", satir, a: e, ad: l[i].t === "ad" ? l[i++].y : hata("Noktadan sonra ad gelmeli.") };
      else if (ye("(")) {
        const a: Ifade[] = [], adlar: (string | undefined)[] = [];
        while (!ye(")")) {
          if (bak("*") || bak("**")) { const y = l[i++].y; a.push(ifade()); adlar.push(y); }
          else if (l[i].t === "ad" && bak("=", 1)) { adlar.push(ad()); i++; a.push(ifade()); }
          else { const x = ifade(); adlar.push(undefined); a.push(bak("for") ? { t: "uretec", satir, a: x, dongu: donguler(), op: "g" } : x); }
          if (!bak(")")) iste(",");
        }
        e = { t: "cagri", satir, a: e, l: a, adlar };
      } else if (ye("[")) {
        const p: (Ifade | undefined)[] = [undefined, undefined, undefined];
        let n = 0;
        while (!bak("]")) { if (ye(":")) { n++; if (n > 2) hata("Dilimde en çok iki “:” olur."); } else if (bak(",")) { const d = [p[0]!]; while (ye(",")) if (!bak("]")) d.push(ifade()); p[0] = { t: "demet", satir, l: d }; } else p[n] = ifade(); }
        i++;
        e = n ? { t: "dilim", satir, a: e, l: p as Ifade[] } : { t: "ind", satir, a: e, b: p[0] ?? hata("Köşeli parantezin içi boş.", satir) };
      } else return e;
    }
  }
  function donguler(): Dongu[] {
    const d: Dongu[] = [];
    while (ye("for")) { const hedef = hedefler(); iste("in"); const kaynak = veya(), sart: Ifade[] = []; while (ye("if")) sart.push(veya()); d.push({ hedef, kaynak, sart }); }
    return d;
  }
  /** for ve üreteç hedefi: a, (b, c) */
  function hedefler(): Ifade {
    const satir = l[i].satir, h: Ifade[] = [];
    do { if (bak("in")) break; h.push(ye("(") ? ((x) => (iste(")"), x))(hedefler()) : sonek()); } while (ye(","));
    return h.length > 1 ? { t: "demet", satir, l: h } : h[0];
  }
  function atom(): Ifade {
    const x = l[i], { satir } = x;
    if (x.t === "tam") { i++; return { t: "deger", satir, v: BigInt(x.y) }; }
    if (x.t === "ond") { i++; return { t: "deger", satir, v: Number(x.y) }; }
    if (x.t === "dize" || x.t === "f") {
      const parca: FParca[] = [];
      while (l[i].t === "dize" || l[i].t === "f") { const y = l[i++]; if (y.t === "dize") parca.push(y.y); else parca.push(...fParcala(y.y, y.satir)); }
      return parca.every((p) => typeof p === "string") ? { t: "deger", satir, v: parca.join("") } : { t: "fdize", satir, parca };
    }
    if (x.t === "ad") {
      if (x.y === "True" || x.y === "False") { i++; return { t: "deger", satir, v: x.y === "True" }; }
      if (x.y === "None") { i++; return { t: "deger", satir, v: null }; }
      if (YOK[x.y]) hata(`${x.y} bu araçta yok.`);
      if (ANAHTAR.has(x.y)) hata(`“${x.y}” burada beklenmiyordu.`);
      i++;
      return { t: "ad", satir, ad: x.y };
    }
    if (ye("...")) return { t: "deger", satir, v: null };
    if (ye("(")) {
      if (ye(")")) return { t: "demet", satir, l: [] };
      const e = yildizli();
      if (bak("for")) { const d = donguler(); iste(")"); return { t: "uretec", satir, a: e, dongu: d, op: "g" }; }
      if (!bak(",")) { iste(")"); return e; }
      const d = [e];
      while (ye(",")) if (!bak(")")) d.push(yildizli());
      iste(")");
      return { t: "demet", satir, l: d };
    }
    if (ye("[")) {
      if (ye("]")) return { t: "liste", satir, l: [] };
      const e = yildizli();
      if (bak("for")) { const d = donguler(); iste("]"); return { t: "uretec", satir, a: e, dongu: d, op: "l" }; }
      const d = [e];
      while (ye(",")) if (!bak("]")) d.push(yildizli());
      iste("]");
      return { t: "liste", satir, l: d };
    }
    if (ye("{")) {
      if (ye("}")) return { t: "sozluk", satir, l: [], l2: [] };
      const e = ifade();
      if (ye(":")) {
        const d = ifade();
        if (bak("for")) { const q = donguler(); iste("}"); return { t: "uretec", satir, a: e, b: d, dongu: q, op: "d" }; }
        const a = [e], b = [d];
        while (ye(",")) if (!bak("}")) { a.push(ifade()); iste(":"); b.push(ifade()); }
        iste("}");
        return { t: "sozluk", satir, l: a, l2: b };
      }
      if (bak("for")) { const q = donguler(); iste("}"); return { t: "uretec", satir, a: e, dongu: q, op: "s" }; }
      const a = [e];
      while (ye(",")) if (!bak("}")) a.push(ifade());
      iste("}");
      return { t: "kume", satir, l: a };
    }
    return hata(x.t === "gir" ? "Beklenmeyen girinti." : x.t === "satir" || x.t === "son" ? "İfade yarım kalmış." : `“${x.y}” burada beklenmiyordu.`);
  }
  const yildizli = (): Ifade => (bak("*") ? { t: "yildiz", satir: l[i++].satir, a: ikili(0) } : ifade());
  function fParcala(y: string, satir: number): FParca[] {
    const cik: FParca[] = [];
    let j = 0, d = "";
    while (j < y.length) {
      if (y[j] === "{" && y[j + 1] === "{") { d += "{"; j += 2; continue; }
      if (y[j] === "}") { if (y[j + 1] !== "}") hata("f-string içinde fazladan “}” var.", satir); d += "}"; j += 2; continue; }
      if (y[j] !== "{") { d += y[j++]; continue; }
      let k = j + 1, n = 0, tirnak = "";
      while (k < y.length) {
        const c = y[k];
        if (tirnak) { if (c === tirnak) tirnak = ""; }
        else if (c === "'" || c === '"') tirnak = c;
        else if ("([{".includes(c)) n++;
        else if (n === 0 && (c === "}" || (c === ":" ) || (c === "!" && y[k + 1] !== "=") || (c === "=" && !/[=!<>]/.test(y[k - 1]) && /^=\s*[}:!]/.test(y.slice(k))))) break;
        else if (")]}".includes(c)) n--;
        k++;
      }
      if (k >= y.length) hata("f-string içinde “}” eksik.", satir);
      const metin = y.slice(j + 1, k), q = ayristir(sozcukler(metin, satir, true)), e = q.tekIfade();
      const p: FParca = { e };
      if (y[k] === "=") { d += `${metin}=`; k++; p.r = y[k] !== ":"; while (y[k] === " ") k++; }
      if (y[k] === "!") { p.r = y[k + 1] === "r"; k += 2; }
      if (y[k] === ":") { let s = k + 1, m = 0; while (s < y.length && (y[s] !== "}" || m)) { if (y[s] === "{") m++; if (y[s] === "}") m--; s++; } p.bicim = fParcala(y.slice(k + 1, s), satir); k = s; }
      if (d) { cik.push(d); d = ""; }
      cik.push(p); j = k + 1;
    }
    if (d) cik.push(d);
    return cik;
  }

  // ---- Komutlar ----
  function govde(): Komut[] {
    iste(":");
    if (l[i].t !== "satir") return basitler();
    i++;
    if (l[i].t !== "gir") hata("Burada girintili bir satır bekleniyordu.");
    i++;
    const k: Komut[] = [];
    while (l[i].t !== "cik") k.push(...komut());
    i++;
    return k;
  }
  function basitler(): Komut[] { const k = [basit()]; while (ye(";")) if (l[i].t !== "satir") k.push(basit()); if (l[i].t !== "satir") hata(l[i].t === "im" && l[i].y === "=" ? "Karşılaştırma için == yazılır." : `Satır burada bitmeliydi, ${geldi()}.`); i++; return k; }
  /** Virgüllü ifade: a, b = b, a */
  function demetli(): Ifade { const satir = l[i].satir, e = yildizli(); if (!bak(",")) return e; const d = [e]; while (ye(",")) if (l[i].t !== "satir" && !bak("=") && !bak(";")) d.push(yildizli()); return { t: "demet", satir, l: d }; }
  function basit(): Komut {
    const { satir, y, t } = l[i];
    if (t === "ad") switch (y) {
      case "pass": case "break": case "continue": i++; return { t: y, satir };
      case "return": i++; return { t: "return", satir, e: l[i].t === "satir" || bak(";") ? undefined : demetli() };
      case "global": case "nonlocal": { i++; const adlar = [ad()]; while (ye(",")) adlar.push(ad()); return { t: y, satir, adlar }; }
      case "del": { i++; const hedef = [sonek()]; while (ye(",")) hedef.push(sonek()); return { t: "del", satir, hedef }; }
      case "raise": i++; return { t: "raise", satir, e: l[i].t === "satir" ? undefined : ifade() };
      case "assert": { i++; const e = ifade(); return { t: "assert", satir, e, hedef: ye(",") ? [ifade()] : undefined }; }
      case "import": { i++; const m: [string, string][] = []; do { const a = ad(); m.push([a, ye("as") ? ad() : a]); } while (ye(",")); return { t: "import", satir, moduller: m }; }
      case "from": { i++; const modul = ad(); iste("import"); const m: [string, string][] = []; do { const a = ad(); m.push([a, ye("as") ? ad() : a]); } while (ye(",")); return { t: "import", satir, modul, moduller: m }; }
    }
    if (YOK[y] && t === "ad") hata(`${y} bu araçta yok.`);
    const e = demetli();
    if (ye(":")) { ifade(); if (!bak("=")) return { t: "pass", satir }; }
    if (l[i].t === "im" && /^(\*\*|\/\/|<<|>>|[-+*/%&|^])=$/.test(l[i].y)) { const op = l[i++].y.slice(0, -1); return { t: "artir", satir, op, hedef: [e], e: demetli() }; }
    if (!bak("=")) return { t: "ifade", satir, e };
    const hedef = [e];
    let son = e;
    while (ye("=")) { son = demetli(); hedef.push(son); }
    hedef.pop();
    for (const h of hedef) if (!["ad", "ind", "uye", "demet", "liste", "dilim"].includes(h.t)) hata(h.t === "karsi" || h.t === "deger" ? "Eşittirin solunda değişken adı olmalı." : "Buraya değer yazılamaz.", satir);
    return { t: "ata", satir, hedef, e: son };
  }
  function komut(): Komut[] {
    const { satir, y, t } = l[i];
    if (t === "gir") hata("Bu satır gereğinden içeride.");
    if (t === "im" && y === "@") hata("Süsleyiciler (@) bu araçta yok.");
    if (t !== "ad") return basitler();
    switch (y) {
      case "if": case "elif": {
        i++;
        const e = ifade();
        if (bak("=")) hata("Karşılaştırma için == yazılır.");
        const g = govde();
        return [{ t: "if", satir, e, g, d: bak("elif") ? komut() : ye("else") ? govde() : undefined }];
      }
      case "while": { i++; const e = ifade(), g = govde(); return [{ t: "while", satir, e, g, d: ye("else") ? govde() : undefined }]; }
      case "for": { i++; const h = hedefler(); iste("in"); const e = demetli(), g = govde(); return [{ t: "for", satir, hedef: [h], e, g, d: ye("else") ? govde() : undefined }]; }
      case "def": {
        i++;
        const isim = ad(), par: Par[] = [];
        iste("(");
        while (!ye(")")) { par.push(parametre(true)); if (!bak(")")) iste(","); }
        if (ye("->")) ifade();
        const g = govde();
        return [{ t: "def", satir, ad: isim, par, g, yerel: yereller(g, par) }];
      }
      case "try": {
        i++;
        const g = govde(), yakala: NonNullable<Komut["yakala"]> = [];
        while (bak("except")) { const s2 = l[i++].satir, tur = bak(":") ? undefined : ifade(), a = ye("as") ? ad() : undefined; yakala.push({ satir: s2, tur, ad: a, g: govde() }); }
        const d = ye("else") ? govde() : undefined, son = ye("finally") ? govde() : undefined;
        if (!yakala.length && !son) hata("try'dan sonra except ya da finally gelmeli.");
        return [{ t: "try", satir, g, yakala, d, son }];
      }
      case "else": case "except": case "finally": hata(`Bu ${y} hiçbir bloğa bağlı değil; girintisini denetle.`);
    }
    return basitler();
  }
  return {
    program: () => { const k: Komut[] = []; while (l[i].t !== "son") k.push(...komut()); return k; },
    tekIfade: () => { const e = demetliTek(); if (l[i].t !== "son") hata(`“${l[i].y}” burada beklenmiyordu.`); return e; },
  };
  function demetliTek(): Ifade { const e = ifade(); if (!bak(",")) return e; const d = [e]; while (ye(",")) d.push(ifade()); return { t: "demet", satir: e.satir, l: d }; }
}

/** Fonksiyon içinde değer verilen adlar yereldir */
function yereller(g: Komut[], par: Par[]): Set<string> {
  const s = new Set(par.map((p) => p.ad)), dis = new Set<string>();
  const hedef = (e: Ifade) => { if (e.t === "ad") s.add(e.ad!); else if (e.t === "demet" || e.t === "liste") e.l!.forEach(hedef); else if (e.t === "yildiz") hedef(e.a!); };
  const gez = (l?: Komut[]) => l?.forEach((k) => {
    if (k.t === "global" || k.t === "nonlocal") k.adlar!.forEach((a) => dis.add(a));
    if (k.t === "ata" || k.t === "artir" || k.t === "for") k.hedef!.forEach(hedef);
    if (k.t === "def") { s.add(k.ad!); return; }
    if (k.t === "import") k.moduller!.forEach(([, a]) => s.add(a));
    k.yakala?.forEach((y) => { if (y.ad) s.add(y.ad); gez(y.g); });
    gez(k.g); gez(k.d); gez(k.son);
  });
  gez(g);
  dis.forEach((a) => s.delete(a));
  return s;
}

// ================= Değerler =================
let nesneNo = 0;
class Liste { no = ++nesneNo; o: V[]; constructor(o: V[]) { this.o = o; } }
class Demet { o: V[]; constructor(o: V[]) { this.o = o; } }
class Sozluk { no = ++nesneNo; m = new Map<string, [V, V]>(); }
class Kume { no = ++nesneNo; m = new Map<string, V>(); }
class Aralik { a: number; b: number; s: number; constructor(a: number, b: number, s: number) { this.a = a; this.b = b; this.s = s; } get n() { return Math.max(0, Math.ceil((this.b - this.a) / this.s)); } }
/** enumerate, zip, map, üreteç: bir kez gezilir */
class Yineleyici { ad: string; o: V[]; i = 0; constructor(ad: string, o: V[]) { this.ad = ad; this.o = o; } }
class Fonk { no = ++nesneNo; ad: string; par: Par[]; ilk: (V | undefined)[]; g: Komut[]; yerel: Set<string>; ortam: Ortam; constructor(ad: string, par: Par[], ilk: (V | undefined)[], g: Komut[], yerel: Set<string>, ortam: Ortam) { this.ad = ad; this.par = par; this.ilk = ilk; this.g = g; this.yerel = yerel; this.ortam = ortam; } }
type Adli = Record<string, V>;
class Yerlesik { ad: string; f: (a: V[], k: Adli) => V; constructor(ad: string, f: (a: V[], k: Adli) => V) { this.ad = ad; this.f = f; } }
class Tip { ad: string; constructor(ad: string) { this.ad = ad; } }
class Modul { ad: string; d: Record<string, V>; constructor(ad: string, d: Record<string, V>) { this.ad = ad; this.d = d; } }
class Istisna { tur: string; a: V[]; constructor(tur: string, a: V[]) { this.tur = tur; this.a = a; } }
type V = bigint | number | string | boolean | null | Liste | Demet | Sozluk | Kume | Aralik | Yineleyici | Fonk | Yerlesik | Tip | Modul | Istisna;
type Ortam = { d: Map<string, V>; ust?: Ortam; yerel?: Set<string>; genel: Ortam };

/** Python hatası: `istisna` programın gördüğü (özgün İngilizce ileti), `tr` öğrencinin gördüğü */
class PyHata extends Error { istisna: Istisna; tr?: string; satir: number; constructor(i: Istisna, satir: number, tr?: string) { super(i.tur); this.istisna = i; this.satir = satir; this.tr = tr; } }
const UST: Record<string, string> = { ZeroDivisionError: "ArithmeticError", OverflowError: "ArithmeticError", IndexError: "LookupError", KeyError: "LookupError", UnboundLocalError: "NameError", RecursionError: "RuntimeError", FileNotFoundError: "OSError" };
const ISTISNALAR = ["Exception", "ArithmeticError", "LookupError", "ZeroDivisionError", "OverflowError", "IndexError", "KeyError", "NameError", "UnboundLocalError", "TypeError", "ValueError", "AttributeError", "RuntimeError", "RecursionError", "EOFError", "AssertionError", "OSError", "FileNotFoundError", "ImportError", "StopIteration", "NotImplementedError"];

const tipAdi = (v: V): string => (v === null ? "NoneType" : typeof v === "bigint" ? "int" : typeof v === "number" ? "float" : typeof v === "string" ? "str" : typeof v === "boolean" ? "bool" : v instanceof Liste ? "list" : v instanceof Demet ? "tuple" : v instanceof Sozluk ? "dict" : v instanceof Kume ? "set" : v instanceof Aralik ? "range" : v instanceof Yineleyici ? v.ad : v instanceof Fonk ? "function" : v instanceof Yerlesik ? "builtin_function_or_method" : v instanceof Tip ? "type" : v instanceof Modul ? "module" : v.tur);

function ondalik(v: number): string {
  if (Number.isNaN(v)) return "nan";
  if (!Number.isFinite(v)) return v > 0 ? "inf" : "-inf";
  if (Object.is(v, -0)) return "-0.0";
  const a = Math.abs(v);
  if (a !== 0 && (a >= 1e16 || a < 1e-4)) return v.toExponential().replace(/e([+-])(\d)$/, "e$10$2");
  const y = String(v);
  return /[.e]/.test(y) ? y : `${y}.0`;
}
function repr(v: V, ic = 0): string {
  if (v === null) return "None";
  if (typeof v === "bigint") return String(v);
  if (typeof v === "number") return ondalik(v);
  if (typeof v === "boolean") return v ? "True" : "False";
  if (typeof v === "string") { const t = v.includes("'") && !v.includes('"') ? '"' : "'"; return t + v.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/\t/g, "\\t").replace(/\r/g, "\\r").replaceAll(t === "'" ? "'" : "\0\0", t === "'" ? "\\'" : "") + t; }
  if (ic > 8) return "[...]";
  if (v instanceof Liste) return `[${v.o.map((x) => repr(x, ic + 1)).join(", ")}]`;
  if (v instanceof Demet) return v.o.length === 1 ? `(${repr(v.o[0], ic + 1)},)` : `(${v.o.map((x) => repr(x, ic + 1)).join(", ")})`;
  if (v instanceof Sozluk) return `{${[...v.m.values()].map(([a, b]) => `${repr(a, ic + 1)}: ${repr(b, ic + 1)}`).join(", ")}}`;
  if (v instanceof Kume) return v.m.size ? `{${kumeSirasi(v).map((x) => repr(x, ic + 1)).join(", ")}}` : "set()";
  if (v instanceof Aralik) return v.s === 1 ? `range(${v.a}, ${v.b})` : `range(${v.a}, ${v.b}, ${v.s})`;
  if (v instanceof Fonk) return `<function ${v.ad}>`;
  if (v instanceof Tip) return `<class '${v.ad}'>`;
  if (v instanceof Istisna) return `${v.tur}(${v.a.map((x) => repr(x)).join(", ")})`;
  if (v instanceof Modul) return `<module '${v.ad}'>`;
  return v instanceof Yerlesik ? `<built-in function ${v.ad}>` : `<${v.ad} object>`;
}
/** Kümede sıra yoktur; küçük tam sayılar Python'da da küçükten büyüğe görünür */
const kumeSirasi = (k: Kume) => { const o = [...k.m.values()]; return o.every((x) => typeof x === "bigint") ? (o as bigint[]).sort((a, b) => (a < b ? -1 : 1)) : o; };
const str = (v: V): string => (typeof v === "string" ? v : v instanceof Istisna ? (v.a.length === 0 ? "" : v.a.length === 1 ? (v.tur === "KeyError" ? repr(v.a[0]) : str(v.a[0])) : repr(new Demet(v.a))) : repr(v));

// ================= Çalıştırma =================
type Cerceve = { no: number; ad: string; ortam: Ortam; donus?: string };
type Sonuc = "break" | "continue" | { v: V } | undefined;

export function pyCalistir(kod: string, girdi = "", yanki = true): Iz {
  const adimlar: Adim[] = [];
  const son = { satir: 1 };
  nesneNo = 0;
  try { calistir(ayristir(sozcukler(kod)).program(), girdi, adimlar, son, yanki); } catch (h) {
    if (h instanceof KodHatasi) return { adimlar, hata: `${h.satir}. satır: ${h.message}` };
    if (h instanceof PyHata) return { adimlar, hata: `${h.satir}. satır: ${h.istisna.tur}: ${h.tr ?? str(h.istisna)}` };
    if (h instanceof RangeError) return { adimlar, hata: `${son.satir}. satır: RecursionError: Fonksiyon kendini durmadan çağırıyor; temel durumu denetle.` };
    throw h;
  }
  return { adimlar };
}

function calistir(program: Komut[], girdi: string, adimlar: Adim[], son: { satir: number }, yanki: boolean) {
  const genel = { d: new Map() } as unknown as Ortam;
  genel.genel = genel;
  const cerceveler: Cerceve[] = [{ no: 0, ad: "Genel", ortam: genel }], satirlar = girdi === "" ? [] : girdi.replace(/\n$/, "").split("\n");
  let cikti = "", sayac = 0, etkin: PyHata | undefined;
  const at = (tur: string, m: string, tr?: string): never => { throw new PyHata(new Istisna(tur, [m]), son.satir, tr); };
  const dur = (m: string): never => { throw new KodHatasi(m, son.satir); };

  // ---- Görünüm ----
  function goster(v: V): Goster {
    if (v instanceof Liste || v instanceof Demet) {
      if (!v.o.length || v.o.length > 40) return { y: repr(v), kimlik: v instanceof Liste ? v.no : undefined };
      const ilk = v.o[0], n = ilk instanceof Liste ? ilk.o.length : 0;
      if (n && v.o.every((x) => x instanceof Liste && x.o.length === n) && n * v.o.length <= 60) return { sutun: n, kimlik: v instanceof Liste ? v.no : undefined, h: v.o.flatMap((x, i) => (x as Liste).o.map((y, j): [string, string] => [`[${i}][${j}]`, repr(y)])) };
      return { h: v.o.map((x, i) => [`[${i}]`, repr(x)]), kimlik: v instanceof Liste ? v.no : undefined };
    }
    if (v instanceof Sozluk && v.m.size && v.m.size <= 40) return { h: [...v.m.values()].map(([a, b]) => [`[${repr(a)}]`, repr(b)]), kimlik: v.no };
    return { y: repr(v), kimlik: v instanceof Sozluk || v instanceof Kume ? v.no : undefined };
  }
  function adimEkle(satir: number, dal = false) {
    son.satir = satir || son.satir;
    if (adimlar.length >= EN_COK_ADIM) dur("Program çok uzun sürdü; sonsuz döngü olabilir.");
    adimlar.push({ satir, dal, cikti, cerceveler: cerceveler.map((c) => ({ no: c.no, ad: c.ad, donus: c.donus, d: [...c.ortam.d].filter(([, v]) => !(v instanceof Fonk && v.ad !== "<lambda>") && !(v instanceof Modul) && !(v instanceof Yerlesik)).map(([a, v]) => [a, goster(v)]) })) });
  }

  // ---- Temel işlemler ----
  const dogru = (v: V): boolean => (v === null || v === false || v === "" || v === 0 || v === 0n ? false : v instanceof Liste || v instanceof Demet ? v.o.length > 0 : v instanceof Sozluk || v instanceof Kume ? v.m.size > 0 : v instanceof Aralik ? v.n > 0 : true);
  const anahtar = (v: V): string => {
    if (typeof v === "string") return `s${v}`;
    if (typeof v === "bigint" || typeof v === "number" || typeof v === "boolean") return `n${Number.isInteger(Number(v)) ? BigInt(v) : v}`;
    if (v === null) return "z";
    if (v instanceof Demet) return `t(${v.o.map(anahtar).join("\0")})`;
    if (v instanceof Liste || v instanceof Sozluk || v instanceof Kume) return at("TypeError", `unhashable type: '${tipAdi(v)}'`, `${tipAdi(v)} değişebilir olduğu için anahtar olamaz.`);
    return `o${repr(v)}`;
  };
  const sayiMi = (v: V): v is bigint | number | boolean => typeof v === "bigint" || typeof v === "number" || typeof v === "boolean";
  function esit(a: V, b: V): boolean {
    if (sayiMi(a) && sayiMi(b)) return a == b || Number(a) === Number(b) && (typeof a === "number" || typeof b === "number");
    if ((a instanceof Liste && b instanceof Liste) || (a instanceof Demet && b instanceof Demet)) return a.o.length === b.o.length && a.o.every((x, i) => esit(x, b.o[i]));
    if (a instanceof Sozluk && b instanceof Sozluk) return a.m.size === b.m.size && [...a.m].every(([k, [, x]]) => b.m.has(k) && esit(x, b.m.get(k)![1]));
    if (a instanceof Kume && b instanceof Kume) return a.m.size === b.m.size && [...a.m.keys()].every((k) => b.m.has(k));
    if (a instanceof Aralik && b instanceof Aralik) return repr(a) === repr(b);
    if (a instanceof Tip && b instanceof Tip) return a.ad === b.ad;
    return a === b;
  }
  function kucuk(a: V, b: V, op = "<"): boolean {
    if (sayiMi(a) && sayiMi(b)) return a < b;
    if (typeof a === "string" && typeof b === "string") return a < b;
    if ((a instanceof Liste && b instanceof Liste) || (a instanceof Demet && b instanceof Demet)) { const n = Math.min(a.o.length, b.o.length); for (let i = 0; i < n; i++) if (!esit(a.o[i], b.o[i])) return kucuk(a.o[i], b.o[i], op); return a.o.length < b.o.length; }
    return at("TypeError", `'${op}' not supported between instances of '${tipAdi(a)}' and '${tipAdi(b)}'`, `${tipAdi(a)} ile ${tipAdi(b)} karşılaştırılamaz.`);
  }
  const altKume = (a: Kume, b: Kume) => [...a.m.keys()].every((k) => b.m.has(k));
  function karsilastir(op: string, a: V, b: V): boolean {
    switch (op) {
      case "==": return esit(a, b);
      case "!=": return !esit(a, b);
      case "is": return a === b || (a instanceof Tip && b instanceof Tip && a.ad === b.ad);
      case "is not": return !karsilastir("is", a, b);
      case "in": return icinde(a, b);
      case "not in": return !icinde(a, b);
    }
    if (a instanceof Kume && b instanceof Kume) return op === "<=" ? altKume(a, b) : op === ">=" ? altKume(b, a) : op === "<" ? altKume(a, b) && a.m.size < b.m.size : altKume(b, a) && b.m.size < a.m.size;
    if (op === "<") return kucuk(a, b, op);
    if (op === ">") return kucuk(b, a, op);
    return esit(a, b) || (op === "<=" ? kucuk(a, b, op) : kucuk(b, a, op));
  }
  function icinde(a: V, b: V): boolean {
    if (typeof b === "string") return typeof a === "string" ? b.includes(a) : at("TypeError", `'in <string>' requires string as left operand, not ${tipAdi(a)}`, "Metinde yalnızca metin aranır.");
    if (b instanceof Sozluk || b instanceof Kume) return b.m.has(anahtar(a));
    return gez(b).some((x) => esit(x, a));
  }
  /** Gezilebilir her şeyi listeye çevirir */
  function gez(v: V): V[] {
    if (v instanceof Liste || v instanceof Demet) return v.o;
    if (typeof v === "string") return [...v];
    if (v instanceof Sozluk) return [...v.m.values()].map(([k]) => k);
    if (v instanceof Kume) return kumeSirasi(v);
    if (v instanceof Aralik) { if (v.n > 100_000) dur("Aralık bu araç için çok uzun."); return Array.from({ length: v.n }, (_, i) => BigInt(v.a + i * v.s)); }
    if (v instanceof Yineleyici) { const k = v.o.slice(v.i); v.i = v.o.length; return k; }
    return at("TypeError", `'${tipAdi(v)}' object is not iterable`, `${tipAdi(v)} üzerinde gezilemez.`);
  }
  const kumeYap = (o: V[]) => { const k = new Kume(); for (const x of o) { const a = anahtar(x); if (!k.m.has(a)) k.m.set(a, x); } return k; };
  const yaz = (s: Sozluk, k: V, v: V) => { const a = anahtar(k), e = s.m.get(a); s.m.set(a, [e ? e[0] : k, v]); };
  const tam = (v: V, ne = "tam sayı"): number => (typeof v === "bigint" || typeof v === "boolean" ? Number(v) : at("TypeError", `'${tipAdi(v)}' object cannot be interpreted as an integer`, `Burada ${ne} gerekir, ${tipAdi(v)} verildi.`));
  function sonlu(x: bigint): bigint { if (x > 10n ** 400n || x < -(10n ** 400n)) dur("Sayı bu araç için çok büyük."); return x; }
  function ikili(op: string, a: V, b: V): V {
    if (typeof a === "boolean" && !(typeof b === "boolean" && "|&^".includes(op))) a = sayiMi(b) ? BigInt(a) : a;
    if (typeof b === "boolean" && !(typeof a === "boolean")) b = BigInt(b);
    if (typeof a === "boolean" && typeof b === "boolean") return op === "|" ? a || b : op === "&" ? a && b : a !== b;
    if (typeof a === "bigint" && typeof b === "bigint") switch (op) {
      case "+": return sonlu(a + b);
      case "-": return sonlu(a - b);
      case "*": return sonlu(a * b);
      case "/": if (!b) at("ZeroDivisionError", "division by zero", "Sıfıra bölme."); return Number(a) / Number(b);
      case "//": if (!b) at("ZeroDivisionError", "integer division or modulo by zero", "Sıfıra bölme."); { const q = a / b; return a % b && a < 0n !== b < 0n ? q - 1n : q; }
      case "%": if (!b) at("ZeroDivisionError", "integer modulo by zero", "Sıfıra bölme."); { const r = a % b; return r && r < 0n !== b < 0n ? r + b : r; }
      case "**": if (b < 0n) { if (!a) at("ZeroDivisionError", "zero to a negative power", "Sıfırın negatif kuvveti olmaz."); return Number(a) ** Number(b); } if (b > 2000n && a * a > 1n) dur("Sayı bu araç için çok büyük."); return sonlu(a ** b);
      case "&": return a & b;
      case "|": return a | b;
      case "^": return a ^ b;
      case "<<": return sonlu(a << b);
      case ">>": return a >> b;
    }
    if (sayiMi(a) && sayiMi(b)) {
      const x = Number(a), y = Number(b);
      switch (op) {
        case "+": return x + y;
        case "-": return x - y;
        case "*": return x * y;
        case "/": return y ? x / y : at("ZeroDivisionError", "float division by zero", "Sıfıra bölme.");
        case "//": return y ? Math.floor(x / y) : at("ZeroDivisionError", "float floor division by zero", "Sıfıra bölme.");
        case "%": { if (!y) at("ZeroDivisionError", "float modulo", "Sıfıra bölme."); const r = x % y; return r && r < 0 !== y < 0 ? r + y : r; }
        case "**": return x ** y;
      }
    }
    if (op === "+") {
      if (typeof a === "string" && typeof b === "string") return a + b;
      if (a instanceof Liste && b instanceof Liste) return new Liste([...a.o, ...b.o]);
      if (a instanceof Demet && b instanceof Demet) return new Demet([...a.o, ...b.o]);
      if (typeof a === "string") at("TypeError", `can only concatenate str (not "${tipAdi(b)}") to str`, `str ile ${tipAdi(b)} toplanmaz; önce str() ya da int() ile çevir.`);
      if (a instanceof Liste) at("TypeError", `can only concatenate list (not "${tipAdi(b)}") to list`, `list ile ${tipAdi(b)} toplanmaz.`);
    }
    if (op === "*") {
      if (typeof a === "bigint" && !sayiMi(b)) [a, b] = [b, a];
      if (typeof b === "bigint") {
        const n = Math.max(0, Number(b));
        if (typeof a === "string") { if (a.length * n > 20_000) dur("Metin çok uzun."); return a.repeat(n); }
        if (a instanceof Liste || a instanceof Demet) { if (a.o.length * n > 5_000) dur("Liste çok uzun."); const o = Array.from({ length: n }, () => (a as Liste).o).flat(); return a instanceof Liste ? new Liste(o) : new Demet(o); }
      }
    }
    if (op === "%" && typeof a === "string") return yuzdeli(a, b instanceof Demet ? b.o : [b]);
    if (a instanceof Kume && b instanceof Kume && "|&-^".includes(op)) {
      const x = [...a.m.values()], y = [...b.m.values()], k = b;
      return kumeYap(op === "|" ? [...x, ...y] : op === "&" ? x.filter((q) => k.m.has(anahtar(q))) : op === "-" ? x.filter((q) => !k.m.has(anahtar(q))) : [...x.filter((q) => !k.m.has(anahtar(q))), ...y.filter((q) => !(a as Kume).m.has(anahtar(q)))]);
    }
    if (a instanceof Sozluk && b instanceof Sozluk && op === "|") { const s = new Sozluk(); for (const [k, v] of [...a.m.values(), ...b.m.values()]) yaz(s, k, v); return s; }
    return at("TypeError", `unsupported operand type(s) for ${op}: '${tipAdi(a)}' and '${tipAdi(b)}'`, `${tipAdi(a)} ile ${tipAdi(b)} arasında ${op} yapılamaz.`);
  }

  // ---- Biçimlendirme ----
  const binlik = (y: string, im: string) => { const [t, o] = y.split("."); return t.replace(/\B(?=(\d{3})+$)/g, im) + (o ? `.${o}` : ""); };
  const genelBicim = (v: number, n: number) => { n = n || 1; const u = v ? Math.floor(Math.log10(Math.abs(Number(v.toPrecision(n))))) : 0; return u < -4 || u >= n ? v.toExponential(n - 1).replace(/\.?0+e/, "e").replace(/e([+-])(\d)$/, "e$10$2") : String(Number(v.toPrecision(n))); };
  function bicimle(v: V, b: string): string {
    if (!b) return str(v);
    const m = b.match(/^(?:(.)?([<>^=]))?([-+ ])?(#)?(0)?(\d+)?([,_])?(?:\.(\d+))?([a-zA-Z%])?$/u);
    if (!m) return at("ValueError", "Invalid format specifier", `“${b}” biçimi geçersiz.`);
    const [, , , isaret, , sifir, gen, bin, duy, tur] = m;
    let [, dolgu, hiza] = m;
    let y: string;
    if (typeof v === "boolean" && tur && tur !== "s") v = BigInt(v);
    if (sayiMi(v) && typeof v !== "boolean") {
      if (typeof v === "number" || "feEgG%".includes(tur ?? " ")) {
        if (tur && !"feEgGnF%".includes(tur)) return at("ValueError", `Unknown format code '${tur}' for object of type 'float'`, `${tur} biçimi ondalık sayıyla kullanılmaz.`);
        const x = Number(v), a = Math.abs(x);
        y = !Number.isFinite(x) ? ondalik(a) : tur === "f" || tur === "F" ? sabitle(a, Number(duy ?? 6)) : tur === "%" ? `${sabitle(a * 100, Number(duy ?? 6))}%` : tur === "e" ? a.toExponential(Number(duy ?? 6)).replace(/e([+-])(\d)$/, "e$10$2") : tur === "g" ? genelBicim(a, Number(duy ?? 6)) : duy ? ((q) => (/[.e]/.test(q) ? q : `${q}.0`))(genelBicim(a, Number(duy))) : ondalik(a);
        if (bin) y = binlik(y, bin);
        if (x < 0 || Object.is(x, -0)) y = `-${y}`;
      } else {
        const a = v < 0n ? -v : v;
        if (tur === "c") return String.fromCodePoint(Number(v));
        if (tur && !"dnxXob".includes(tur)) return at("ValueError", `Unknown format code '${tur}' for object of type 'int'`, `${tur} biçimi tam sayıyla kullanılmaz.`);
        y = tur === "x" ? a.toString(16) : tur === "X" ? a.toString(16).toUpperCase() : tur === "o" ? a.toString(8) : tur === "b" ? a.toString(2) : String(a);
        if (bin) y = binlik(y, bin);
        if (v < 0n) y = `-${y}`;
      }
      if (isaret && isaret !== "-" && !y.startsWith("-")) y = isaret + y;
      if (sifir && !hiza) { hiza = "="; dolgu = "0"; }
      hiza ??= ">";
    } else {
      if (tur && tur !== "s") return at("ValueError", `Unknown format code '${tur}' for object of type '${tipAdi(v)}'`, `${tur} biçimi ${tipAdi(v)} ile kullanılmaz.`);
      if (typeof v !== "string" && v !== null && typeof v !== "boolean") return at("TypeError", `unsupported format string passed to ${tipAdi(v)}.__format__`, `${tipAdi(v)} böyle biçimlendirilmez.`);
      y = str(v);
      if (duy) y = [...y].slice(0, Number(duy)).join("");
      hiza ??= "<";
    }
    const n = Number(gen ?? 0) - [...y].length, d = dolgu ?? " ";
    if (n <= 0) return y;
    if (hiza === "<") return y + d.repeat(n);
    if (hiza === "^") return d.repeat(n >> 1) + y + d.repeat(n - (n >> 1));
    if (hiza === "=") { const im = /^[-+ ]/.test(y) ? y[0] : ""; return im + d.repeat(n) + y.slice(im.length); }
    return d.repeat(n) + y;
  }
  function yuzdeli(b: string, a: V[]): string {
    let i = 0;
    const y = b.replace(/%([-+ 0]*)(\d+)?(?:\.(\d+))?([a-zA-Z%])/g, (_, f: string, w: string, d: string, t: string) => {
      if (t === "%") return "%";
      if (i >= a.length) at("TypeError", "not enough arguments for format string", "% işaretinden az değer var.");
      const v = a[i++], sol = f.includes("-") ? "<" : "";
      if (t === "s" || t === "r") return bicimle(t === "s" ? str(v) : repr(v), `${sol || ">"}${w ?? ""}${d ? `.${d}` : ""}`);
      if (!sayiMi(v)) at("TypeError", `%${t} format: a real number is required, not ${tipAdi(v)}`, `%${t} sayı bekler, ${tipAdi(v)} verildi.`);
      const x = t === "d" || t === "i" ? (typeof v === "number" ? BigInt(Math.trunc(v)) : v) : v;
      return bicimle(x, `${sol}${f.includes("+") ? "+" : ""}${f.includes("0") && !sol ? "0" : ""}${w ?? ""}${d && t !== "d" ? `.${d}` : ""}${t === "i" ? "d" : t}`);
    });
    if (i < a.length) at("TypeError", "not all arguments converted during string formatting", "Değer sayısı % işaretlerinden fazla.");
    return y;
  }

  // ---- İndis ve dilim ----
  const uz = (o: V): number => (typeof o === "string" ? [...o].length : o instanceof Liste || o instanceof Demet ? o.o.length : o instanceof Sozluk || o instanceof Kume ? o.m.size : o instanceof Aralik ? o.n : at("TypeError", `object of type '${tipAdi(o)}' has no len()`, `${tipAdi(o)} türünün uzunluğu yoktur.`));
  function yer(o: V, i: V, ata = false): number {
    if (typeof i !== "bigint" && typeof i !== "boolean") at("TypeError", `${typeof o === "string" ? "string" : tipAdi(o)} indices must be integers${typeof o === "string" ? `, not '${tipAdi(i)}'` : ` or slices, not ${tipAdi(i)}`}`, `İndis tam sayı olmalı, ${tipAdi(i)} verildi.`);
    const n = uz(o), k = Number(i) < 0 ? Number(i) + n : Number(i);
    if (k < 0 || k >= n) at("IndexError", `${typeof o === "string" ? "string" : tipAdi(o)}${ata ? " assignment" : ""} index out of range`, `İndis sınırın dışında: ${i}. Uzunluk ${n}.`);
    return k;
  }
  function indis(o: V, i: V): V {
    if (o instanceof Sozluk) { const e = o.m.get(anahtar(i)); if (!e) throw new PyHata(new Istisna("KeyError", [i]), son.satir, `${repr(i)} anahtarı sözlükte yok.`); return e[1]; }
    if (typeof o === "string") return [...o][yer(o, i)];
    if (o instanceof Liste || o instanceof Demet) return o.o[yer(o, i)];
    if (o instanceof Aralik) return BigInt(o.a + yer(o, i) * o.s);
    return at("TypeError", `'${tipAdi(o)}' object is not subscriptable`, `${tipAdi(o)} köşeli parantezle kullanılmaz.`);
  }
  function dilimYerleri(n: number, p: (V | undefined)[]): number[] {
    const s = p[2] === undefined || p[2] === null ? 1 : tam(p[2]);
    if (!s) at("ValueError", "slice step cannot be zero", "Dilimin adımı sıfır olamaz.");
    const sinir = (v: V | undefined, bos: number) => { if (v === undefined || v === null) return bos; const k = tam(v), q = k < 0 ? k + n : k; return s > 0 ? Math.min(Math.max(q, 0), n) : Math.min(Math.max(q, -1), n - 1); };
    const a = sinir(p[0], s > 0 ? 0 : n - 1), b = sinir(p[1], s > 0 ? n : -1), y: number[] = [];
    for (let i = a; s > 0 ? i < b : i > b; i += s) y.push(i);
    return y;
  }
  function dilim(o: V, p: (V | undefined)[]): V {
    if (o instanceof Aralik) { const y = dilimYerleri(o.n, p); return new Liste(y.map((i) => BigInt(o.a + i * o.s))); }
    if (typeof o !== "string" && !(o instanceof Liste) && !(o instanceof Demet)) return at("TypeError", `'${tipAdi(o)}' object is not subscriptable`, `${tipAdi(o)} dilimlenmez.`);
    const l = typeof o === "string" ? [...o] : o.o, y = dilimYerleri(l.length, p).map((i) => l[i]);
    return typeof o === "string" ? y.join("") : o instanceof Liste ? new Liste(y) : new Demet(y);
  }

  // ---- Adlar ----
  function bul(ad: string, o: Ortam): V {
    if (o.yerel?.has(ad)) return o.d.has(ad) ? o.d.get(ad)! : at("UnboundLocalError", `cannot access local variable '${ad}' where it is not associated with a value`, `${ad} bu fonksiyonda yerel; değer almadan kullanılıyor.`);
    for (let u: Ortam | undefined = o; u; u = u.ust) if (u.d.has(ad)) return u.d.get(ad)!;
    if (genel.d.has(ad)) return genel.d.get(ad)!;
    return YERLESIK[ad] ?? at("NameError", `name '${ad}' is not defined`, `${ad} tanımlı değil.`);
  }
  function ata(h: Ifade, v: V, o: Ortam) {
    if (h.t === "ad") {
      if (o === genel || o.yerel?.has(h.ad!)) { o.d.set(h.ad!, v); return; }
      for (let u = o.ust; u && u !== genel; u = u.ust) if (u.d.has(h.ad!) && nonlocaller.get(o)?.has(h.ad!)) { u.d.set(h.ad!, v); return; }
      genel.d.set(h.ad!, v);
    } else if (h.t === "demet" || h.t === "liste") {
      const l = [...gez(v)], n = h.l!.length, y = h.l!.findIndex((x) => x.t === "yildiz");
      if (y >= 0) { if (l.length < n - 1) at("ValueError", `not enough values to unpack (expected at least ${n - 1}, got ${l.length})`, "Yeterince değer yok."); const orta = l.splice(y, l.length - n + 1, null); h.l!.forEach((x, i) => (i === y ? ata(x.a!, new Liste(orta), o) : ata(x, l[i], o))); return; }
      if (l.length < n) at("ValueError", `not enough values to unpack (expected ${n}, got ${l.length})`, `${n} ad var ama ${l.length} değer geldi.`);
      if (l.length > n) at("ValueError", `too many values to unpack (expected ${n})`, `${n} ad var ama ${l.length} değer geldi.`);
      h.l!.forEach((x, i) => ata(x, l[i], o));
    } else if (h.t === "ind") {
      const k = hesapla(h.a!, o), i = hesapla(h.b!, o);
      if (k instanceof Sozluk) yaz(k, i, v); else if (k instanceof Liste) k.o[yer(k, i, true)] = v;
      else at("TypeError", `'${tipAdi(k)}' object does not support item assignment`, `${tipAdi(k)} değiştirilemez.`);
    } else if (h.t === "dilim") {
      const k = hesapla(h.a!, o);
      if (!(k instanceof Liste)) return at("TypeError", `'${tipAdi(k)}' object does not support item assignment`, `${tipAdi(k)} değiştirilemez.`);
      const p = h.l!.map((x) => x && hesapla(x, o)), y = dilimYerleri(k.o.length, p), yeni = gez(v);
      if (p[2] === undefined) { const a = y[0] ?? Math.min(k.o.length, p[0] === undefined || p[0] === null ? 0 : Math.max(0, tam(p[0]) < 0 ? tam(p[0]) + k.o.length : tam(p[0]))); k.o.splice(a, y.length, ...yeni); }
      else y.forEach((i, q) => { k.o[i] = yeni[q]; });
    } else at("TypeError", "cannot assign", "Buraya değer yazılamaz.");
  }
  const nonlocaller = new Map<Ortam, Set<string>>();

  // ---- İfadeler ----
  function hesapla(e: Ifade, o: Ortam): V {
    switch (e.t) {
      case "deger": return e.v!;
      case "ad": return bul(e.ad!, o);
      case "fdize": return fYaz(e.parca!, o);
      case "liste": return new Liste(ac(e.l!, o));
      case "demet": return new Demet(ac(e.l!, o));
      case "kume": return kumeYap(ac(e.l!, o));
      case "sozluk": { const s = new Sozluk(); e.l!.forEach((k, i) => yaz(s, hesapla(k, o), hesapla(e.l2![i], o))); return s; }
      case "uclu": return dogru(hesapla(e.a!, o)) ? hesapla(e.b!, o) : hesapla(e.c!, o);
      case "veya": { const a = hesapla(e.a!, o); return dogru(a) ? a : hesapla(e.b!, o); }
      case "ve": { const a = hesapla(e.a!, o); return dogru(a) ? hesapla(e.b!, o) : a; }
      case "degil": return !dogru(hesapla(e.a!, o));
      case "karsi": { let a = hesapla(e.l![0], o); for (let i = 0; i < e.ops!.length; i++) { const b = hesapla(e.l![i + 1], o); if (!karsilastir(e.ops![i], a, b)) return false; a = b; } return true; }
      case "tek": { const a = hesapla(e.a!, o); if (!sayiMi(a)) return at("TypeError", `bad operand type for unary ${e.op}: '${tipAdi(a)}'`, `${tipAdi(a)} türünde ${e.op} olmaz.`); const x = typeof a === "boolean" ? BigInt(a) : a; return e.op === "+" ? x : e.op === "-" ? -x : typeof x === "bigint" ? ~x : at("TypeError", "bad operand type for unary ~: 'float'"); }
      case "iki": { const a = hesapla(e.a!, o), b = hesapla(e.b!, o); return ikili(e.op!, a, b); }
      case "ind": { const a = hesapla(e.a!, o); return indis(a, hesapla(e.b!, o)); }
      case "dilim": { const a = hesapla(e.a!, o); return dilim(a, e.l!.map((x) => x && hesapla(x, o))); }
      case "lambda": return new Fonk("<lambda>", e.par!, e.par!.map((p) => p.ilk && hesapla(p.ilk, o)), [{ t: "sessiz", satir: e.satir, e: e.a }], new Set(e.par!.map((p) => p.ad)), o);
      case "uretec": return uretec(e, o);
      case "uye": { const a = hesapla(e.a!, o); if (a instanceof Modul) return a.d[e.ad!] ?? at("AttributeError", `module '${a.ad}' has no attribute '${e.ad}'`, `${a.ad} modülünde ${e.ad} bu araçta yok.`); return new Yerlesik(e.ad!, (p, k) => yontem(a, e.ad!, p, k)); }
      case "cagri": {
        const m = e.a!.t === "uye" ? hesapla(e.a!.a!, o) : undefined, f = m !== undefined && !(m instanceof Modul) ? undefined : hesapla(e.a!, o);
        const a: V[] = [], k: Adli = {};
        e.l!.forEach((x, i) => { const v = hesapla(x, o), ad = e.adlar![i]; if (ad === "*") a.push(...gez(v)); else if (ad === "**") { for (const [q, w] of (v as Sozluk).m.values()) k[str(q)] = w; } else if (ad) k[ad] = v; else a.push(v); });
        son.satir = e.satir;
        return f === undefined ? yontem(m!, e.a!.ad!, a, k) : cagir(f, a, k);
      }
      case "yildiz": return at("SyntaxError", "can't use starred expression here", "* burada kullanılmaz.");
    }
    return dur("Bu ifade çözülemedi.");
  }
  const ac = (l: Ifade[], o: Ortam) => l.flatMap((x) => (x.t === "yildiz" ? gez(hesapla(x.a!, o)) : [hesapla(x, o)]));
  const fYaz = (p: FParca[], o: Ortam): string => p.map((x) => { if (typeof x === "string") return x; const v = hesapla(x.e, o); return bicimle(x.r ? repr(v) : v, x.bicim ? fYaz(x.bicim, o) : ""); }).join("");
  function uretec(e: Ifade, o: Ortam): V {
    // Üretecin döngü değişkeni dışarı sızmaz
    const ic: Ortam = { d: new Map(), ust: o === genel ? undefined : o, genel, yerel: undefined }, cik: V[] = [], s = new Sozluk();
    const adlar = new Set<string>(), topla = (h: Ifade) => { if (h.t === "ad") adlar.add(h.ad!); else h.l?.forEach(topla); };
    e.dongu!.forEach((d) => topla(d.hedef)); ic.yerel = adlar;
    const don = (n: number) => {
      if (n === e.dongu!.length) { if (cik.length > 10_000) dur("Üreteç çok uzun."); if (e.op === "d") yaz(s, hesapla(e.a!, ic), hesapla(e.b!, ic)); else cik.push(hesapla(e.a!, ic)); return; }
      const d = e.dongu![n];
      for (const v of gez(hesapla(d.kaynak, n ? ic : o))) { ata(d.hedef, v, ic); if (d.sart.every((q) => dogru(hesapla(q, ic)))) don(n + 1); }
    };
    don(0);
    return e.op === "l" ? new Liste(cik) : e.op === "d" ? s : e.op === "s" ? kumeYap(cik) : new Yineleyici("generator", cik);
  }

  // ---- Çağrı ----
  function cagir(f: V, a: V[], k: Adli = {}): V {
    if (f instanceof Yerlesik) return f.f(a, k);
    if (f instanceof Tip) return kur(f.ad, a, k);
    if (!(f instanceof Fonk)) return at("TypeError", `'${tipAdi(f)}' object is not callable`, `${tipAdi(f)} fonksiyon gibi çağrılmaz.`);
    const o: Ortam = { d: new Map(), ust: f.ortam === genel ? undefined : f.ortam, yerel: f.yerel, genel }, kalan = { ...k };
    let i = 0;
    const eksik: string[] = [];
    f.par.forEach((p, n) => {
      if (p.yildiz === "*") { o.d.set(p.ad, new Demet(a.slice(i))); i = a.length; return; }
      if (p.yildiz === "**") { const s = new Sozluk(); for (const [q, v] of Object.entries(kalan)) { yaz(s, q, v); delete kalan[q]; } o.d.set(p.ad, s); return; }
      if (i < a.length) { if (p.ad in kalan) at("TypeError", `${f.ad}() got multiple values for argument '${p.ad}'`, `${p.ad} iki kez verildi.`); o.d.set(p.ad, a[i++]); }
      else if (p.ad in kalan) { o.d.set(p.ad, kalan[p.ad]); delete kalan[p.ad]; }
      else if (f.ilk[n] !== undefined) o.d.set(p.ad, f.ilk[n]!);
      else eksik.push(p.ad);
    });
    if (i < a.length) at("TypeError", `${f.ad}() takes ${f.par.length} positional argument${f.par.length === 1 ? "" : "s"} but ${a.length} ${a.length === 1 ? "was" : "were"} given`, `${f.ad} ${f.par.length} değer alır, ${a.length} verildi.`);
    if (eksik.length) at("TypeError", `${f.ad}() missing ${eksik.length} required positional argument${eksik.length > 1 ? "s" : ""}: ${eksik.map((x) => `'${x}'`).join(" and ")}`, `${f.ad} için ${eksik.join(", ")} verilmedi.`);
    const fazla = Object.keys(kalan)[0];
    if (fazla) at("TypeError", `${f.ad}() got an unexpected keyword argument '${fazla}'`, `${f.ad} fonksiyonunun ${fazla} diye bir parametresi yok.`);
    if (f.ad === "<lambda>") return hesapla(f.g[0].e!, o);
    if (cerceveler.length > 400) at("RecursionError", "maximum recursion depth exceeded", "Fonksiyon kendini durmadan çağırıyor; temel durumu denetle.");
    const satir = son.satir, c: Cerceve = { no: ++sayac, ad: `${f.ad}(${[...a.map((x) => repr(x)), ...Object.entries(k).map(([q, v]) => `${q}=${repr(v)}`)].join(", ")})`, ortam: o };
    cerceveler.push(c);
    try {
      const r = blok(f.g, o), v = r && typeof r === "object" ? r.v : null;
      if (r && typeof r === "object") { c.donus = repr(v); adimEkle(son.satir); }
      son.satir = satir;
      return v;
    } finally { cerceveler.pop(); }
  }
  /** Tür adıyla dönüştürme: int("5"), list(...) */
  function kur(ad: string, a: V[], k: Adli): V {
    const x = a[0];
    switch (ad) {
      case "int": {
        if (x === undefined) return 0n;
        if (typeof x === "string") { const t = a[1] === undefined ? 10 : tam(a[1]), y = x.trim().replace(/_/g, "").toLowerCase(), kot = () => at("ValueError", `invalid literal for int() with base ${t}: ${repr(x)}`, `${repr(x)} tam sayıya çevrilemez.`); if (t === 10) return /^[+-]?\d+$/.test(y) ? BigInt(y.replace("+", "")) : kot(); const h = y.replace(/^[+-]/, "").replace(/^0[xbo]/, ""); if (!h || [...h].some((c) => Number.isNaN(parseInt(c, 36)) || parseInt(c, 36) >= t)) return kot(); const v = [...h].reduce((s, c) => s * BigInt(t) + BigInt(parseInt(c, 36)), 0n); return y.startsWith("-") ? -v : v; }
        if (typeof x === "number") return Number.isFinite(x) ? BigInt(Math.trunc(x)) : at("ValueError", "cannot convert float to integer", "Bu sayı tam sayıya çevrilemez.");
        return typeof x === "bigint" ? x : typeof x === "boolean" ? BigInt(x) : at("TypeError", `int() argument must be a string, a bytes-like object or a real number, not '${tipAdi(x)}'`, `${tipAdi(x)} tam sayıya çevrilemez.`);
      }
      case "float": {
        if (x === undefined) return 0;
        if (typeof x === "string") { const y = x.trim(); return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(y) ? Number(y) : /^[+-]?inf(inity)?$/i.test(y) ? (y[0] === "-" ? -Infinity : Infinity) : /^nan$/i.test(y) ? NaN : at("ValueError", `could not convert string to float: ${repr(x)}`, `${repr(x)} ondalık sayıya çevrilemez.`); }
        return sayiMi(x) ? Number(x) : at("TypeError", `float() argument must be a string or a real number, not '${tipAdi(x)}'`, `${tipAdi(x)} ondalık sayıya çevrilemez.`);
      }
      case "str": return x === undefined ? "" : str(x);
      case "bool": return x !== undefined && dogru(x);
      case "list": return new Liste(x === undefined ? [] : [...gez(x)]);
      case "tuple": return new Demet(x === undefined ? [] : [...gez(x)]);
      case "set": return kumeYap(x === undefined ? [] : gez(x));
      case "dict": { const s = new Sozluk(); if (x instanceof Sozluk) x.m.forEach(([q, v]) => yaz(s, q, v)); else if (x !== undefined) for (const c of gez(x)) { const [q, v] = gez(c); yaz(s, q, v); } for (const [q, v] of Object.entries(k)) yaz(s, q, v); return s; }
      case "range": { const [p, q, r] = a.map((v) => tam(v)); if (r === 0) at("ValueError", "range() arg 3 must not be zero", "range'in adımı sıfır olamaz."); if (p === undefined) at("TypeError", "range expected at least 1 argument, got 0", "range en az bir sayı ister."); return q === undefined ? new Aralik(0, p, 1) : new Aralik(p, q, r ?? 1); }
      case "type": return new Tip(tipAdi(x));
    }
    if (ISTISNALAR.includes(ad)) return new Istisna(ad, a);
    return dur(`${ad} bu araçta yok.`);
  }
  const sirala = (l: V[], k: Adli): V[] => {
    const an = k.key && k.key !== null ? (x: V) => cagir(k.key, [x]) : (x: V) => x, ters = k.reverse !== undefined && dogru(k.reverse);
    const c = l.map((x, i) => ({ x, a: an(x), i }));
    c.sort((p, q) => (kucuk(p.a, q.a) ? -1 : kucuk(q.a, p.a) ? 1 : 0) * (ters ? -1 : 1) || p.i - q.i);
    return c.map((q) => q.x);
  };
  const uc = (ad: string, buyuk: boolean) => new Yerlesik(ad, (a, k) => {
    const l = a.length === 1 ? gez(a[0]) : a;
    if (!l.length) return k.default !== undefined ? k.default : at("ValueError", `${ad}() iterable argument is empty`, `Boş dizinin ${buyuk ? "en büyüğü" : "en küçüğü"} olmaz.`);
    const an = (x: V) => (k.key ? cagir(k.key, [x]) : x);
    return l.reduce((e, x) => ((buyuk ? kucuk(an(e), an(x), ">") : kucuk(an(x), an(e))) ? x : e));
  });
  const topla = (l: V[], bas: V = 0n) => {
    if (l.some((x) => typeof x === "string")) at("TypeError", `unsupported operand type(s) for +: '${tipAdi(bas)}' and 'str'`, "sum yalnızca sayıları toplar.");
    if (![...l, bas].every(sayiMi) || ![...l, bas].some((x) => typeof x === "number")) return l.reduce((t, x) => ikili("+", t, x), bas);
    // Python 3.12+ ondalıklarda dengeli toplama kullanır (Neumaier)
    let t = Number(bas), c = 0;
    for (const v of l) { const x = Number(v), y = t + x; c += Math.abs(t) >= Math.abs(x) ? t - y + x : x - y + t; t = y; }
    return t + c;
  };
  const yuvarla = (x: V, n?: V): V => {
    if (typeof x === "bigint" || typeof x === "boolean") {
      const v = BigInt(x), b = n === undefined || n === null || tam(n) >= 0 ? 1n : 10n ** BigInt(-tam(n)), a = v < 0n ? -v : v, k = a % b, q = a / b;
      const y = (k * 2n > b || (k * 2n === b && q % 2n) ? q + 1n : q) * b;
      return v < 0n ? -y : y;
    }
    if (typeof x !== "number") return at("TypeError", `type ${tipAdi(x)} doesn't define __round__ method`, `${tipAdi(x)} yuvarlanmaz.`);
    return n === undefined || n === null ? BigInt(sabitle(x, 0).replace("-0", "0")) : tam(n) >= 0 ? Number(sabitle(x, tam(n))) : Number((BigInt(Math.round(x / 10 ** -tam(n))) * 10n ** BigInt(-tam(n))));
  };
  const YERLESIK: Record<string, V> = {
    __name__: "__main__",
    print: new Yerlesik("print", (a, k) => { cikti += a.map(str).join(k.sep === undefined || k.sep === null ? " " : str(k.sep)) + (k.end === undefined || k.end === null ? "\n" : str(k.end)); if (cikti.length > 20_000) dur("Ekrana çok fazla yazıldı."); return null; }),
    input: new Yerlesik("input", (a) => { cikti += a.length ? str(a[0]) : ""; const y = satirlar.shift(); if (y === undefined) return at("EOFError", "EOF when reading a line", "Girdi bitti; “Girdi” kutusuna yeni satır ekle."); if (yanki) cikti += `${y}\n`; return y; }),
    len: new Yerlesik("len", ([x]) => BigInt(uz(x))),
    abs: new Yerlesik("abs", ([x]) => (typeof x === "bigint" ? (x < 0n ? -x : x) : sayiMi(x) ? (typeof x === "boolean" ? BigInt(x) : Math.abs(x)) : at("TypeError", `bad operand type for abs(): '${tipAdi(x)}'`, `${tipAdi(x)} türünün mutlak değeri olmaz.`))),
    sum: new Yerlesik("sum", ([x, b], k) => topla(gez(x), b ?? k.start ?? 0n)),
    min: uc("min", false), max: uc("max", true),
    round: new Yerlesik("round", ([x, n], k) => yuvarla(x, n ?? k.ndigits)),
    sorted: new Yerlesik("sorted", ([x], k) => new Liste(sirala(gez(x), k))),
    reversed: new Yerlesik("reversed", ([x]) => new Yineleyici("list_reverseiterator", [...gez(x)].reverse())),
    enumerate: new Yerlesik("enumerate", ([x, b], k) => { const s = tam(b ?? k.start ?? 0n); return new Yineleyici("enumerate", gez(x).map((v, i) => new Demet([BigInt(i + s), v]))); }),
    zip: new Yerlesik("zip", (a) => { const l = a.map(gez); return new Yineleyici("zip", l.length ? l[0].slice(0, Math.min(...l.map((q) => q.length))).map((_, i) => new Demet(l.map((q) => q[i]))) : []); }),
    map: new Yerlesik("map", ([f, ...a]) => { const l = a.map(gez); return new Yineleyici("map", l[0].slice(0, Math.min(...l.map((q) => q.length))).map((_, i) => cagir(f, l.map((q) => q[i])))); }),
    filter: new Yerlesik("filter", ([f, x]) => new Yineleyici("filter", gez(x).filter((v) => dogru(f === null ? v : cagir(f, [v]))))),
    any: new Yerlesik("any", ([x]) => gez(x).some(dogru)), all: new Yerlesik("all", ([x]) => gez(x).every(dogru)),
    ord: new Yerlesik("ord", ([x]) => (typeof x === "string" && [...x].length === 1 ? BigInt(x.codePointAt(0)!) : at("TypeError", `ord() expected a character, but string of length ${typeof x === "string" ? [...x].length : 0} found`, "ord tek karakter ister."))),
    chr: new Yerlesik("chr", ([x]) => String.fromCodePoint(tam(x))),
    divmod: new Yerlesik("divmod", ([a, b]) => new Demet([ikili("//", a, b), ikili("%", a, b)])),
    pow: new Yerlesik("pow", ([a, b, m]) => (m === undefined ? ikili("**", a, b) : ikili("%", ikili("**", a, b), m))),
    bin: new Yerlesik("bin", ([x]) => `${tam(x) < 0 ? "-" : ""}0b${Math.abs(tam(x)).toString(2)}`), hex: new Yerlesik("hex", ([x]) => `${tam(x) < 0 ? "-" : ""}0x${Math.abs(tam(x)).toString(16)}`), oct: new Yerlesik("oct", ([x]) => `0o${tam(x).toString(8)}`),
    isinstance: new Yerlesik("isinstance", ([x, t]) => { const ust = (y: string, h: string): boolean => y === h || (y === "bool" && h === "int") || (ISTISNALAR.includes(y) && (h === "Exception" || (!!UST[y] && ust(UST[y], h)))); return (t instanceof Demet ? t.o : [t]).some((q) => ust(tipAdi(x), (q as Tip).ad)); }),
    repr: new Yerlesik("repr", ([x]) => repr(x)), id: new Yerlesik("id", ([x]) => BigInt(140_000_000 + ((x instanceof Liste || x instanceof Sozluk || x instanceof Kume ? x.no : 0) * 64))),
    next: new Yerlesik("next", ([x, d]) => (x instanceof Yineleyici ? (x.i < x.o.length ? x.o[x.i++] : d !== undefined ? d : at("StopIteration", "", "Gezilecek öğe kalmadı.")) : at("TypeError", `'${tipAdi(x)}' object is not an iterator`, "next yalnızca yineleyiciyle çalışır."))),
    iter: new Yerlesik("iter", ([x]) => new Yineleyici("iterator", [...gez(x)])),
    ...Object.fromEntries(["int", "float", "str", "bool", "list", "tuple", "set", "dict", "range", "type", ...ISTISNALAR].map((t) => [t, new Tip(t)])),
  };
  const s1 = (ad: string, f: (x: number) => number) => new Yerlesik(ad, ([x]) => { if (!sayiMi(x)) return at("TypeError", `must be real number, not ${tipAdi(x)}`, `${ad} sayı ister.`); const y = f(Number(x)); return Number.isNaN(y) ? at("ValueError", "math domain error", `${ad} bu sayı için tanımlı değil.`) : y; });
  const derinKopya = (v: V): V => { if (v instanceof Liste) return new Liste(v.o.map(derinKopya)); if (v instanceof Demet) return new Demet(v.o.map(derinKopya)); if (v instanceof Sozluk) { const s = new Sozluk(); v.m.forEach(([k, x]) => yaz(s, k, derinKopya(x))); return s; } return v instanceof Kume ? kumeYap([...v.m.values()]) : v; };
  const MODUL: Record<string, Modul> = {
    math: new Modul("math", {
      pi: Math.PI, e: Math.E, inf: Infinity, ...Object.fromEntries((["sqrt", "sin", "cos", "tan", "exp", "log10", "log2"] as const).map((n) => [n, s1(n, Math[n])])),
      log: new Yerlesik("log", ([x, t]) => (Number(x) > 0 ? (t === undefined ? Math.log(Number(x)) : Math.log(Number(x)) / Math.log(Number(t))) : at("ValueError", "math domain error", "Logaritma yalnızca pozitif sayıda tanımlı."))),
      floor: new Yerlesik("floor", ([x]) => BigInt(Math.floor(Number(x)))), ceil: new Yerlesik("ceil", ([x]) => BigInt(Math.ceil(Number(x)))), trunc: new Yerlesik("trunc", ([x]) => BigInt(Math.trunc(Number(x)))),
      fabs: s1("fabs", Math.abs), pow: new Yerlesik("pow", ([a, b]) => Number(a) ** Number(b)), hypot: new Yerlesik("hypot", (a) => Math.hypot(...a.map(Number))), radians: s1("radians", (x) => (x * Math.PI) / 180), degrees: s1("degrees", (x) => (x * 180) / Math.PI),
      factorial: new Yerlesik("factorial", ([n]) => { let f = 1n; for (let i = 2; i <= tam(n); i++) f = sonlu(f * BigInt(i)); return f; }), gcd: new Yerlesik("gcd", ([a, b]) => { let x = BigInt(tam(a)), y = BigInt(tam(b)); while (y) [x, y] = [y, x % y]; return x < 0n ? -x : x; }), isqrt: new Yerlesik("isqrt", ([x]) => BigInt(Math.floor(Math.sqrt(tam(x))))),
    }),
    copy: new Modul("copy", { copy: new Yerlesik("copy", ([x]) => (x instanceof Liste ? new Liste([...x.o]) : x instanceof Sozluk ? kur("dict", [x], {}) : x instanceof Kume ? kur("set", [x], {}) : x)), deepcopy: new Yerlesik("deepcopy", ([x]) => derinKopya(x)) }),
  };

  // ---- Yöntemler ----
  function yontem(o: V, ad: string, a: V[], k: Adli): V {
    const [x, y] = a, yok = () => at("AttributeError", `'${tipAdi(o)}' object has no attribute '${ad}'`, `${tipAdi(o)} türünün ${ad} yöntemi yok.`);
    if (typeof o === "string") {
      const metin = (v: V): string => (typeof v === "string" ? v : at("TypeError", `must be str, not ${tipAdi(v)}`, `${ad} metin ister, ${tipAdi(v)} verildi.`));
      const kirp = (sag: boolean, sol: boolean) => { const kume = x === undefined || x === null ? undefined : [...metin(x)], h = [...o], at_ = (c: string) => (kume ? kume.includes(c) : /\s/.test(c)); let i = 0, j = h.length; if (sol) while (i < j && at_(h[i])) i++; if (sag) while (j > i && at_(h[j - 1])) j--; return h.slice(i, j).join(""); };
      const say = (s: string) => (s ? o.split(s).length - 1 : [...o].length + 1), H = [...o];
      switch (ad) {
        case "upper": return o.toUpperCase();
        case "lower": return o.replace(/İ/g, "i̇").toLowerCase();
        case "title": return o.toLowerCase().replace(/\p{L}+/gu, (w) => w[0].toUpperCase() + w.slice(1));
        case "capitalize": return o ? o[0].toUpperCase() + o.slice(1).toLowerCase() : o;
        case "swapcase": return H.map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())).join("");
        case "strip": return kirp(true, true);
        case "lstrip": return kirp(false, true);
        case "rstrip": return kirp(true, false);
        case "split": { const n = y === undefined ? (k.maxsplit === undefined ? -1 : tam(k.maxsplit)) : tam(y); if (x === undefined || x === null) return new Liste(o.trim() ? o.trim().split(/\s+/) : []); const s = metin(x); if (!s) at("ValueError", "empty separator", "Ayırıcı boş olamaz."); const p = o.split(s); return new Liste(n >= 0 && p.length > n + 1 ? [...p.slice(0, n), p.slice(n).join(s)] : p); }
        case "splitlines": return new Liste(o.replace(/\n$/, "").split("\n"));
        case "join": return gez(x).map((v, i) => (typeof v === "string" ? v : at("TypeError", `sequence item ${i}: expected str instance, ${tipAdi(v)} found`, `join yalnızca metinleri birleştirir; ${i}. öğe ${tipAdi(v)}.`))).join(o);
        case "replace": return a[2] === undefined ? o.replaceAll(metin(x), metin(y)) : o.split(metin(x)).reduce((s, p, i) => s + (i <= tam(a[2]) ? metin(y) : metin(x)) + p);
        case "find": case "rfind": case "index": case "rindex": { const h = o.slice(0, a[2] === undefined ? undefined : tam(a[2])), q = ad.startsWith("r") ? h.lastIndexOf(metin(x)) : h.indexOf(metin(x), y === undefined ? 0 : tam(y)); return q < 0 && ad.endsWith("index") ? at("ValueError", "substring not found", `${repr(x)} metinde yok.`) : BigInt(q < 0 ? -1 : [...o.slice(0, q)].length); }
        case "count": return BigInt(say(metin(x)));
        case "startswith": return (x instanceof Demet ? x.o : [x]).some((q) => o.startsWith(metin(q)));
        case "endswith": return (x instanceof Demet ? x.o : [x]).some((q) => o.endsWith(metin(q)));
        case "isdigit": case "isnumeric": case "isdecimal": return /^\p{Nd}+$/u.test(o);
        case "isalpha": return /^\p{L}+$/u.test(o);
        case "isalnum": return /^[\p{L}\p{Nd}]+$/u.test(o);
        case "isspace": return /^\s+$/.test(o);
        case "isupper": return o !== o.toLowerCase() && o === o.toUpperCase();
        case "islower": return o !== o.toUpperCase() && o === o.toLowerCase();
        case "zfill": return bicimle(o, "").padStart(tam(x), "0").replace(/^(0+)([+-])/, "$2$1");
        case "center": return bicimle(o, `${y === undefined ? " " : metin(y)}^${tam(x)}`);
        case "ljust": return bicimle(o, `${y === undefined ? " " : metin(y)}<${tam(x)}`);
        case "rjust": return bicimle(o, `${y === undefined ? " " : metin(y)}>${tam(x)}`);
        case "format": { let n = 0; return o.replace(/\{\{|\}\}|\{([^{}:]*)(?::([^{}]*))?\}/g, (m, q: string | undefined, b: string | undefined) => { if (m === "{{") return "{"; if (m === "}}") return "}"; const v = q === "" ? a[n++] : /^\d+$/.test(q!) ? a[Number(q)] : k[q!]; if (v === undefined) at("IndexError", "Replacement index out of range for positional args tuple", "format'a yeterince değer verilmedi."); return bicimle(v, b ?? ""); }); }
      }
      return yok();
    }
    if (o instanceof Liste) {
      const l = o.o, bulYer = (v: V) => l.findIndex((q) => esit(q, v));
      switch (ad) {
        case "append": if (a.length !== 1) at("TypeError", `list.append() takes exactly one argument (${a.length} given)`, "append tek öğe ekler."); l.push(x); return null;
        case "extend": l.push(...gez(x)); return null;
        case "insert": { const i = tam(x); l.splice(i < 0 ? Math.max(0, l.length + i) : i, 0, y); return null; }
        case "remove": { const i = bulYer(x); if (i < 0) at("ValueError", "list.remove(x): x not in list", `${repr(x)} listede yok.`); l.splice(i, 1); return null; }
        case "pop": if (!l.length) at("IndexError", "pop from empty list", "Boş listeden öğe çıkarılmaz."); { const i = x === undefined ? l.length - 1 : tam(x) < 0 ? tam(x) + l.length : tam(x); if (i < 0 || i >= l.length) at("IndexError", "pop index out of range", `İndis sınırın dışında: ${repr(x)}.`); return l.splice(i, 1)[0]; }
        case "index": { const i = bulYer(x); return i < 0 ? at("ValueError", `${repr(x)} is not in list`, `${repr(x)} listede yok.`) : BigInt(i); }
        case "count": return BigInt(l.filter((q) => esit(q, x)).length);
        case "sort": o.o = sirala(l, k); return null;
        case "reverse": l.reverse(); return null;
        case "copy": return new Liste([...l]);
        case "clear": l.length = 0; return null;
      }
      return yok();
    }
    if (o instanceof Demet) { if (ad === "count") return BigInt(o.o.filter((q) => esit(q, x)).length); if (ad === "index") { const i = o.o.findIndex((q) => esit(q, x)); return i < 0 ? at("ValueError", "tuple.index(x): x not in tuple", `${repr(x)} demette yok.`) : BigInt(i); } return yok(); }
    if (o instanceof Sozluk) {
      switch (ad) {
        case "get": return o.m.get(anahtar(x))?.[1] ?? (y === undefined ? null : y);
        case "keys": return new Yineleyici("dict_keys", gez(o)); case "values": return new Yineleyici("dict_values", [...o.m.values()].map(([, v]) => v)); case "items": return new Yineleyici("dict_items", [...o.m.values()].map(([q, v]) => new Demet([q, v])));
        case "pop": { const e = o.m.get(anahtar(x)); if (!e) { if (y !== undefined) return y; throw new PyHata(new Istisna("KeyError", [x]), son.satir, `${repr(x)} anahtarı sözlükte yok.`); } o.m.delete(anahtar(x)); return e[1]; }
        case "setdefault": { const e = o.m.get(anahtar(x)); if (e) return e[1]; yaz(o, x, y ?? null); return y ?? null; }
        case "update": if (x instanceof Sozluk) x.m.forEach(([q, v]) => yaz(o, q, v)); for (const [q, v] of Object.entries(k)) yaz(o, q, v); return null;
        case "copy": return kur("dict", [o], {});
        case "clear": o.m.clear(); return null;
      }
      return yok();
    }
    if (o instanceof Kume) {
      switch (ad) {
        case "add": { const q = anahtar(x); if (!o.m.has(q)) o.m.set(q, x); return null; }
        case "discard": o.m.delete(anahtar(x)); return null;
        case "remove": if (!o.m.delete(anahtar(x))) throw new PyHata(new Istisna("KeyError", [x]), son.satir, `${repr(x)} kümede yok.`); return null;
        case "union": return ikili("|", o, kumeYap(gez(x))); case "intersection": return ikili("&", o, kumeYap(gez(x))); case "difference": return ikili("-", o, kumeYap(gez(x))); case "symmetric_difference": return ikili("^", o, kumeYap(gez(x)));
        case "issubset": return altKume(o, kumeYap(gez(x))); case "issuperset": return altKume(kumeYap(gez(x)), o);
        case "update": gez(x).forEach((v) => yontem(o, "add", [v], {})); return null;
        case "copy": return kumeYap([...o.m.values()]); case "clear": o.m.clear(); return null;
      }
      return yok();
    }
    if (typeof o === "number" && ad === "is_integer") return Number.isInteger(o);
    return yok();
  }

  // ---- Komutlar ----
  function blok(l: Komut[], o: Ortam): Sonuc { for (const k of l) { const r = calis(k, o); if (r) return r; } }
  const uyar = (h: PyHata, t: V): boolean => { const ad = (t as Tip).ad; for (let y: string | undefined = h.istisna.tur; y; y = UST[y]) if (y === ad) return true; return ad === "Exception"; };
  function calis(k: Komut, o: Ortam): Sonuc {
    switch (k.t) {
      case "def": son.satir = k.satir; ata({ t: "ad", satir: k.satir, ad: k.ad }, new Fonk(k.ad!, k.par!, k.par!.map((p) => p.ilk && hesapla(p.ilk, o)), k.g!, k.yerel!, o), o); return;
      case "global": return;
      case "nonlocal": { const s = nonlocaller.get(o) ?? new Set(); k.adlar!.forEach((a) => s.add(a)); nonlocaller.set(o, s); return; }
      case "import": {
        son.satir = k.satir;
        for (const [a, b] of k.moduller!) { const m = MODUL[k.modul ?? a] ?? dur(`${k.modul ?? a} modülü bu araçta yok.`), v = k.modul ? (m.d[a] ?? at("ImportError", `cannot import name '${a}' from '${k.modul}'`, `${k.modul} modülünde ${a} bu araçta yok.`)) : m; ata({ t: "ad", satir: k.satir, ad: b }, v, o); }
        return;
      }
      case "pass": adimEkle(k.satir); return;
      case "break": case "continue": adimEkle(k.satir); return k.t;
      case "ifade": adimEkle(k.satir); hesapla(k.e!, o); return;
      case "ata": { adimEkle(k.satir); const v = hesapla(k.e!, o); k.hedef!.forEach((h) => ata(h, v, o)); return; }
      case "artir": {
        adimEkle(k.satir);
        const h = k.hedef![0], a = hesapla(h, o), b = hesapla(k.e!, o);
        // += listeyi yerinde değiştirir
        if (k.op === "+" && a instanceof Liste) { a.o.push(...gez(b)); ata(h, a, o); } else ata(h, ikili(k.op!, a, b), o);
        return;
      }
      case "del": adimEkle(k.satir); for (const h of k.hedef!) { if (h.t === "ad") { if (!o.d.delete(h.ad!)) bul(h.ad!, o); } else if (h.t === "ind") { const c = hesapla(h.a!, o), i = hesapla(h.b!, o); if (c instanceof Liste) c.o.splice(yer(c, i, true), 1); else if (c instanceof Sozluk) yontem(c, "pop", [i], {}); else at("TypeError", `'${tipAdi(c)}' object doesn't support item deletion`, `${tipAdi(c)} değiştirilemez.`); } else if (h.t === "dilim") { const c = hesapla(h.a!, o) as Liste, y = new Set(dilimYerleri(c.o.length, h.l!.map((x) => x && hesapla(x, o)))); c.o = c.o.filter((_, i) => !y.has(i)); } } return;
      case "return": { adimEkle(k.satir); if (o === genel) dur("return yalnızca fonksiyon içinde olur."); return { v: k.e ? hesapla(k.e, o) : null }; }
      case "assert": adimEkle(k.satir); if (!dogru(hesapla(k.e!, o))) throw new PyHata(new Istisna("AssertionError", k.hedef ? [hesapla(k.hedef[0], o)] : []), k.satir, k.hedef ? undefined : "Koşul sağlanmadı."); return;
      case "raise": { adimEkle(k.satir); if (!k.e) throw etkin ?? at("RuntimeError", "No active exception to reraise", "Yeniden fırlatılacak hata yok."); const v = hesapla(k.e, o), h = v instanceof Tip ? kur(v.ad, [], {}) : v; if (!(h instanceof Istisna)) return at("TypeError", "exceptions must derive from BaseException", "raise'den sonra bir hata türü yazılır."); throw new PyHata(h, k.satir); }
      case "if": adimEkle(k.satir, true); return dogru(hesapla(k.e!, o)) ? blok(k.g!, o) : k.d && blok(k.d, o);
      case "while":
        for (;;) { adimEkle(k.satir, true); if (!dogru(hesapla(k.e!, o))) return k.d && blok(k.d, o); const r = blok(k.g!, o); if (r === "break") return; if (r && r !== "continue") return r; }
      case "for": {
        son.satir = k.satir; adimEkle(k.satir, true);
        const c = hesapla(k.e!, o), canli = c instanceof Liste ? c : null, l = canli ? canli.o : gez(c);
        // Liste gezilirken değişirse Python gibi güncel hâline bakılır
        for (let i = 0; i < (canli ? canli.o : l).length; i++) { ata(k.hedef![0], (canli ? canli.o : l)[i], o); const r = blok(k.g!, o); if (r === "break") return; if (r && r !== "continue") return r; adimEkle(k.satir, true); }
        return k.d && blok(k.d, o);
      }
      case "try": {
        let r: Sonuc, bekleyen: unknown;
        try { r = blok(k.g!, o); if (!r && k.d) r = blok(k.d, o); } catch (h) {
          const hh = h instanceof RangeError ? new PyHata(new Istisna("RecursionError", ["maximum recursion depth exceeded"]), son.satir) : h;
          bekleyen = hh;
          if (hh instanceof PyHata) for (const y of k.yakala!) {
            adimEkle(y.satir, true);
            const t = y.tur && hesapla(y.tur, o);
            if (t && !(t instanceof Demet ? t.o : [t]).some((q) => uyar(hh, q))) continue;
            bekleyen = undefined;
            const once = etkin;
            etkin = hh;
            if (y.ad) ata({ t: "ad", satir: y.satir, ad: y.ad }, hh.istisna, o);
            try { r = blok(y.g, o); } catch (h2) { bekleyen = h2; }
            etkin = once;
            if (y.ad) o.d.delete(y.ad);
            break;
          }
        }
        if (k.son) { const s = blok(k.son, o); if (s) return s; }
        if (bekleyen) throw bekleyen;
        return r;
      }
    }
  }
  const r = blok(program, genel);
  if (r) dur(`${typeof r === "string" ? r : "return"} yalnızca ${typeof r === "string" ? "döngü" : "fonksiyon"} içinde olur.`);
  adimEkle(0);
}
