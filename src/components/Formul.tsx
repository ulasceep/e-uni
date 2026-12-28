import { createElement, Fragment, type ReactNode } from "react";
import { adimliCoz, ayristir, bol, isaretle, KOD_BAS, kodMu, nedenAyir, satirlar, tahtaSatiri, type Adim, type Dugum, type Parca } from "@/lib/formul";
import CanliTahta from "@/components/CanliTahta";
import TahtaSatiri, { adimMi, numaralar, type Satir } from "@/components/TahtaSatiri";

/** Formül düğümlerini tarayıcının kendi matematik dizgisiyle (MathML) çizer; kütüphane ve ham HTML yok. */
const m = (ad: string, ozellik: Record<string, string> | null, ...ic: ReactNode[]) => createElement(ad, ozellik, ...ic);

const CIT = { stretchy: "true", lspace: "0.03em", rspace: "0.03em" };
const BUYUK = "∫∬∭∮∑∏";
const islemMi = (d: Dugum | undefined) => d?.t === "islem" && !BUYUK.includes(d.s);
/** Kendinden önce terim yoksa işaret tekildir (−x), varsa ikili (a − x) */
const bicim = (ds: Dugum[], i: number) => {
  const o = ds[i - 1];
  return !o || (o.t === "islem" && !/[!%]/.test(o.s)) ? "prefix" : "infix";
};

/** Üzerinde çizgi/nokta olan harfler (x̄, ṁ) MathML'de kendiliğinden eğik olmaz; eğik harf koduna çevrilir */
function egik(s: string): string {
  const [c, ...im] = [...s.normalize("NFD")];
  if (!im.length || !/^[A-Za-z]$/.test(c)) return s;
  const k = c.charCodeAt(0);
  return (c === "h" ? "ℎ" : String.fromCodePoint(k >= 97 ? 0x1d44e + k - 97 : 0x1d434 + k - 65)) + im.join("");
}

function dugum(d: Dugum, form = "infix"): ReactNode {
  switch (d.t) {
    case "sayi": return m("mn", null, d.s);
    case "harf": return m("mi", null, egik(d.s));
    case "isim": return m("mi", null, d.s);
    case "yazi": return /^[′″‴⁗]+$/.test(d.s) ? m("mo", { lspace: "0", rspace: "0" }, d.s) : m("mtext", null, d.s);
    case "islem":
      if (BUYUK.includes(d.s)) return m("mo", { movablelimits: "false" }, d.s);
      return m("mo", d.s === "/" ? { form, stretchy: "false", lspace: "0.05em", rspace: "0.05em" } : { form, stretchy: "false" }, d.s === "-" ? "−" : d.s);
    case "grup": return m("mrow", null, m("mo", { ...CIT, form: "prefix" }, d.ac), sira(d.ic), m("mo", { ...CIT, form: "postfix" }, d.kapa));
    case "kesir": return m("mfrac", null, m("mrow", null, sira(d.pay)), m("mrow", null, sira(d.payda)));
    case "kok": return d.derece ? m("mroot", null, m("mrow", null, sira(d.ic)), m("mn", null, d.derece)) : m("msqrt", null, sira(d.ic));
    case "matris":
      return m("mrow", null, m("mo", { ...CIT, form: "prefix" }, d.ac),
        m("mtable", null, ...d.satirlar.map((r) => m("mtr", null, ...r.map((h) => m("mtd", null, sira(h)))))),
        m("mo", { ...CIT, form: "postfix" }, d.kapa));
    case "simge": {
      const altli = (d.taban.t === "islem" && /[∑∏]/.test(d.taban.s)) || (d.taban.t === "isim" && /^(lim|max|min)$/.test(d.taban.s));
      const t = dugum(d.taban), a = d.alt && m("mrow", null, sira(yanYana(d.alt))), u = d.ust && m("mrow", null, sira(yanYana(d.ust)));
      if (a && u) return m(altli ? "munderover" : "msubsup", null, t, a, u);
      return a ? m(altli ? "munder" : "msub", null, t, a) : m(altli ? "mover" : "msup", null, t, u);
    }
  }
}

/** Üs ve alt simgede üst üste kesir okunmayacak kadar küçülür; x²/2 biçiminde yan yana yazılır */
function yanYana(ds: Dugum[]): Dugum[] {
  const sar = (x: Dugum[]): Dugum[] => (x.length > 1 && x.some(islemMi) ? [{ t: "grup", ac: "(", kapa: ")", ic: x }] : x);
  return ds.flatMap((d): Dugum[] => d.t === "kesir" ? [...sar(yanYana(d.pay)), { t: "islem", s: "/" }, ...(d.payda.length > 1 ? [{ t: "grup" as const, ac: "(", kapa: ")", ic: yanYana(d.payda) }] : yanYana(d.payda))]
    : d.t === "grup" ? [{ ...d, ic: yanYana(d.ic) }] : [d]);
}

