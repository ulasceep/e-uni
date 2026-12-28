/**
 * Düz yazılmış formülleri ("dy/(1 + y²) = dx ⇒ …") okunur matematiğe çevirmek için ayrıştırıcı.
 *  - bol():    metni yazı ve formül parçalarına ayırır
 *  - ayristir(): formülü kesir, kök, üs, matris düğümlerine çevirir
 *  - adimlar(): uzun işlem zincirlerini "her satırda bir adım" olacak şekilde böler (beyaz tahta)
 * Kural: anlamı belirsiz yazım (ör. 1/2x, sin x/2) asla kesre çevrilmez, olduğu gibi bırakılır.
 */

export type Dugum = { bosluk?: boolean } & (
  | { t: "sayi" | "harf" | "isim" | "yazi" | "islem"; s: string }
  | { t: "grup"; ac: string; kapa: string; ic: Dugum[] }
  | { t: "kesir"; pay: Dugum[]; payda: Dugum[] }
  | { t: "kok"; derece?: string; ic: Dugum[] }
  | { t: "simge"; taban: Dugum; alt?: Dugum[]; ust?: Dugum[] }
  | { t: "matris"; ac: string; kapa: string; satirlar: Dugum[][][] }
);

const UST: Record<string, string> = {};
const ALT: Record<string, string> = {};
const eslestir = (h: Record<string, string>, a: string, b: string) => { const y = [...b]; [...a].forEach((c, i) => { h[c] = y[i]; }); };
eslestir(UST, "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿⁱᵀᵗᵏᶜᵇᵖᵐᴸᵃᵈᴰᴿᵉᵘᵍᵛᴬˣʸᶻʳˢʰʲʷˡᶠᐟ", "0123456789+−=()niTtkcbpmLadDReugvAxyzrshjwlf/");
eslestir(ALT, "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₙₖᵢⱼₐₑₒₓₛₘₚₜᵣᵤᵥᵦᵧₗₕ", "0123456789+−=()nkijaeoxsmptruvβγlh");

const FONK = new Set(["sin", "cos", "tan", "cot", "sec", "csc", "arcsin", "arccos", "arctan", "sinh", "cosh", "tanh", "ln", "log", "exp", "lim", "max", "min", "det", "dim", "rank", "sgn", "mod", "Var", "Cov", "div", "rot", "grad"]);
const KISA_SOZCUK = new Set(["ve", "da", "de", "ki", "mi", "mı", "mu", "mü", "ne", "bu", "şu", "en", "iç", "üç", "on", "az", "ya", "su", "ay", "ön", "iş", "üs", "if", "or", "is", "of", "to", "in", "Bu", "Şu", "Ve", "En", "İç", "Üç", "On", "Az", "Ya", "Su", "Ön", "İş", "Üs", "Ek", "ek", "uç", "Uç", "et", "et", "at", "ip", "İp", "ağ", "Ağ", "eş", "Eş", "ad", "Ad", "vb", "vs", "yy", "Dr", "ör", "Ör", "No", "no", "al", "ol", "aç", "üs"]);
const DIK = new Set(["Re", "Pr", "Nu", "Ma", "Fr", "We", "pH", "pK", "Kb", "Na", "Cl", "Ca", "Mg", "Fe", "Cu", "Zn", "Al", "Si", "FS", "BC"]);
const BIRIM = "(?:kg|mg|µg|μg|g|km|cm|mm|nm|µm|μm|m|ms|µs|μs|ns|s|dk|sa|h|kN|MN|N|kPa|MPa|GPa|Pa|atm|bar|kJ|MJ|J|kcal|cal|kW|MW|mW|W|kV|mV|V|mA|µA|μA|A|kΩ|MΩ|Ω|µF|μF|nF|pF|F|mH|H|kHz|MHz|GHz|Hz|T|Wb|C|K|°C|°F|L|mL|dL|mol|mmol|rad|eV|bit|B|KB|MB|GB|kbit)";
const BIRIM_US = "[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]*";
const BIRIM_IFADE = new RegExp(`^${BIRIM}${BIRIM_US}(?:[·/]\\(?${BIRIM}${BIRIM_US}(?:·${BIRIM}${BIRIM_US})*\\)?)*(?![\\p{L}\\d(_^₀-₉ₐ-ₜ])`, "u");
const ELEMENT = "(?:Na|Cl|Ca|Mg|Fe|Cu|Zn|Al|Si|Mn|Ag|Br|Li|Cr|Ni|Pb|Ba|H|C|N|O|F|P|S|K|I)";
const KIMYA = new RegExp(`^\\d*(?:\\(?${ELEMENT}\\)?[₀-₉]*)+[⁰-⁹]*[⁺⁻]?$`);

