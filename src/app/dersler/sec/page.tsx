import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { bolumDersleri, bolumGetir, mufredatliDersIdleri } from "@/lib/depo";
import { adminMi, profilGerekli } from "@/lib/uyelik";
import { dersSecimi, onerilenDersIdleri } from "@/lib/okulMufredati";
import DersSecici from "./DersSecici";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Derslerimi seç · e-üni", robots: { index: false } };

export default async function DersSecSayfasi() {
  const oturum = await profilGerekli("/dersler/sec");
  if (adminMi(oturum)) redirect("/dersler");
  const [bolum, katalog, hazir, secim] = await Promise.all([
    bolumGetir(oturum.profil.bolumId), bolumDersleri(oturum.profil.bolumId), mufredatliDersIdleri(), dersSecimi(oturum.kullaniciId),
  ]);
  if (!katalog.length) redirect(`/dersler/${oturum.profil.bolumId}`);
  const baslangic = secim ?? onerilenDersIdleri(oturum.profil, katalog);
  return (
    <div className="kapsayici max-w-3xl pb-28 pt-6 sm:pt-12">
      <h1 className="baslik text-3xl sm:text-4xl">Derslerimi seç</h1>
      <p className="mt-2 text-slate-600">
        {bolum?.ad} dersleri. Bu dönem aldığın ve çalışmak istediğin dersleri işaretle; istediğin zaman değiştirebilirsin.
        {secim === null && " Okulunun planına göre önerdiklerimizi işaretledik, kontrol et."}
      </p>
      <DersSecici
        bolumId={oturum.profil.bolumId}
        dersler={katalog.map((d) => ({ id: d.id, ad: d.ad, sinif: d.sinif, donem: d.donem, hazir: hazir.has(d.id) }))}
        baslangic={baslangic}
      />
    </div>
  );
}
