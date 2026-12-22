import type { Metadata } from "next";
import { sql } from "@/lib/db";
import HataListesi from "./HataListesi";
import BildirimListesi from "./BildirimListesi";
import SupheliSorular from "./SupheliSorular";
import { supheliSorular } from "@/lib/soruKalitesi";

export const metadata: Metadata = { title: "Soru hataları · Yönetim · e-üni", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function HatalarSayfasi() {
  // Aynı soruya gelen bildirimler tek satırda toplanır; en çok bildirilen üstte
  const satirlar = await sql()<{ soru_id: string; ders_id: string | null; hafta: number | null; zorluk: string | null; metin: string | null; durum: string; sayi: number; aciklamalar: string[]; son: Date }[]>`
    select h.soru_id, s.ders_id, s.hafta, s.zorluk, s.metin,
           case when bool_or(h.durum = 'acik') then 'acik' else 'kapali' end as durum,
           count(*)::int as sayi, array_agg(h.aciklama order by h.olusturulma desc) as aciklamalar, max(h.olusturulma) as son
    from soru_hatalari h left join sorular s on s.id = h.soru_id
    group by h.soru_id, s.ders_id, s.hafta, s.zorluk, s.metin
    order by bool_or(h.durum = 'acik') desc, count(*) desc, max(h.olusturulma) desc
    limit 300`.catch(() => null);
  const bildirimler = await sql()<{ id: string; tur: "hata" | "telif"; adres: string; aciklama: string; ad: string; eposta: string; durum: string; olusturulma: Date }[]>`
    select id, tur, adres, aciklama, ad, eposta, durum, olusturulma from icerik_bildirimleri
    order by durum = 'acik' desc, tur = 'telif' desc, olusturulma desc limit 200`.catch(() => null);
  const supheli = await supheliSorular();
  return (
    <div className="space-y-6">
      <SupheliSorular satirlar={supheli} />
      <div className="kart">
        <h2 className="baslik text-2xl">Ders notu ve telif bildirimleri</h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">“İçerik ilkeleri” sayfasındaki formdan gelir. Telif bildirimlerinde sonucu e-posta ile kişiye yaz, sonra kapat.</p>
        {bildirimler === null ? (
          <p className="mt-4 text-sm text-pembe-koyu">Tablo bulunamadı. Supabase SQL Editor&apos;da <b>25-guncelleme-anket-tahmin-bildirim.sql</b> dosyasını çalıştırın.</p>
        ) : (
          <BildirimListesi satirlar={bildirimler.map(({ olusturulma, ...b }) => ({ ...b, tarih: olusturulma.toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long" }) }))} />
        )}
      </div>
      <div className="kart">
        <h2 className="baslik text-2xl">Soru hata bildirimleri</h2>
        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Öğrenciler sınav sonucunda “Bu soruda hata var” diyerek bildirir. Düzeltilmesi için listeyi Claude&apos;a ilet; soru düzeltilip yayına girince
          satırı <b>Düzeltildi</b> olarak kapat.
        </p>
      </div>
      {satirlar === null ? (
        <p className="kart text-sm text-pembe-koyu">Tablo bulunamadı. Supabase SQL Editor&apos;da <b>19-guncelleme-hata-bekleme.sql</b> dosyasını çalıştırın.</p>
      ) : (
        <HataListesi satirlar={satirlar.map((r) => ({ ...r, son: new Date(r.son).toLocaleDateString("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "long" }) }))} />
      )}
    </div>
  );
}
