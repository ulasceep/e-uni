import "server-only";
import type { Analiz } from "./asistan";
import { acikDersler, dersHaftaErisimi } from "./dersErisimi";
import { bolumDersleri, haftaSoruSayilari, icerikKimligi, mufredatGetir } from "./depo";
import { kokBul } from "./kokBul";
import onkosulHaritasi from "./onkosullar.json";
import type { Ders } from "./tipler";
import type { Oturum } from "./uyelik";

const ONKOSULLAR = onkosulHaritasi as Record<string, string[]>;

export type KonuDugumu = { dersAdi: string; hafta: number; baslik: string; oran: number | null };
export type EksikKonu = {
  tur: "eksik" | "bilinmiyor";
  kok: KonuDugumu & { konuHref: string; testHref: string | null };
  takilinan: KonuDugumu[]; // bu eksiğin etkilediği zayıf konular
  zincir: KonuDugumu[]; // kökten ilk takılınan konuya
};

/** Zayıf konuların kök eksikleri; en çok konuyu etkileyen üstte. dersId verilirse yalnızca o dersin zayıf konuları incelenir. */
export async function eksikKonular(analiz: Analiz, oturum: Oturum & { profil: { bolumId: string } }, dersId?: string): Promise<EksikKonu[]> {
  const zayiflar = analiz.dersler.filter((d) => !dersId || d.dersId === dersId)
    .flatMap((d) => d.haftalar.filter((h) => h.durum === "zayif").map((h) => `${icerikKimligi(d.dersId)}:${h.hafta}`));
  if (!zayiflar.length) return [];

  const dersler = new Map<string, Ders>();
  const [liste, acik] = await Promise.all([bolumDersleri(oturum.profil.bolumId), acikDersler(oturum)]);
  for (const d of liste) if ((!acik || acik.has(d.id)) && !dersler.has(icerikKimligi(d.id))) dersler.set(icerikKimligi(d.id), d);
  // Öğrencinin çözdüğü ders kaydı önceliklidir (aynı içeriği paylaşan iki ders olabilir)
  const duzeyler = new Map<string, { cozulen: number; oran: number | null }>();
  for (const a of analiz.dersler) {
    const icerik = icerikKimligi(a.dersId);
    for (const h of a.haftalar) duzeyler.set(`${icerik}:${h.hafta}`, { cozulen: h.cozulen, oran: h.oran });
  }
  const ayir = (dugum: string) => { const i = dugum.lastIndexOf(":"); return [dugum.slice(0, i), Number(dugum.slice(i + 1))] as const; };
  const duzey = (dugum: string) => (dersler.has(ayir(dugum)[0]) ? duzeyler.get(dugum) ?? { cozulen: 0, oran: null } : null);
  const bilgi = async (dugum: string): Promise<KonuDugumu> => {
    const [icerik, hafta] = ayir(dugum);
    const baslik = (await mufredatGetir(icerik))?.haftalar.find((h) => h.hafta === hafta)?.baslik ?? `${hafta}. hafta`;
    return { dersAdi: dersler.get(icerik)?.ad ?? "", hafta, baslik, oran: duzeyler.get(dugum)?.oran ?? null };
  };

  const gruplar = new Map<string, { tur: EksikKonu["tur"]; zincir: string[]; hedefler: string[] }>();
  for (const z of zayiflar) {
    const kok = kokBul(z, ONKOSULLAR, duzey);
    if (!kok) continue;
    const g = gruplar.get(kok.zincir[0]);
    if (g) g.hedefler.push(z);
    else gruplar.set(kok.zincir[0], { ...kok, hedefler: [z] });
  }
  const sirali = [...gruplar.entries()].sort(([, a], [, b]) => Number(b.tur === "eksik") - Number(a.tur === "eksik") || b.hedefler.length - a.hedefler.length).slice(0, 4);
  return Promise.all(sirali.map(async ([kok, g]) => {
    const [icerik, hafta] = ayir(kok);
    const d = dersler.get(icerik)!;
    const soruVar = ((await haftaSoruSayilari(d.id)).get(hafta) ?? 0) > 0;
    return {
      tur: g.tur,
      kok: { ...(await bilgi(kok)), konuHref: `/dersler/${d.bolumId}/${d.id}/hafta/${hafta}`, testHref: soruVar ? `/testler?ders=${d.id}&haftalar=${hafta}&zorluk=kolay` : null },
      takilinan: await Promise.all(g.hedefler.map(bilgi)),
      zincir: await Promise.all(g.zincir.map(bilgi)),
    };
  }));
}

/** Haftanın ön koşul konularından öğrencinin açabildikleri ("Takıldım" düğmesi buraya yönlendirir) */
export async function onkosulKonulari(oturum: Oturum & { profil: { bolumId: string } }, ders: Ders, hafta: number): Promise<{ ad: string; href: string }[]> {
  const kendi = icerikKimligi(ders.id);
  const liste = await bolumDersleri(oturum.profil.bolumId);
  const konular = await Promise.all((ONKOSULLAR[`${kendi}:${hafta}`] ?? []).slice(0, 2).map(async (dugum) => {
    const i = dugum.lastIndexOf(":"), icerik = dugum.slice(0, i), h = Number(dugum.slice(i + 1));
    const d = icerik === kendi ? ders : liste.find((x) => icerikKimligi(x.id) === icerik);
    if (!d || !(await dersHaftaErisimi(oturum, d.id, h))) return null;
    const konu = (await mufredatGetir(d.id))?.haftalar.find((x) => x.hafta === h);
    return konu?.not ? { ad: konu.baslik, href: `/dersler/${d.bolumId}/${d.id}/hafta/${h}` } : null;
  }));
  return konular.filter((x) => x !== null);
}
