import type { Metadata } from "next";
import { tumBolumler } from "@/lib/depo";
import { tumIstekler } from "@/lib/icerikIstek";
import IstekListesi from "./IstekListesi";
import { adminGerekli } from "@/lib/uyelik";

export const metadata: Metadata = { title: "İstekler · Yönetim · e-üni", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function IsteklerSayfasi() {
  await adminGerekli();
  const [istekler, bolumler] = await Promise.all([tumIstekler(), tumBolumler()]);
  const bolumAdi = new Map(bolumler.map((b) => [b.id, b.ad]));
  const satirlar = istekler.map((i) => ({
    id: i.id, tur: i.tur, dersAdi: i.dersAdi, hafta: i.hafta, durum: i.durum, destek: i.destek, universiteler: i.universiteler,
    bolumAdi: bolumAdi.get(i.bolumId) ?? i.bolumId,
    dersHref: i.dersId ? (i.tur === "video" && i.hafta ? `/dersler/${i.bolumId}/${i.dersId}/hafta/${i.hafta}` : `/dersler/${i.bolumId}/${i.dersId}`) : `/dersler/${i.bolumId}`,
    tarih: new Date(i.olusturulma).toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long" }),
  }));
  return (
    <div className="space-y-6">
      <div className="kart">
        <h2 className="baslik text-2xl">Ders ve video istekleri</h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Öğrenciler içeriği olmayan bir dersi ya da videosu olmayan bir konuyu buradan ister; yeni istek gelince telefonuna bildirim gelir.
          Hazırlanmasını istediğin istekleri Claude&apos;a ilet (“Arap Dili Grameri I dersi istendi, hazırla”). İçerik yüklenip
          <b> İçerik › İçeriği eşitle</b>&apos;ye basıldığında ilgili istek kendiliğinden “Yayında” olur ve isteyen öğrencilere haber gider.
          Ders listesi olmayan bölümlerden yazılarak gelen istekleri içerik eklenince elle “Yayında” yap.
        </p>
      </div>
      <IstekListesi satirlar={satirlar} />
    </div>
  );
}
