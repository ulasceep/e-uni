import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Yol from "@/components/Yol";
import { kanallar, KAMPUS_TURLERI, SINAV_ADLARI, SORU_TIPLERI } from "@/lib/kampus";
import { uyelikGerekli } from "@/lib/uyelik";
import PaylasimFormu from "./PaylasimFormu";

export const metadata: Metadata = { title: "Paylaş · Kampüs · e-üni" };

/** Akademik dönem seçenekleri: içinde bulunulan ve önceki 3 dönem */
function donemler(): string[] {
  const simdi = new Date();
  const y = simdi.getFullYear(), ay = simdi.getMonth() + 1;
  // Eylül-Ocak güz, Şubat-Ağustos bahar
  let baslangic = ay >= 9 ? y : y - 1;
  let guz = ay >= 9 || ay === 1;
  if (ay === 1) baslangic = y - 1;
  const liste: string[] = [];
  for (let i = 0; i < 4; i++) {
    liste.push(`${baslangic}-${baslangic + 1} ${guz ? "Güz" : "Bahar"}`);
    if (guz) { guz = false; baslangic -= 1; } else guz = true;
  }
  return liste;
}

export default async function YeniPaylasim({ searchParams }: { searchParams: Promise<{ ders?: string; tur?: string }> }) {
  const o = await uyelikGerekli("/kampus/yeni");
  if (!o.profil) redirect("/giris?hata=profil");
  const q = await searchParams;
  const liste = await kanallar(o.profil);
  return (
    <div className="kapsayici max-w-3xl py-12">
      <Yol parcalar={[{ ad: "Kampüs", href: "/kampus" }, { ad: "Yeni paylaşım" }]} />
      <h1 className="baslik mt-4 text-4xl">Yeni paylaşım</h1>
      <p className="mt-1 text-slate-600">Yalnızca {o.profil.universite} öğrencileri görecek. Görünen adın: <b>{o.profil.ad.split(" ")[0]} {o.profil.soyad.slice(0, 1)}.</b></p>
      <PaylasimFormu
        kanallar={liste.map((k) => ({ id: k.id, ad: k.kod ? `${k.kod} · ${k.ad}` : k.ad, etiket: k.sinif ? `${k.sinif}. sınıf` : undefined }))}
        ilkDers={q.ders && liste.some((k) => k.id === q.ders) ? q.ders : "genel"}
        ilkTur={q.tur && q.tur in KAMPUS_TURLERI ? q.tur : "soru"}
        turler={Object.entries(KAMPUS_TURLERI).map(([id, t]) => ({ id, ad: t.ad, ikon: t.ikon, aciklama: t.aciklama }))}
        sinavlar={Object.entries(SINAV_ADLARI)}
        tipler={Object.entries(SORU_TIPLERI)}
        donemler={donemler()}
      />
    </div>
  );
}
