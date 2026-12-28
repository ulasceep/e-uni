import type { Metadata } from "next";
import { sql } from "@/lib/db";
import { hazirBolumIdleri, satisaHazirBolumIdleri, tumBolumler } from "@/lib/depo";
import { satisAyarlari } from "@/lib/satis";
import SatisPaneli from "./SatisPaneli";
import { adminGerekli } from "@/lib/uyelik";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Satış · Yönetim · e-üni", robots: { index: false } };

export default async function SatisSayfasi() {
  await adminGerekli();
  const [bolumler, kismi, hazir, elle, ogrenciler] = await Promise.all([
    tumBolumler(), hazirBolumIdleri().catch(() => new Set<string>()), satisaHazirBolumIdleri().catch(() => new Set<string>()), satisAyarlari(),
    sql()<{ bolum_id: string; n: number }[]>`select bolum_id, count(*)::int as n from profiller group by bolum_id`,
  ]);
  const ogrenci = new Map(ogrenciler.map((x) => [x.bolum_id, x.n]));
  const satirlar = bolumler.map((b) => {
    const ayar = elle.has(b.id) ? (elle.get(b.id) ? "acik" : "kapali") : "otomatik";
    return { id: b.id, ad: b.ad, duzey: b.duzey, icerik: hazir.has(b.id) ? "tam" : kismi.has(b.id) ? "kismi" : "yok", ayar, acik: ayar === "otomatik" ? hazir.has(b.id) : ayar === "acik", ogrenci: ogrenci.get(b.id) ?? 0 } as const;
  });
  return <SatisPaneli satirlar={satirlar} />;
}
