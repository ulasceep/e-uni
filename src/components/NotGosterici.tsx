import type { ReactNode } from "react";
import Ikon from "@/components/Ikon";
import Zengin, { AdimliMetin, ElleTahta } from "@/components/Formul";

/**
 * Ders notlarını (Markdown alt kümesi) güvenli biçimde React öğelerine çevirir; ham HTML kullanılmaz.
 * Desteklenen: # başlıklar, paragraf, **kalın**, *italik*, `kod`, ``` kod bloğu ```, - / 1. listeler,
 * | tablo |, > not kutusu (💡 ipucu, ⚠️ uyarı), --- ayraç, ```tahta (adım adım çözüm), ```sekil (görsel).
 * Formüller kendiliğinden okunur matematiğe, uzun işlem zincirleri beyaz tahtaya çevrilir (lib/formul.ts).
 */

/** ```sekil klasor/ad.svg 600x400 | Alt yazı ⏎ görselin anlattığı (ekran okuyucu için) ⏎ kaynak: Ad | adres ``` · dosyalar public/sekil/not altında */
export function sekilOku(bas: string, govde: string[]) {
  const m = bas.trim().match(/^```sekil\s+(\S+)\s+(\d+)x(\d+)\s*\|\s*(.+)$/);
  if (!m) return null;
  const kaynak = govde.map((s) => s.match(/^kaynak:\s*(.+?)\s*\|\s*(https:\S+)\s*$/)).find(Boolean);
  return { dosya: m[1], en: +m[2], boy: +m[3], yazi: m[4], alt: govde.filter((s) => s.trim() && !s.startsWith("kaynak:")).join(" "), kaynak: kaynak ? { ad: kaynak[1], url: kaynak[2] } : null };
}

/** Çizimin kâğıdı iki temada da beyazdır; çizimler buna göre boyanmış. */
function Sekil({ s }: { s: NonNullable<ReturnType<typeof sekilOku>> }) {
  return (
    <figure className="my-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/sekil/not/${s.dosya}`} width={s.en} height={s.boy} alt={s.alt} loading="lazy" decoding="async" className="h-auto w-full rounded-2xl border border-mavi-100 bg-[#ffffff]" />
      <figcaption className="mt-2 text-sm leading-relaxed text-slate-600">
        {satirIci(s.yazi)}{s.kaynak && <> <a href={s.kaynak.url} target="_blank" rel="noopener noreferrer" className="text-xs underline">{s.kaynak.ad}</a></>}
      </figcaption>
    </figure>
  );
}

let anahtarSayaci = 0;
const k = () => `n${anahtarSayaci++}`;

const satirIci = (metin: string) => <Zengin metin={metin} />;

/** Tablo satırını hücrelere böler; \| kaçışı hücre içinde dikey çizgi olarak kalır */
function hucreler(satir: string): string[] {
  const ic = satir.trim().replace(/^\|/, "").replace(/\|$/, "");
  return ic.split(/(?<!\\)\|/).map((h) => h.trim().replace(/\\\|/g, "|"));
}

