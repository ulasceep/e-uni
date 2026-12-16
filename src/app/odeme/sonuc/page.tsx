import Link from "next/link";
import Ikon, { type IkonAdi } from "@/components/Ikon";
import { sql } from "@/lib/db";
import { girisGerekli } from "@/lib/uyelik";
import OtomatikYenile from "./OtomatikYenile";

export const dynamic = "force-dynamic";
export const metadata = { title: "Ödeme sonucu · e-üni", robots: { index: false } };

export default async function OdemeSonuc({ searchParams }: { searchParams: Promise<{ durum?: string; siparis?: string }> }) {
  const { durum, siparis } = await searchParams;
  const oturum = await girisGerekli(`/odeme/sonuc?${new URLSearchParams({ ...(durum ? { durum } : {}), ...(siparis ? { siparis } : {}) })}`);
  const [odeme] = siparis
    ? await sql()<{ durum: string; canli_ders_id: string | null }[]>`select durum, canli_ders_id from odemeler where merchant_oid = ${siparis} and kullanici_id = ${oturum.kullaniciId}`
    : [];
  const gercek = odeme?.durum;
  const canli = odeme?.canli_ders_id ?? null;

  const icerik = !odeme
    ? { ikon: "uyari" as IkonAdi, baslik: "Sipariş bulunamadı", metin: "Bu sipariş hesabında görünmüyor. Ödeme yaptıysan sipariş numaranla bize yaz, hemen kontrol edelim.", renk: "bg-pembe text-pembe-koyu" }
    : gercek === "basarili"
      ? { ikon: "onay" as IkonAdi, baslik: "Ödemen alındı", metin: canli ? "Canlı derse kaydın tamam. Ders bağlantısı, ders başlamadan 30 dakika önce ders sayfasında açılır." : "Üyeliğin aktif. Hemen çalışmaya başlayabilirsin.", renk: "bg-nane text-nane-koyu" }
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
          {gercek === "basarili"
            ? <Link href={canli ? `/canli/${canli}` : "/dersler"} className="btn-ana">{canli ? "Ders sayfasına git" : "Derslerime git"}</Link>
            : <Link href={canli ? `/canli/${canli}` : "/uyelik"} className="btn-cerceve">{canli ? "Derse dön" : "Planlara dön"}</Link>}
          <Link href="/panel" className="btn-cerceve">Panelim</Link>
        </div>
        {gercek === "bekliyor" && <OtomatikYenile />}
      </div>
    </div>
  );
}
