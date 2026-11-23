import Link from "next/link";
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
      ? { ikon: "🎉", baslik: "Ödemen alındı!", metin: "Üyeliğin aktif. Hemen çalışmaya başlayabilirsin.", renk: "bg-nane" }
      : gercek === "basarisiz" || (durum === "hata" && gercek !== "bekliyor")
        ? { ikon: "😕", baslik: "Ödeme tamamlanamadı", metin: "Kartından çekim yapılmadı. Bilgilerini kontrol edip tekrar deneyebilirsin.", renk: "bg-pembe" }
        : { ikon: "⏳", baslik: "Ödemen işleniyor", metin: "Bankadan onay bekleniyor, bu birkaç saniye sürebilir. Sayfa kendini yenileyecek.", renk: "bg-limon" };

  return (
    <div className="kapsayici grid min-h-[60vh] max-w-md place-items-center py-12">
      <div className="kart w-full text-center">
        <span className={`mx-auto grid h-20 w-20 place-items-center rounded-3xl text-4xl ${icerik.renk}`}>{icerik.ikon}</span>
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