export const ILISKI = "=≈≠≤≥<>≡⇒⟹⇔≅∝∼→↔∈≪≫⊂⊆";
const GUCLU = /[=≈≠≤≥<>≡⇔≅∝≪≫]/;
const ISLEM = `${ILISKI}~+−-–·×÷*±∓∘⊕∧∨∩∪∉∖⊥∥:,;/!%…⌊⌋⌈⌉∣`;
const BUYUK = "∫∬∭∮Σ∑∏Π";
const ACLAR = "([{⟨⌊⌈", KAPALAR = ")]}⟩⌋⌉";
const BIRLESEN = /[\u0300-\u036f\u20d7]/;
const EK = /^['’](?:[dt][ea]ki|l[iıuü]|n?[iıuü]n|y?[iıuü]|n[iıuü]|y?[ea]|n[ea]|n?[dt][ea]n?|[dt][iıuü]r|l[iıuü]k?|y?l[ea]|s[iıuü]|ler|lar|leri|ları|ünü|unu|ini|ını|ine|ına|üne|una|inde|ında|ki|inci|ıncı|uncu|üncü|si|sı)(?!\p{L})/u;

const harfMi = (c: string | undefined) => !!c && (c === "∂" || /\p{L}/u.test(c)) && !(c in UST) && !(c in ALT) && !BUYUK.includes(c);
const yunanMi = (c: string) => /[\u0370-\u03ff]/.test(c);

/** Kod parçası mı? Program metnine formül kuralları uygulanmaz. */
export function kodMu(m: string): boolean {
  return /[+]{2}|--|==|!=|<=|>=|&&|\|\||->|\*\*\s*\d|::|\bprintf|\bscanf|print\(|\bint\b|\bfor\b|\bwhile\b|\bdef\b|\bmalloc|\breturn\b|\bNone\b|\bTrue\b|\bFalse\b|\bNULL\b|%[dfsc]\b|\{\s*\w+[^}]*;|\w\[\w+\]|"[^"]*"\s*\+|\w\(\)|[+\-*/%]=|\/\/|#include|\w+\.\w+\(/.test(m);
}

/* ---------- Ayrıştırma ---------- */

function kapananiBul(s: string, i: number): number {
  let d = 0;
  for (let j = i; j < s.length; j++) {
    if (ACLAR.includes(s[j])) d++;
    else if (KAPALAR.includes(s[j]) && --d === 0) return j;
  }
  return -1;
}

class Hata extends Error {}

/** Harf dizisini değişken, fonksiyon ya da sözcük düğümlerine böler */
function harfler(k: string): Dugum[] {
  const birim = [...k].reduce<string[]>((a, c) => { if (BIRLESEN.test(c) && a.length) a[a.length - 1] += c; else a.push(c); return a; }, []);
  if (birim.length === 1) return [{ t: "harf", s: k }];
  if (FONK.has(k)) return [{ t: "isim", s: k }];
  if (DIK.has(k)) return [{ t: "yazi", s: k }];
  const ayri = birim.length === 2 || /^\p{L}?d\p{L}$/u.test(k) || (birim.some((c) => yunanMi(c) || c === "∂") && birim.length <= 5) || /^(xyz|abc|mgh|nRT|mRT|rst|uvw)$/.test(k);
  return ayri ? birim.map((s) => ({ t: "harf", s })) : [{ t: "yazi", s: k }];
}

function altUst(s: string, i: number, tablo: Record<string, string>): [string, number] {
  let m = "";
  while (i < s.length && s[i] in tablo) m += tablo[s[i++]];
  if (/^[+−]$/.test(m) && s[i] === "∞") m += s[i++]; // ∫₋∞
  return [m, i];
}

/** ^ ya da _ işaretinden sonraki parçayı okur */
function isaretli(s: string, i: number, alt: boolean): [Dugum[], number] {
  if (s[i] === "{" || s[i] === "(") {
    const j = kapananiBul(s, i);
    if (j < 0) throw new Hata();
    return [diz(s.slice(i + 1, j)), j + 1];
  }
  if (alt) {
    // R_uT: küçük harfli alt simgeden sonra gelen büyük harf ayrı bir değişkendir
    const m = s.slice(i).match(/^[a-z]{1,2}(?=[A-Z](?![\p{L}\d]))|^[\p{L}\d]+/u)?.[0];
    if (!m) throw new Hata();
    return [/^\d+$/.test(m) ? [{ t: "sayi", s: m }] : [...m].length === 1 ? [{ t: "harf", s: m }] : [{ t: "yazi", s: m }], i + m.length];
  }
  const m = s.slice(i).match(/^[+−-]?(?:\d+(?:[.,]\d+)?|\p{L}|∞|\*)/u)?.[0];
  if (!m) throw new Hata();
  return [diz(m), i + m.length];
}

function matris(ac: string, ic: string, kapa: string): Dugum | null {
  let satirlar: string[][];
  if (ac === "[" && ic.includes(";")) {
    satirlar = ic.split(";").map((r) => r.trim().replace(/(sin|cos|tan|ln)\s+/g, "$1\u2009").split(/ +/));
  } else if (ac === "[" && /^\s*\[[^[\]]*\](\s*,\s*\[[^[\]]*\])+\s*$/.test(ic)) {
    satirlar = [...ic.matchAll(/\[([^[\]]*)\]/g)].map((m) => m[1].split(/\s*,\s+|\s*;\s*/));
  } else return null;
  if (satirlar.length < 2 || satirlar.some((r) => r.length !== satirlar[0].length || r.some((h) => !h || /^[+−=·]$/.test(h)))) return null;
  return { t: "matris", ac, kapa, satirlar: satirlar.map((r) => r.map((h) => (h === "|" ? [{ t: "islem", s: "|" }] : diz(h.replace(/\u2009/g, " "))))) };
}

/** Bir "atom" okur: sayı, harfler, parantez grubu, kök... ve ona yapışık üs/alt simgeler */
function atomlar(s: string, i: number, onceki: Dugum | undefined, bosluk: boolean): [Dugum[], number] {
  const c = s[i];
  let d: Dugum[];
  const birim = bosluk && onceki?.t === "sayi" ? s.slice(i).match(BIRIM_IFADE)?.[0] : undefined;
  if (birim) return [[{ t: "yazi", s: birim }], i + birim.length];
  if (/\d/.test(c)) {
    const m = s.slice(i).match(/^\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?!\d)(?:,\d+)?|^\d+(?:[.,]\d+)*/)![0]; // 41 800 tek sayıdır
    d = [{ t: "sayi", s: m }]; i += m.length;
  } else if (BUYUK.includes(c) && !(c === "Π" && s[i + 1] === " ")) {
    d = [{ t: "islem", s: c === "Σ" ? "∑" : c === "Π" ? "∏" : c }]; i++;
  } else if (harfMi(c)) {
    let j = i + 1;
    while (j < s.length && (harfMi(s[j]) || BIRLESEN.test(s[j]))) j++;
    const kimya = s.slice(i).match(/^[A-Za-z()₀-₉]+[⁰-⁹]*[⁺⁻]?/)?.[0];
    if (kimya && kimyaMi(kimya)) return [[{ t: "yazi", s: kimya }], i + kimya.length];
    d = harfler(s.slice(i, j)); i = j;
  } else if (c === "√" || c === "∛") {
    const derece = c === "∛" ? "3" : undefined;
    i++;
    if (s[i] === "(" || s[i] === "{") {
      const j = kapananiBul(s, i);
      if (j < 0) throw new Hata();
      d = [{ t: "kok", derece, ic: diz(s.slice(i + 1, j)) }]; i = j + 1;
    } else {
      const m = s.slice(i).match(/^(?:\d+(?:[.,]\d+)?|(?:Re|\p{L})(?:_\p{L}(?!\p{L})|[₀-₉ₙₖᵢⱼₓ]*))/u)?.[0];
      // √2x gibi belirsiz yazımda kökün nereye kadar uzandığı tahmin edilmez
      if (!m || harfMi(s[i + m.length]) || s[i + m.length] === "(") { d = [{ t: "islem", s: c }]; }
      else { d = [{ t: "kok", derece, ic: diz(m) }]; i += m.length; }
    }
  } else if (c === "|" || c === "‖") {
    let j = i + 1, dd = 0;
    for (; j < s.length; j++) {
      if (ACLAR.includes(s[j])) dd++;
      else if (KAPALAR.includes(s[j])) { if (dd-- === 0) { j = s.length; break; } }
      else if (s[j] === c && dd === 0) break;
    }
    const ic = j < s.length ? s.slice(i + 1, j) : "";
    if (ic.trim() && !/^\s|\s$/.test(ic)) { d = [{ t: "grup", ac: c, kapa: c, ic: diz(ic) }]; i = j + 1; }
    else return [[{ t: "islem", s: c }], i + 1];
  } else if (ACLAR.includes(c)) {
    const j = kapananiBul(s, i);
    if (j < 0) throw new Hata();
    const ic = s.slice(i + 1, j);
    d = [matris(c, ic, s[j]) ?? { t: "grup", ac: c, kapa: s[j], ic: diz(ic) }]; i = j + 1;
  } else if (KAPALAR.includes(c)) throw new Hata();
  else if (ISLEM.includes(c)) return [[{ t: "islem", s: c }], i + 1];
  else { d = [{ t: "yazi", s: c }]; i++; }

  // Yapışık üs ve alt simgeler
  let alt: Dugum[] | undefined, ust: Dugum[] | undefined;
  for (;;) {
    const h = s[i];
    if (h === undefined) break;
    if (h in ALT && !alt) {
      const [m, j] = altUst(s, i, ALT);
      const izentropik = /^[Thvu]$/.test(s[i - 1] ?? "") && m === "2" && s[j] === "s" && !harfMi(s[j + 1]); // T₂s
      alt = izentropik ? [{ t: "yazi", s: "2s" }] : diz(m); i = izentropik ? j + 1 : j;
    }
    else if (h in UST) { const [m, j] = altUst(s, i, UST); ust = [...(ust ?? []), ...diz(m)]; i = j; }
    else if (/['′″‴⁗]/.test(h) && !EK.test(s.slice(i))) { ust = [...(ust ?? []), { t: "yazi", s: h === "'" ? "′" : h }]; i++; }
    else if (h === "^") { const [m, j] = isaretli(s, i + 1, false); ust = [...(ust ?? []), ...m]; i = j; }
    else if (h === "_") { const [m, j] = isaretli(s, i + 1, true); alt = alt ? [...alt, { t: "islem", s: "," }, ...m] : m; i = j; }
    else break;
  }
  if (alt || ust) d = [...d.slice(0, -1), { t: "simge", taban: d[d.length - 1], alt, ust }];
  return [d, i];
}

function kimyaMi(k: string): boolean {
  if (!KIMYA.test(k)) return false;
  const e = new Set(k.match(new RegExp(ELEMENT, "g")));
  return /[⁺⁻]$/.test(k) || (e.size >= 2 && /[₂-₉]/.test(k));
}

const fonkMu = (d: Dugum | undefined): boolean => d?.t === "isim" || (d?.t === "simge" && fonkMu(d.taban));
const islemMi = (d: Dugum | undefined) => d?.t === "islem" && !BUYUK.includes(d.s);
const soy = (d: Dugum[]): Dugum[] => (d.length === 1 && d[0].t === "grup" && d[0].ac === "(" && d[0].kapa === ")" ? d[0].ic : d);

/** Paydayı olduğu gibi almak güvenli mi? (1/2x ya da 1/x(x+1) gibi yazımlar belirsizdir) */
function paydaNet(p: Dugum[]): boolean {
  if (p.length === 1) return true;
  const [a, b] = p;
  if (a.t === "harf" && (a.s === "d" || a.s === "∂")) return p.length === 2 || (p.length === 4 && p[2].t === "harf" && p[2].s === a.s);
  if (p.length === 2 && fonkMu(a) && b.t === "grup") return true;
  const ad = a.t === "simge" ? a.taban : a;
  return p.length === 2 && b.t === "grup" && b.ac === "(" && ad.t === "harf" && /^[fghFGHPNLM]$/.test(ad.s);
}

/** Metni düğüm listesine çevirir; boşlukla ayrılan düğümlerde `bosluk` işaretlenir */
function diz(s: string): Dugum[] {
  const cik: Dugum[] = [];
  let i = 0, bosluk = false;
  while (i < s.length) {
    if (/\s/.test(s[i])) { bosluk = true; i++; continue; }
    if (s[i] === "/") {
      // Pay: bölü işaretine yapışık atomlar
      let bas = cik.length;
      while (bas > 0 && !islemMi(cik[bas - 1])) { bas--; if (cik[bas].bosluk) break; }
      // 5·3/2 gibi çarpımlarda yalnızca son çarpan pay olur; değer değişmez
      const pay = cik.slice(bas);
      const ikiYan = bosluk && s[i + 1] === " " && pay[0]?.t !== "yazi"; // "W / F"
      const aralikli = !ikiYan && (bosluk || /\s/.test(s[i + 1] ?? " "));
      const oncekiFonk = pay.length > 0 && !!pay[0].bosluk && fonkMu(cik[bas - 1]);
      const icFonk = pay.some((d, k) => fonkMu(d) && pay[k + 1]?.t !== "grup");
      const zincir = cik[bas - 1]?.t === "islem" && (cik[bas - 1] as { s: string }).s === "/";
      let j = i + (ikiYan ? 2 : 1);
      const payda: Dugum[] = [];
      let hazir = pay.length > 0 && !aralikli && !oncekiFonk && !icFonk && !zincir && !pay.some((d) => d.t === "islem");
      if (hazir) {
        if (/[−-]/.test(s[j])) hazir = false;
        while (hazir && j < s.length && !/\s/.test(s[j]) && !ISLEM.includes(s[j]) && !KAPALAR.includes(s[j])) {
          const [d, k] = atomlar(s, j, undefined, false);
          payda.push(...d); j = k;
        }
        // Payda bir fonksiyonla bitip boşlukla sürüyorsa (1/cos x) ya da a/b/c ise dokunma
        const son = payda[payda.length - 1];
        hazir = hazir && payda.length > 0 && !payda.some((d) => d.t === "islem") && !(fonkMu(son)) && s[j] !== "/" && paydaNet(payda) && !(son?.t === "sayi" && /^\s*[×·]\s*10[⁰-⁹⁻¹²³^]/.test(s.slice(j)));
      }
      if (hazir) {
        cik.splice(bas, pay.length, { t: "kesir", pay: soy(pay.map((d, k) => (k ? d : { ...d, bosluk: undefined }))), payda: soy(payda), bosluk: pay[0].bosluk });
        i = j;
      } else { cik.push({ t: "islem", s: "/", bosluk }); i++; }
      bosluk = false;
      continue;
    }
    const [d, j] = atomlar(s, i, cik[cik.length - 1], bosluk);
    // lim (x → 0) f(x): limit noktası "lim"in altına yazılır
    const o = cik[cik.length - 1], g = d[0];
    if (o?.t === "isim" && o.s === "lim" && g.t === "grup" && g.ic.some((x) => x.t === "islem" && x.s === "→")) {
      cik[cik.length - 1] = { t: "simge", taban: { t: "isim", s: "lim" }, alt: g.ic, bosluk: o.bosluk };
      bosluk = false; i = j; continue;
    }
    d[0] = { ...d[0], bosluk: bosluk && cik.length > 0 };
    cik.push(...d);
    bosluk = false; i = j;
  }
  return cik;
}

/** Formülü ayrıştırır; çözülemeyen yazımda null döner (metin olduğu gibi gösterilir) */
export function ayristir(s: string): Dugum[] | null {
  try {
    const d = diz(s);
    return d.length ? d : null;
  } catch (e) {
    if (e instanceof Hata) return null;
    throw e;
  }
}

/* ---------- Metni yazı / formül parçalarına bölme ---------- */

/** Yazı işaretleri: \uE000 kalın başı, \uE001 kalın sonu, \uE002–\uE0FF arası satır içi kod yer tutucusu */
export type Parca = { t: "yazi" | "formul"; s: string };
const OZEL = /[\ue000-\uf8ff]/;

type Tur = "P" | "M" | "N" | "O";
function sozcukTuru(w: string): Tur {
  if (!w) return "P";
  if ([...w].every((c) => ISLEM.includes(c) || c === "|" || c === "√")) return /^[:,;!%–-]+$/.test(w) ? "P" : "O";
  if (!/[\p{L}\d∞()[\]{}∅∂∇∫∬∭∮∑]/u.test(w)) return "P";
  if (kimyaMi(w)) return "N";
  if (new RegExp(BIRIM_IFADE.source.replace("(?!", "$(?!"), "u").test(w)) return "N";
  // Üs/alt simge içerikleri sözcük sayılmaz
  const g = w.replace(/[_^]\{[^}]*\}|[_^]\([^)]*\)|_[\p{L}\d]+|\^[+−-]?[\p{L}\d]/gu, " ");
  let kisa = "";
  for (const c of g) kisa += harfMi(c) || BIRLESEN.test(c) ? c : " ";
  for (const k of kisa.split(/\s+/).filter(Boolean)) {
    const n = [...k.normalize("NFC")].length;
    if (n === 1 || FONK.has(k) || DIK.has(k)) continue;
    if (KISA_SOZCUK.has(k)) return "P";
    if (/[çğıöşüÇĞİÖŞÜ]/.test(k)) return "P";
    if (n === 2 || /^\p{L}?d\p{L}$/u.test(k) || ([...k].some((c) => yunanMi(c) || c === "∂") && n <= 5) || /^(xyz|abc|mgh|nRT|mRT|rst|uvw|[A-Z]{3,4})$/.test(k)) continue;
    return "P";
  }
  return /^\d+([.,]\d+)*%?$/.test(w) || /^\p{L}$/u.test(w) ? "N" : "M";
}