const baslikId = (metin: string) =>
  metin.toLocaleLowerCase("tr-TR").replace(/[^a-z0-9çğıöşü]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

export function notBasliklari(md: string): { id: string; metin: string }[] {
  return md
    .split("\n")
    .filter((s) => /^## /.test(s))
    .map((s) => s.slice(3).trim())
    .map((metin) => ({ id: baslikId(metin), metin }));
}

export type NotSayfasi = { md: string; baslik: string; idler: string[] };

/**
 * Notu "sayfa sayfa" okuma için ## başlıklarından böler. Başlıktan önceki giriş ilk bölüme eklenir;
 * çok uzun bölüm ### başlıklarından ikiye-üçe ayrılır (her parça "(devam)" başlığıyla gösterilir).
 */
export function notSayfalari(md: string, enUzun = 6000): NotSayfasi[] {
  const satirlar = md.replace(/\r\n/g, "\n").split("\n");
  const bolumler: { baslik: string; satirlar: string[] }[] = [];
  let giris: string[] = [];
  let kodIcinde = false;
  for (const s of satirlar) {
    if (s.trim().startsWith("```")) kodIcinde = !kodIcinde;
    if (!kodIcinde && /^## /.test(s)) bolumler.push({ baslik: s.slice(3).trim(), satirlar: [s] });
    else if (bolumler.length) bolumler[bolumler.length - 1].satirlar.push(s);
    else giris.push(s);
  }
  // İlk # başlığı sayfada zaten gösteriliyor; geri kalan giriş metni varsa ilk bölüme katılır
  giris = giris.filter((s) => !/^# /.test(s));
  if (!bolumler.length) return [{ md, baslik: "Ders notu", idler: [] }];
  if (giris.some((s) => s.trim())) bolumler[0].satirlar = [...giris, "", ...bolumler[0].satirlar];

  const sayfalar: NotSayfasi[] = [];
  for (const b of bolumler) {
    const id = baslikId(b.baslik);
    const metin = b.satirlar.join("\n");
    if (metin.length <= enUzun) { sayfalar.push({ md: metin, baslik: b.baslik, idler: [id] }); continue; }
    // ### başlıklarında böl, parçaları enUzun'u aşmayacak şekilde birleştir
    const parcalar: string[][] = [[]];
    let kod = false;
    for (const s of b.satirlar) {
      if (s.trim().startsWith("```")) kod = !kod;
      if (!kod && /^### /.test(s) && parcalar[parcalar.length - 1].length) parcalar.push([]);
      parcalar[parcalar.length - 1].push(s);
    }
    let birikim: string[] = [];
    const grup: string[][] = [];
    for (const p of parcalar) {
      if (birikim.length && [...birikim, ...p].join("\n").length > enUzun) { grup.push(birikim); birikim = []; }
      birikim = [...birikim, ...p];
    }
    if (birikim.length) grup.push(birikim);
    grup.forEach((g, i) => sayfalar.push({
      md: i === 0 ? g.join("\n") : [`## ${b.baslik} (devam)`, ...g].join("\n"),
      baslik: i === 0 ? b.baslik : `${b.baslik} (devam)`,
      idler: i === 0 ? [id] : [],
    }));
  }
  return sayfalar;
}

export default function NotGosterici({ md, ilkBaslikGizle = true }: { md: string; ilkBaslikGizle?: boolean }) {
  anahtarSayaci = 0;
  const satirlar = md.replace(/\r\n/g, "\n").split("\n");
  const ogeler: ReactNode[] = [];
  let i = 0;
  let tabloNo = 0;
  let ilkH1 = true;
  while (i < satirlar.length) {
    const s = satirlar[i];
    if (!s.trim()) { i++; continue; }

    // Kod bloğu
    if (s.trim().startsWith("```")) {
      const kod: string[] = [];
      const tahta = s.trim().match(/^```tahta\s*(.*)$/);
      i++;
      while (i < satirlar.length && !satirlar[i].trim().startsWith("```")) kod.push(satirlar[i++]);
      i++;
      const sekil = sekilOku(s, kod);
      if (sekil) { ogeler.push(<Sekil key={k()} s={sekil} />); continue; }
      if (tahta) { ogeler.push(<ElleTahta key={k()} baslik={tahta[1]} satirlar={kod} />); continue; }
      ogeler.push(<pre key={k()} tabIndex={0} aria-label="Kod örneği" className="my-4 overflow-x-auto focus-visible:ring-4 focus-visible:ring-mavi-200 outline-none rounded-2xl bg-[#1b3558] px-4 py-3 font-mono text-sm leading-relaxed text-[#f3f9ff]"><code>{kod.join("\n")}</code></pre>);
      continue;
    }
    // Başlıklar
    const b = s.match(/^(#{1,4})\s+(.*)$/);
    if (b) {
      const d = b[1].length;
      const metin = b[2].trim();
      if (d === 1) {
        if (!(ilkBaslikGizle && ilkH1)) ogeler.push(<h2 key={k()} className="baslik mt-8 text-3xl">{satirIci(metin)}</h2>);
        ilkH1 = false;
      } else if (d === 2) ogeler.push(<h2 key={k()} id={baslikId(metin)} className="baslik mt-10 scroll-mt-24 border-t border-mavi-100 pt-8 text-2xl first:mt-0 first:border-0 first:pt-0">{satirIci(metin)}</h2>);
      else ogeler.push(<h3 key={k()} className="mt-6 text-lg font-bold text-mavi-800">{satirIci(metin)}</h3>);
      i++;
      continue;
    }
    // Ayraç
    if (/^-{3,}$/.test(s.trim())) { ogeler.push(<hr key={k()} className="my-8 border-mavi-100" />); i++; continue; }
    // Not kutusu
    if (s.startsWith(">")) {
      const ic: string[] = [];
      while (i < satirlar.length && satirlar[i].startsWith(">")) ic.push(satirlar[i++].replace(/^>\s?/, ""));
      const metin = ic.join(" ").trim();
      const uyari = metin.startsWith("⚠️");
      const ipucu = metin.startsWith("💡");
      const stil = uyari ? "border-seftali-koyu/30 bg-seftali text-seftali-koyu" : ipucu ? "border-nane-koyu/30 bg-nane text-nane-koyu" : "border-mavi-200 bg-mavi-50 text-mavi-800";
      const govde = metin.replace(/^(⚠️|💡)\s*/, "");
      ogeler.push(<div key={k()} className={`my-4 flex gap-2.5 rounded-2xl border-l-4 px-4 py-3 text-[15px] leading-relaxed ${stil}`}>{(uyari || ipucu) && <Ikon ad={uyari ? "uyari" : "ampul"} className="mt-[3px]" />}<span className="text-mavi-900">{satirIci(govde)}</span></div>);
      continue;
    }
    // Tablo
    if (s.trim().startsWith("|") && satirlar[i + 1]?.trim().match(/^\|?\s*:?-{3,}/)) {
      const baslik = hucreler(s);
      i += 2;
      const govde: string[][] = [];
      while (i < satirlar.length && satirlar[i].trim().startsWith("|")) govde.push(hucreler(satirlar[i++]));
      tabloNo++;
      ogeler.push(
        <div key={k()} role="region" aria-label={`Tablo ${tabloNo} (yana kaydırılabilir)`} tabIndex={0} className="my-5 overflow-x-auto rounded-2xl border border-mavi-100 outline-none focus-visible:ring-4 focus-visible:ring-mavi-200">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            <thead className="bg-mavi-50"><tr>{baslik.map((h) => <th key={k()} className="px-4 py-2.5 font-bold text-mavi-800">{satirIci(h)}</th>)}</tr></thead>
            <tbody>{govde.map((r) => <tr key={k()} className="border-t border-mavi-100">{r.map((h) => <td key={k()} className="px-4 py-2.5 align-top text-slate-700">{satirIci(h)}</td>)}</tr>)}</tbody>
          </table>
        </div>,
      );
      continue;
    }
    // Listeler
    if (/^\s*([-*]|\d+\.)\s+/.test(s)) {
      const sirali = /^\s*\d+\./.test(s);
      const baslangic = sirali ? Number(s.trim().match(/^(\d+)/)![1]) : undefined;
      const maddeler: string[] = [];
      for (; i < satirlar.length; i++) {
        if (/^\s*([-*]|\d+\.)\s+/.test(satirlar[i])) maddeler.push(satirlar[i].replace(/^\s*([-*]|\d+\.)\s+/, ""));
        // Girintili satır, uzun olduğu için alta kaydırılmış aynı maddedir
        else if (/^\s+[^\s>|`]/.test(satirlar[i])) maddeler[maddeler.length - 1] += ` ${satirlar[i].trim()}`;
        else break;
      }
      const Liste = sirali ? "ol" : "ul";
      ogeler.push(
        <Liste key={k()} start={baslangic !== 1 ? baslangic : undefined} className={`my-4 space-y-1.5 pl-6 leading-[1.8] text-slate-700 ${sirali ? "list-decimal" : "list-disc"} marker:text-mavi-400`}>
          {maddeler.map((m) => <li key={k()}><AdimliMetin metin={m} /></li>)}
        </Liste>,
      );
      continue;
    }
    // Paragraf (boş satıra kadar)
    const p: string[] = [];
    while (i < satirlar.length && satirlar[i].trim() && !/^(#{1,4}\s|>|```|\s*([-*]|\d+\.)\s|\|)/.test(satirlar[i])) p.push(satirlar[i++].trim());
    if (!p.length) { p.push(s.trim()); i++; }
    // Kısa kesilmiş satır bilinçli alt satırdır (alt alta yazılmış işlemler); diğerleri yalnızca metin kaydırmasıdır
    const metin = p.reduce((o, x, n) => (n === 0 ? x : `${o}${p[n - 1].length + x.split(" ")[0].length < 90 ? "\n" : " "}${x}`), "");
    ogeler.push(<div key={k()} className="my-3 leading-[1.8] text-slate-700"><AdimliMetin metin={metin} /></div>);
  }
  return <div className="max-w-[68ch] text-[17px]">{ogeler}</div>;
}