const adMi = (d: Dugum | undefined): boolean => d?.t === "isim" || (d?.t === "simge" && adMi(d.taban));

function sira(ds: Dugum[], bas = 0, son = ds.length): ReactNode[] {
  return ds.slice(bas, son).map((d, k) => {
    const i = bas + k, o = ds[i - 1];
    const aralik = k > 0 && !islemMi(d) && !islemMi(o) && (d.bosluk || (adMi(o) && d.t !== "grup"));
    return <Fragment key={i}>{aralik && m("mspace", { width: "0.2em" })}{dugum(d, bicim(ds, i))}</Fragment>;
  });
}

/** Bir parçanın ekranda kaplayacağı yaklaşık karakter sayısı (üst üste kesirde uzun olan taraf sayılır) */
const uzunluk = (ds: Dugum[]): number => ds.reduce((n, d) => n + (
  d.t === "grup" ? 2 + uzunluk(d.ic) : d.t === "kesir" ? Math.max(uzunluk(d.pay), uzunluk(d.payda)) : d.t === "kok" ? 1 + uzunluk(d.ic)
    : d.t === "simge" ? uzunluk([d.taban]) + Math.max(uzunluk(d.alt ?? []), uzunluk(d.ust ?? [])) / 1.5
      : d.t === "matris" ? 2 + Math.max(...d.satirlar.map((r) => r.reduce((t, h) => t + uzunluk(h) + 2, 0))) : d.s.length), 0);

/** Formül, işlem işaretlerinden önce satır kırılabilecek parçalar hâlinde çizilir (telefonda taşmasın) */
export function Formul({ s }: { s: string }) {
  const ds = ayristir(s);
  if (!ds) return <>{s}</>;
  const sinir = [0];
  ds.forEach((d, i) => { if (i > 0 && d.bosluk && !(islemMi(ds[i - 1])) && !adMi(ds[i - 1]) && d.t !== "yazi") sinir.push(i); });
  const parcalar = sinir.map((b, k) => (
    <Fragment key={b}>
      {k > 0 && (islemMi(ds[b]) ? <wbr /> : " ")}
      {uzunluk(ds.slice(b, sinir[k + 1])) > 26
        ? <span className="inline-block max-w-full overflow-x-auto overflow-y-hidden align-middle">{m("math", { displaystyle: "true" }, sira(ds, b, sinir[k + 1] ?? ds.length))}</span>
        : m("math", { displaystyle: "true" }, sira(ds, b, sinir[k + 1] ?? ds.length))}
    </Fragment>
  ));
  // Kısa formül (x = 3 m) satır sonunda ikiye bölünmez
  return sinir.length > 1 && uzunluk(ds) <= 14 ? <span className="whitespace-nowrap">{parcalar}</span> : <>{parcalar}</>;
}

/* ---------- Metin içi biçimler ---------- */

function parcalariCiz(parcalar: Parca[], kodlar: string[]): ReactNode[] {
  const cik: ReactNode[] = [];
  let kalin = false, egikYazi = false, n = 0;
  const ekle = (d: ReactNode) => {
    n++;
    cik.push(kalin ? <strong key={n} className="font-bold text-mavi-900">{d}</strong> : egikYazi ? <em key={n}>{d}</em> : <Fragment key={n}>{d}</Fragment>);
  };
  for (const p of parcalar) {
    if (p.t === "formul") { ekle(<Formul s={p.s} />); continue; }
    for (const x of p.s.split(/([\ue000-\uf8ff])/)) {
      if (!x) continue;
      if (x === "\ue000" || x === "\ue001") kalin = x === "\ue000";
      else if (x === "\ue002" || x === "\ue003") egikYazi = x === "\ue002";
      else if (x.length === 1 && x.charCodeAt(0) >= KOD_BAS && x.charCodeAt(0) <= 0xf8ff) ekle(<code className="whitespace-pre-wrap rounded-md bg-mavi-50 px-1.5 py-0.5 font-mono text-[0.9em] text-mavi-800">{kodlar[x.charCodeAt(0) - KOD_BAS]}</code>);
      else ekle(x);
    }
  }
  return cik;
}