/** İçinde sözcük, ilişki ya da noktalı virgül geçen "açıklama" parantezlerinin yerleri: bunlar formül parantezi değildir */
function yaziParantezleri(s: string): Set<number> {
  const y = new Set<number>(), yigin: number[] = [];
  for (let i = 0; i < s.length; i++) {
    if (ACLAR.includes(s[i])) yigin.push(i);
    else if (KAPALAR.includes(s[i])) {
      const a = yigin.pop();
      if (a === undefined) { y.add(i); continue; }
      const ic = s.slice(a + 1, i);
      const yapisik = a > 0 && !/[\s([\ue000]/.test(s[a - 1]);
      const sonra = /[⁰¹²³⁴-⁹₀-₉^_/'′]/.test(s[i + 1] ?? "");
      const sozcuklu = OZEL.test(ic) || ic.split(/[\s(),;]+/).some((w) => w && sozcukTuru(w.replace(/^[[{|]+|[\]}|.:]+$/g, "")) === "P" && /\p{L}/u.test(w) && !/[_^]/.test(s[a - 1] ?? ""));
      if (sozcuklu && !/[_^]/.test(s[a - 1] ?? "")) { y.add(a); y.add(i); }
      else if (s[a] === "(" && !yapisik && !sonra && (GUCLU.test(ic) || ic.includes(";"))) { y.add(a); y.add(i); }
    }
  }
  yigin.forEach((i) => y.add(i));
  return y;
}

export function bol(metin: string): Parca[] {
  if (!metin) return [];
  const yp = yaziParantezleri(metin);
  // Boşluklara göre sözcükler (formül parantezinin içindeki boşluklar bölmez)
  const soz: { a: number; b: number }[] = [];
  let d = 0, bas = -1;
  const bitir = (i: number) => { if (bas >= 0) soz.push({ a: bas, b: i }); bas = -1; };
  for (let i = 0; i < metin.length; i++) {
    const c = metin[i];
    if (OZEL.test(c) || yp.has(i)) { bitir(i); soz.push({ a: i, b: i + 1 }); continue; }
    if (ACLAR.includes(c)) d++;
    if (KAPALAR.includes(c)) d--;
    if (/\s/.test(c) && d === 0) { bitir(i); continue; }
    if (bas < 0) bas = i;
  }
  bitir(metin.length);

  const cik: Parca[] = [];
  let son = 0;
  const ekle = (t: Parca["t"], s: string) => {
    if (!s) return;
    const o = cik[cik.length - 1];
    if (o && o.t === "yazi" && t === "yazi") o.s += s; else cik.push({ t, s });
  };
  let kosu: { a: number; b: number; tur: Tur }[] = [];
  const bosalt = () => {
    // Uçlardaki işleçler ve ilişkisiz sayılar formüle katılmaz
    // Sonucu kalın yazılmış eşitlikte ("θ ≈ **17°**") ilişki işareti formülde kalır
    const kalinaBagli = kosu.length > 1 && /[=≈]$/.test(metin.slice(0, kosu[kosu.length - 1].b)) && /^\s*\ue000/.test(metin.slice(kosu[kosu.length - 1].b));
    while (!kalinaBagli && kosu.length && kosu[kosu.length - 1].tur === "O") kosu.pop();
    while (kosu.length && kosu[0].tur === "O") kosu.shift();
    if (!kosu.length) return;
    const a = kosu[0].a, b = kosu[kosu.length - 1].b;
    const f = metin.slice(a, b);
    const terim = kosu.filter((k) => k.tur !== "O").length;
    const iliskili = GUCLU.test(f) && (terim >= 2 || /[^\s=≈≠≤≥<>≡]\s*[=≈≠≤≥<>≡]\s*[^\s=≈≠≤≥<>≡]/.test(f));
    const guclu = kalinaBagli || (/\d/.test(f) && /[=≈]\s*\ue000\s*$/.test(metin.slice(0, a))) || /^\[[^\]]*;[^\]]*\]$/.test(f) || kosu.some((k) => k.tur === "M" && /(?:^|[^\p{L}])\p{L}_[\p{L}\d{(]|\^|√[\d(\p{L}]|[∫∬∮∂∑]|(?:^|[^\p{L}])d\p{L}\/d\p{L}|\)\/|\/\(|[²³⁴ⁿ]\/|\d\/\p{L}(?!\p{L})/u.test(metin.slice(k.a, k.b)));
    if ((iliskili || guclu) && ayristir(f)) { ekle("yazi", metin.slice(son, a)); ekle("formul", f); son = b; }
    kosu = [];
  };
  for (const w of soz) {
    let { a, b } = w;
    const c = metin[a];
    if (b - a === 1 && (OZEL.test(c) || yp.has(a))) { bosalt(); kosu = []; continue; }
    // Sondaki noktalama yazıya aittir ve formülü bitirir
    let bitis = false;
    while (b > a && /[.,;:?]/.test(metin[b - 1])) { b--; bitis = true; }
    while (b > a && metin[a] === "\"") a++;
    let govde = metin.slice(a, b);
    const ek = [...govde.matchAll(/['’]/g)].find((m) => EK.test(govde.slice(m.index)));
    if (ek) { b = a + ek.index!; govde = metin.slice(a, b); bitis = true; }
    // "ad − bc" gibi işlemde kısa sözcük sayılan harfler değişkendir
    const carpan = /^(ad|ay|az|at|al)$/.test(govde) && (/^\s*[−+=≠·]/.test(metin.slice(b)) || /[−+=·]\s*$/.test(metin.slice(0, a)));
    const tur = carpan ? "M" : !kosu.length && /^\([a-hi]\)$/.test(govde) ? "P" : sozcukTuru(govde);
    if (tur === "P") { bosalt(); continue; }
    kosu.push({ a, b, tur });
    if (bitis) bosalt();
  }
  bosalt();
  ekle("yazi", metin.slice(son));
  return cik;
}

/* ---------- Beyaz tahta: işlem zincirini adımlara bölme ---------- */

export type Adim = { s: string; ok: boolean; tur: "islem" | "yazi" | "puan" };
export type Blok = { t: "paragraf"; s: string } | { t: "tahta"; baslik?: string; adimlar: Adim[]; ornek: boolean };

const KISALTMA = /(?:^|[\s(])(?:örn|ör|vb|vs|bkz|yy|dr|s\.d|sd|no|prof|yak|maks|min|\p{L})\.$/iu;

function sozcukSayisi(p: Parca[]) {
  return p.filter((x) => x.t === "yazi").flatMap((x) => x.s.split(/[^\p{L}']+/u)).filter((w) => [...w].length > 1).length;
}

/** Kalın yazı adım sınırında bölündüyse iki tarafta da kapatıp açar */
function kalinDengele(p: string[]): string[] {
  let acik = false;
  return p.map((s) => {
    let m = acik ? "\ue000" + s : s;
    for (const c of s) { if (c === "\ue000") acik = true; if (c === "\ue001") acik = false; }
    if (acik) m += "\ue001";
    return m.replace(/\ue000\s*\ue001/g, "");
  });
}

function parcala(metin: string): Adim[] {
  const ham: { s: string; ok: boolean }[] = [];
  let d = 0, bas = 0, ok = false;
  const puan = metin.search(/(?<=^|\s)\ue000?Puanlama\s*:/);
  const siklar = /(^|[\s\ue000])\(a\)\s/.test(metin);
  const kapat = (i: number, sonrakiOk: boolean, atla: number) => { ham.push({ s: metin.slice(bas, i), ok }); bas = i + atla; ok = sonrakiOk; };
  for (let i = 0; i < metin.length; i++) {
    const c = metin[i];
    if (i === puan && i > bas) kapat(i, false, 0);
    if (puan >= 0 && i >= puan) { if (c === "\n") kapat(i, false, 1); continue; }
    if (siklar && d === 0 && i > bas && /\s/.test(metin[i - 1]) && /^\([a-hi]\)\s/.test(metin.slice(i, i + 4))) kapat(i, false, 0);
    if (ACLAR.includes(c)) d++;
    else if (KAPALAR.includes(c)) d = Math.max(0, d - 1);
    if (d > 0) continue;
    if (c === "⇒" || c === "⟹") { kapat(i, true, 1); continue; }
    if (c === "\n") { kapat(i, false, 1); continue; }
    if (/\s/.test(metin[i + 1] ?? "") && i + 2 < metin.length) {
      const once = metin.slice(bas, i + 1), sonra = metin.slice(i + 1).trimStart();
      const temiz = sonra.replace(/^\ue000/, "");
      if (c === "." || (c === "\ue001" && metin[i - 1] === ".")) {
        const o = once.replace(/\ue001$/, "");
        const yeni = /^[\p{Lu}(∫√|\d−]/u.test(temiz) || bol(temiz.slice(0, 60))[0]?.t === "formul";
        if (yeni && !KISALTMA.test(o) && !(/\d\.$/.test(o) && !/[=≈]/.test(o))) kapat(i + 1, false, 0);
      } else if (c === ";") {
        const a = bol(once), b = bol(sonra.split(/[;.⇒]\s/)[0]);
        if (a.some((x) => x.t === "formul") && b.some((x) => x.t === "formul")) kapat(i + 1, false, 0);
      }
    }
  }
  kapat(metin.length, false, 0);
  const denge = kalinDengele(ham.map((h) => h.s));
  const adim = ham.map((h, i) => ({ s: denge[i].trim(), ok: h.ok })).filter((h) => h.s.replace(/[\ue000\ue001.;\s]/g, "")).map((h): Adim => {
    if (/^\ue000?Puanlama/.test(h.s)) return { ...h, tur: "puan" };
    const p = bol(h.s);
    const iliskili = p.some((x) => x.t === "formul" && (GUCLU.test(x.s) || x.s.length > 12));
    const n = sozcukSayisi(p);
    return { ...h, tur: (iliskili && n <= 6) || (h.ok && n <= 8) ? "islem" : "yazi" };
  });
  // "n tek ⇒ n = 2k + 1": kısa öncül, sonucuyla birlikte tahtada durur
  adim.forEach((x, i) => { if (x.tur === "yazi" && adim[i + 1]?.ok && adim[i + 1].tur === "islem" && sozcukSayisi(bol(x.s)) <= 8) x.tur = "islem"; });
  return adim;
}

/** Paragrafı normal yazı ve beyaz tahta bloklarına ayırır */
export function adimlar(metin: string): Blok[] {
  const tek: Blok[] = [{ t: "paragraf", s: metin }];
  if (!/[=≈≤≥]/.test(metin) || kodMu(metin)) return tek;
  // "Örnek 5 (kısmi kesir):" ya da "Kalın başlık:" tahtanın başlığı olur
  let baslik: string | undefined, govde = metin, ornek = false;
  const e = metin.match(/^\ue000?((?:Örnek|Çözüm|Soru|Uygulama)(?:\s+\d+)?)(\s*\([^)]*\))?\s*[.:]?\ue001?(\s*\([^)=]*\))?\s*[.:]?\s+/u);
  const k = metin.match(/^\ue000([^\ue001=]{3,60}?)[.:]?\ue001\s*:\s+|^\ue000([^\ue001=]{3,60}?)[.:]\ue001\s+/u);
  if (e && /[.:]/.test(e[0])) { baslik = (e[1] + (e[2] ?? e[3] ?? "")).trim(); govde = metin.slice(e[0].length); ornek = true; }
  else if (k && !bol(k[1] ?? k[2]).some((x) => x.t === "formul")) { baslik = k[1] ?? k[2]; govde = metin.slice(k[0].length); }

  const a = parcala(govde);
  const islem = a.filter((x) => x.tur === "islem");
  // Tek satırlık işlem ancak uzun bir zincirse ya da tek başına duran bir formülse tahtaya çıkar
  const uzun = (s: string) => {
    const p = bol(s), n = sozcukSayisi(p);
    return p.some((x) => x.t === "formul" && (x.s.length > 45 || (x.s.length > 24 && (x.s.match(/[=≈]/g)?.length ?? 0) > 1) || (n === 0 && a.length === 1) || (n <= 1 && s.startsWith("\ue000"))));
  };
  if (!islem.length || (islem.length === 1 && !uzun(islem[0].s))) return tek;

  const cik: Blok[] = [];
  if (ornek) {
    // Çözümlü örnek bütünüyle tahtada kalır; sondaki uzun yazılar altına iner
    const son = a.findLastIndex((x) => x.tur !== "yazi");
    cik.push({ t: "tahta", baslik, ornek, adimlar: a.slice(0, son + 1) });
    if (a.length > son + 1) cik.push({ t: "paragraf", s: a.slice(son + 1).map((x) => x.s).join(" ") });
    return cik;
  }
  for (const x of a) {
    const o = cik[cik.length - 1];
    if (x.tur === "yazi") {
      if (o?.t === "paragraf") o.s += ` ${x.ok ? "⇒ " : ""}${x.s}`; else cik.push({ t: "paragraf", s: (x.ok ? "⇒ " : "") + x.s });
    } else if (o?.t === "tahta") o.adimlar.push(x);
    else cik.push({ t: "tahta", adimlar: [x], ornek: false });
  }
  // Tek kısa işlemden oluşan tahta yazının içinde kalır
  const bir: Blok[] = [];
  for (const b of cik) {
    const o = bir[bir.length - 1];
    const s = b.t === "paragraf" ? b.s : b.adimlar.length === 1 && b.adimlar[0].tur === "islem" && !uzun(b.adimlar[0].s) ? (b.adimlar[0].ok ? "⇒ " : "") + b.adimlar[0].s : null;
    if (s === null) bir.push(b);
    else if (o?.t === "paragraf") o.s += " " + s;
    else bir.push({ t: "paragraf", s });
  }
  if (!bir.some((b) => b.t === "tahta")) return tek;
  if (baslik) {
    const ilk = bir[0];
    if (ilk.t === "tahta") ilk.baslik = baslik; else ilk.s = `\ue000${baslik}:\ue001 ${ilk.s}`;
  }
  return bir;
}

/** Adımı satırlara böler: uzun eşitlik zinciri (a = b = c) alt alta yazılır */
export function satirlar(s: string): Parca[][] {
  const cik: Parca[][] = [[]];
  for (const p of bol(s)) {
    const yer: number[] = [];
    let d = 0;
    if (p.t === "formul" && p.s.length >= 34) {
      for (let i = 0; i < p.s.length; i++) {
        if (ACLAR.includes(p.s[i])) d++;
        else if (KAPALAR.includes(p.s[i])) d--;
        else if (d === 0 && /[=≈]/.test(p.s[i]) && p.s[i - 1] === " " && p.s[i + 1] === " ") yer.push(i);
      }
    }
    if (yer.length < 2) { cik[cik.length - 1].push(p); continue; }
    cik[cik.length - 1].push({ t: "formul", s: p.s.slice(0, yer[1]).trim() });
    yer.slice(1).forEach((y, k) => cik.push([{ t: "formul", s: p.s.slice(y, yer[k + 2] ?? p.s.length).trim() }]));
  }
  return cik;
}

/** Tahtaya elle yazılan satır: sözcük yoksa bütünü formül sayılır */
export function tahtaSatiri(s: string): Parca[][] {
  const p = bol(s);
  if (p.some((x) => x.t === "formul") || /\p{L}{3,}/u.test(s) || OZEL.test(s) || !ayristir(s)) return satirlar(s);
  return [[{ t: "formul", s }]];
}

/* ---------- Metin işaretleri ve adım nedenleri ---------- */

export const KOD_BAS = 0xe010;
/** `kod`, **kalın** ve *italik* işaretlerini tek karakterlik yer tutuculara çevirir */
export function isaretle(metin: string): { s: string; kodlar: string[] } {
  const kodlar: string[] = [];
  const s = metin
    .replace(/`([^`]+)`/g, (_, k: string) => String.fromCharCode(KOD_BAS + kodlar.push(k) - 1))
    // Kalın yazının içinde *italik* olabilir; boşluğa bitişik yıldız (2 ** 9, a * b) işaret sayılmaz
    .replace(/\*\*(?=\S)((?:[^*]|\*(?!\*)|\*(?=\*\*(?!\*)))+?)(?<=\S)\*\*(?!\*)/g, "\ue000$1\ue001")
    .replace(/(?<![\p{L}\d)\]])\*([^*\s]|[^*\s][^*]*[^*\s])\*(?![\p{L}\d(])/gu, "\ue002$1\ue003");
  return { s, kodlar };
}

/** Metnin sonundaki {{neden: 1. adımın nedeni ¦ 2. adımın nedeni}} bölümünü ayırır (icerik/README.md) */
export function nedenAyir(metin: string): { govde: string; nedenler: string[] } {
  const m = metin.match(/\s*\{\{neden:([^{}]*)\}\}\s*$/);
  return m ? { govde: metin.slice(0, m.index), nedenler: m[1].trim() === "-" ? [] : m[1].split("¦").map((x) => x.trim()) } : { govde: metin, nedenler: [] };
}

/** Metni paragraf/tahta bloklarına böler; neden sayısı adım sayısını tutmazsa (metin sonradan değişmişse) nedenler gösterilmez */
export function adimliCoz(metin: string): { bloklar: Blok[]; kodlar: string[]; nedenler: string[]; adimSayisi: number } {
  const { govde, nedenler } = nedenAyir(metin);
  const { s, kodlar } = isaretle(govde);
  const bloklar = adimlar(s);
  const adimSayisi = bloklar.reduce((n, b) => n + (b.t === "tahta" ? b.adimlar.filter((a) => a.tur === "islem").length : 0), 0);
  return { bloklar, kodlar, nedenler: nedenler.length === adimSayisi ? nedenler : [], adimSayisi };
}
