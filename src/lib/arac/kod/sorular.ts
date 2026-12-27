import type { Adim, Goster, Iz } from "./iz";

/** Kod izleyici görevi. `sor`: değişince sorulacak değişkenler; ayrıca "çıktı", "dönüş" ve "satır" (dallanmada sıradaki satır). */
export type KodGorevi = { metin: string; kod: string; girdi?: string; sor: string[] };
export type Dil = "c" | "py";
/** `satir` sorusu koda dokunarak, ötekiler yazarak cevaplanır */
export type Soru = { tur: "deger" | "satir"; metin: string; cevap: string };

export const yapraklar = (ad: string, g: Goster): [string, string][] => (g.h ? g.h.map(([ek, d]) => [ad + ek, d]) : [[ad, g.y!]]);
const kacir = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Her adım için sorulacak soru (yoksa null): cevap, yorumlayıcının bir sonraki adımından gelir */
export function sorular({ adimlar }: Iz, sor: string[], kod: string): (Soru | null)[] {
  const satirlar = kod.split("\n"), sonDal = new Map<number, number>();
  return adimlar.map((a, i) => {
    const b = adimlar[i + 1];
    if (!b) return null;
    const ust = b.cerceveler.at(-1)!;
    if (sor.includes("dönüş") && ust.donus !== undefined) return { tur: "deger", metin: `${ust.ad} ne döndürür?`, cevap: ust.donus };
    if (sor.includes("çıktı") && b.cikti !== a.cikti && b.cikti.slice(a.cikti.length).trim()) return { tur: "deger", metin: "Bu satır ekrana ne yazar?", cevap: b.cikti.slice(a.cikti.length).trim() };
    const d = degisen(a, b, sor, satirlar[a.satir - 1] ?? "");
    if (d) return { tur: "deger", metin: `Şimdi ${d[0]} ${d[1].startsWith("→") ? "neyi gösterir" : `${/^-?[\d.]+$/.test(d[1]) ? "kaç" : "ne"} olur`}?`, cevap: d[1].replace("→ ", "") };
    if (sor.includes("satır") && a.dal && b.satir && b.satir !== a.satir && b.cerceveler.length === a.cerceveler.length && sonDal.get(a.satir) !== b.satir) { sonDal.set(a.satir, b.satir); return { tur: "satir", metin: "Sıradaki satır hangisi? Koda dokun.", cevap: String(b.satir) }; }
    return null;
  });
}

function degisen(a: Adim, b: Adim, sor: string[], satir: string): [string, string] | undefined {
  for (const ad of sor) for (const c of b.cerceveler) {
    const once = a.cerceveler.find((x) => x.no === c.no), g = c.d.find(([x]) => x === ad);
    if (!once || !g) continue;
    const e = once.d.find(([x]) => x === ad), eski = new Map(e ? yapraklar(ad, e[1]) : []);
    const fark = yapraklar(ad, g[1]).filter(([k, v]) => eski.get(k) !== v && v !== "?");
    if (!fark.length || fark.length > 6) continue;
    const [yer, v] = fark.at(-1)!, sol = `(^|[^\\w])${kacir(ad)}(\\[[^\\]]*\\])*\\s*=\\s*`;
    // Cevap satırda yazıyorsa ya da az önce dönen değerse sorulmaz
    if ((fark.length === 1 && new RegExp(`${sol}${kacir(v.replace(/["']/g, '"'))}\\s*([;,)#]|$)`).test(satir.replace(/["']/g, '"'))) || (new RegExp(`${sol}[[{("]`).test(satir) && !/ for (?!_ )|[)}] *[&-]/.test(satir)) || a.cerceveler.at(-1)!.donus === v) continue;
    return [yer, v];
  }
}

const sade = (s: string) => s.replace(/["'“”‘’\s&→]/g, "").replace(/^\+/, "").toLocaleLowerCase("tr");
const sayi = (s: string) => (/^-?\d+([.,]\d+)?$/.test(s) ? Number(s.replace(",", ".")) : NaN);
/** Tırnak, boşluk ve 3 / 3.0 farkı yanlış saydırmaz */
export const dogruMu = (girilen: string, cevap: string) => { const a = sade(girilen), b = sade(cevap); return a !== "" && (a === b || sayi(a) === sayi(b)); };
