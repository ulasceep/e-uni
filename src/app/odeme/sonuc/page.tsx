import Link from "next/link";
import Ikon, { type IkonAdi } from "@/components/Ikon";
import { sql } from "@/lib/db";
import { girisGerekli } from "@/lib/uyelik";
import OtomatikYenile from "./OtomatikYenile";

export const dynamic = "force-dynamic";
export const metadata = { title: "Ödeme sonucu · e-üni", robots: { index: false } };

export default async function OdemeSonuc({ searchParams }: { searchParams: Promise<{ durum?: string; siparis?: string }> }) {
  const { durum, siparis } = await searchParams;
  const oturum = await girisGerekli("/panel");
  const [odeme] = siparis
    ? await sql()<{ durum: string }[]>`select durum from odemeler where merchant_oid = ${siparis} and kullanici_id = ${oturum.kullaniciId}`
    : [];
  const gercek = odeme?.durum;

  const icerik =
    gercek === "basarili"
      ? { ikon: "onay" as IkonAdi, baslik: "Ödemen alındı", metin: "Üyeliğin aktif. Hemen çalışmaya başlayabilirsin.", renk: "bg-nane text-nane-koyu" }
      : gercek === "basarisiz" || (durum === "hata" && gercek !== "bekliyor")
        ? { ikon: "uyari" as IkonAdi, baslik: "Ödeme tamamlanamadı", metin: "Kartından çekim yapılmadı. Bilgilerini kontrol edip tekrar deneyebilirsin.", renk: "bg-pembe text-pembe-koyu" }
        : { ikon: "kumsaati" as IkonAdi, baslik: "Ödemen işleniyor", metin: "Bankadan onay bekleniyor, bu birkaç saniye sürebilir. Sayfa kendini yenileyecek.", renk: "bg-limon text-limon-koyu" };

  return (
    <div className="kapsayici grid min-h-[60vh] max-w-md place-items-center py-12">
      <div className="kart w-full text-center">
        <span className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl ${icerik.renk}`}><Ikon ad={icerik.ikon} boyut={32} /></span>
        <h1 className="baslik mt-5 text-2xl">{icerik.baslik}</h1>
        <p className="mt-2 text-slate-600">{icerik.metin}</p>
        <div className="mt-6 flex justify-center gap-2">
          {gercek === "basarili" ? <Link href="/dersler" className="btn-ana">Derslerime git</Link> : <Link href="/uyelik" className="btn-cerceve">Planlara dön</Link>}
          <Link href="/panel" className="btn-cerceve">Panelim</Link>
        </div>
        {gercek === "bekliyor" && <OtomatikYenile />}
      </div>
    </div>
  );
}
