import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { bolumDersleri, bolumGetir, mufredatliDersIdleri } from "@/lib/depo";
import { adminMi, DONEMLIK_DERS_SINIRI, profilGerekli } from "@/lib/uyelik";
import { dersSecimi, okulDonemleri, onerilenDersIdleri } from "@/lib/okulMufredati";
import { paketDersleriKilitli } from "@/lib/dersErisimi";
import DersSecici from "./DersSecici";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Derslerimi seç · e-üni", robots: { index: false } };

export default async function DersSecSayfasi() {
  const oturum = await profilGerekli("/dersler/sec");
  if (adminMi(oturum)) redirect("/dersler");
  const [bolum, katalog, hazir, secim, kilitli] = await Promise.all([
    bolumGetir(oturum.profil.bolumId), bolumDersleri(oturum.profil.bolumId), mufredatliDersIdleri(), dersSecimi(oturum.kullaniciId), paketDersleriKilitli(oturum),
  ]);
  if (!katalog.length) redirect(`/dersler/${oturum.profil.bolumId}`);
  const donemlik = oturum.uyelik.kapsam === "secili";
  const sinir = oturum.uyelik.dersSiniri ?? DONEMLIK_DERS_SINIRI;
  const okul = okulDonemleri(oturum.profil, katalog);
  const baslangic = (secim ?? onerilenDersIdleri(oturum.profil, katalog)).slice(0, donemlik ? sinir : undefined);
  return (
    <div className="kapsayici max-w-3xl pb-28 pt-6 sm:pt-12">
      <h1 className="baslik text-3xl sm:text-4xl">{kilitli ? "Paketindeki derslerin" : "Derslerimi seç"}</h1>
      {kilitli ? (
        <p className="mt-2 text-slate-600">Paketin bu {secim?.length ?? 0} dersi kapsıyor; paket süresi bitene kadar değiştirilemez. Bölümünün tüm dersleri için <Link href="/uyelik" className="font-bold text-mavi-700 underline">yıllık paket</Link>.</p>
      ) : donemlik ? (
        <p className="mt-2 text-slate-600">
          Paketin <b>en fazla {sinir} ders</b> kapsıyor. Bu dönem aldığın dersleri seç ve onayla;
          <b> onayladıktan sonra paket süresince değiştirilemez.</b> Diğer derslerin 1. haftası yine açık.
        </p>
      ) : (
        <p className="mt-2 text-slate-600">
          {bolum?.ad} dersleri. Aldığın ve çalışmak istediğin dersleri işaretle; istediğin zaman değiştirebilirsin.
          {secim === null && " Okulunun planına göre önerdiklerimizi işaretledik, kontrol et."}
        </p>
      )}
      <DersSecici
        bolumId={oturum.profil.bolumId}
        dersler={katalog.map((d) => {
          const yy = okul.get(d.id);
          return { id: d.id, ad: d.ad, sinif: yy ? Math.ceil(yy / 2) : d.sinif, donem: yy ? (yy % 2 ? "Güz" : "Bahar") : d.donem, hazir: hazir.has(d.id) };
        })}
        baslangic={baslangic}
        mod={kilitli ? "kilitli" : donemlik ? "donemlik" : "serbest"}
        sinir={sinir}
        donemNotu={okul.size ? "Dönemler okulunun ders planına göre." : "Dönemler çoğu okulun planına göre; okulunda farklı dönemde olabilir, arama kutusunu kullan."}
      />
    </div>
  );
}