/** Tek satırlık metin: kalın, italik, kod ve formüller */
export default function Zengin({ metin }: { metin: string }) {
  const { s, kodlar } = isaretle(nedenAyir(metin).govde);
  return <>{parcalariCiz(kodMu(s) ? [{ t: "yazi", s }] : bol(s), kodlar)}</>;
}

/* ---------- Beyaz tahta ---------- */

function Tahta({ baslik, satirlar: ss, canli }: { baslik?: ReactNode; satirlar: Satir[]; canli?: boolean }) {
  // Açıklamalı en az üç farklı adımı olan çözüm Canlı Tahta olur; sorusu tahtada yazılıysa çözüm kapalı gelir
  if (new Set(ss.flatMap((x) => (adimMi(x) && x.anahtar ? [x.anahtar] : []))).size >= 3)
    return <CanliTahta baslik={baslik} satirlar={ss} kapali={ss[0].tur === "soru"} canli={canli} />;
  const nolar = numaralar(ss);
  return (
    <div className="tahta">
      {baslik && <p className="tahta-baslik">{baslik}</p>}
      {ss.map((x, i) => <TahtaSatiri key={i} x={x} no={nolar[i]} />)}
    </div>
  );
}

const nokta = (s: string) => s.replace(/[.;]\s*(\ue001?)$/, "$1");

function adimSatiri(a: Adim, ilkSoru: boolean, kodlar: string[], neden?: string): Satir {
  // Kalın bırakılmış formül o çözümün sonucudur
  const sonuc = a.tur === "islem" && /^\ue000[^\ue001]*[=≈][^\ue001]*\ue001/.test(a.s);
  return {
    aciklama: neden && <Zengin metin={neden} />,
    anahtar: neden || undefined,
    tur: ilkSoru ? "soru" : a.tur === "islem" ? (sonuc ? "sonuc" : "adim") : a.tur,
    govde: a.tur === "islem" ? satirlar(nokta(a.s)).map((p) => parcalariCiz(p, kodlar)) : [parcalariCiz(bol(a.s), kodlar)],
  };
}

/** Paragraf: işlem zinciri varsa beyaz tahtada adım adım, yoksa normal yazı */
export function AdimliMetin({ metin }: { metin: string }) {
  const { bloklar, kodlar, nedenler } = adimliCoz(metin);
  let n = 0;
  return <>{bloklar.map((b, i) => b.t === "paragraf"
    ? <p key={i} className={i ? "mt-2" : undefined}>{parcalariCiz(kodMu(b.s) ? [{ t: "yazi", s: b.s }] : bol(b.s), kodlar)}</p>
    : <Tahta key={i} baslik={b.baslik && parcalariCiz([{ t: "yazi", s: b.baslik }], kodlar)} satirlar={b.adimlar.map((a, k) => adimSatiri(a, k === 0 && b.adimlar.length > 1 && !!b.baslik?.startsWith("Örnek"), kodlar, a.tur === "islem" ? nedenler[n++] : undefined))} />)}</>;
}

/** Elle yazılan tahta: her satır "açıklama :: formül"; "Soru ::" ve "Sonuç ::" özel satırlardır. canli: ilk soru hazır açılır */
export function ElleTahta({ baslik, satirlar: ss, canli }: { baslik: string; satirlar: string[]; canli?: boolean }) {
  return (
    <Tahta
      canli={canli}
      baslik={baslik && <Zengin metin={baslik} />}
      satirlar={ss.filter((x) => x.trim()).map((x): Satir => {
        const k = x.indexOf("::");
        const ad = k < 0 ? "" : x.slice(0, k).trim(), ham = (k < 0 ? x : x.slice(k + 2)).trim();
        const { s, kodlar } = isaretle(ham);
        const soru = ad === "Soru", sonuc = ad.startsWith("Sonuç");
        return {
          tur: soru ? "soru" : sonuc ? "sonuc" : k < 0 ? "yazi" : "adim",
          // "Sonuç:" yazısı Canlı Tahta'da son adımı ele vermesin; satır zaten renkli
          aciklama: ad && !soru ? <Zengin metin={ad.replace(/^Sonuç:\s*(.)/, (_, h: string) => h.toLocaleUpperCase("tr-TR"))} /> : undefined,
          anahtar: ad && !soru ? ad : undefined,
          govde: ham ? (k < 0 ? [parcalariCiz(bol(s), kodlar)] : tahtaSatiri(s).map((p) => parcalariCiz(p, kodlar))) : [],
        };
      })}
    />
  );
}
