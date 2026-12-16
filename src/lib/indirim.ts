import "server-only";
import { sql } from "./db";

/** Ödenecek tutar en az 1 ₺ kalır (ödeme altyapısı 0 ₺ işlem almaz) */
const EN_AZ_KURUS = 100;

export type IndirimKodu = {
  kod: string; oran: number | null; tutarKurus: number | null; paketler: string[] | null; sonTarih: string | null;
  kullanimSiniri: number | null; aktif: boolean; aciklama: string | null; olusturulma: string;
  kullanim: number; gelirKurus: number; indirimToplamKurus: number;
};

export const kodDuzelt = (kod: string) => kod.trim().toLocaleUpperCase("tr").replace(/İ/g, "I").replace(/\s+/g, "");

/** Kodu bu paket ve kullanıcı için doğrular; geçerliyse indirim tutarını verir */
export async function indirimHesapla(hamKod: string, paket: { id: string; fiyatKurus: number }, kullaniciId: string):
  Promise<{ kod: string; indirimKurus: number } | { hata: string }> {
  const kod = kodDuzelt(hamKod);
  const db = sql();
  const [k] = await db<{ oran: number | null; tutar_kurus: number | null; paketler: string[] | null; son_tarih: Date | null; kullanim_siniri: number | null; aktif: boolean }[]>`
    select oran, tutar_kurus, paketler, son_tarih, kullanim_siniri, aktif from indirim_kodlari where kod = ${kod}`;
  if (!k || !k.aktif) return { hata: "Bu indirim kodu geçerli değil." };
  if (k.son_tarih && k.son_tarih < new Date()) return { hata: "Bu indirim kodunun süresi dolmuş." };
  if (k.paketler?.length && !k.paketler.includes(paket.id)) return { hata: "Bu kod seçtiğin pakette geçerli değil." };
  // Sonuçlanmamış (son 30 dk) başka ödemeler de sınırdan sayılır: sınırlı kod aynı anda birçok ödemede kullanılamasın.
  // Kişinin kendi yarım kalan ödemesi "kullandın" sayılmaz (pencereyi kapatıp yeniden deneyebilsin).
  const [{ toplam, benim }] = await db<{ toplam: number; benim: number }[]>`
    select count(*) filter (where durum = 'basarili' or kullanici_id <> ${kullaniciId})::int as toplam,
      count(*) filter (where durum = 'basarili' and kullanici_id = ${kullaniciId})::int as benim
    from odemeler where indirim_kodu = ${kod}
      and (durum = 'basarili' or (durum = 'bekliyor' and olusturulma > now() - interval '30 minutes'))`;
  if (benim > 0) return { hata: "Bu kodu daha önce kullandın." };
  if (k.kullanim_siniri && toplam >= k.kullanim_siniri) return { hata: "Bu kodun kullanım sınırı doldu." };
  const ham = k.oran ? Math.round((paket.fiyatKurus * k.oran) / 100) : k.tutar_kurus!;
  const indirimKurus = Math.max(0, Math.min(ham, paket.fiyatKurus - EN_AZ_KURUS));
  if (indirimKurus === 0) return { hata: "Bu kod bu pakette indirim sağlamıyor." };
  return { kod, indirimKurus };
}

export async function indirimKodlari(): Promise<IndirimKodu[]> {
  const satirlar = await sql()<(Omit<IndirimKodu, "sonTarih" | "olusturulma"> & { sonTarih: Date | null; olusturulma: Date })[]>`
    select k.kod, k.oran, k.tutar_kurus as "tutarKurus", k.paketler, k.son_tarih as "sonTarih", k.kullanim_siniri as "kullanimSiniri",
      k.aktif, k.aciklama, k.olusturulma,
      count(o.merchant_oid)::int as kullanim,
      coalesce(sum(o.tutar_kurus), 0)::int as "gelirKurus",
      coalesce(sum(o.indirim_kurus), 0)::int as "indirimToplamKurus"
    from indirim_kodlari k left join odemeler o on o.indirim_kodu = k.kod and o.durum = 'basarili'
    group by k.kod order by k.olusturulma desc`;
  return satirlar.map((s) => ({ ...s, sonTarih: s.sonTarih?.toISOString() ?? null, olusturulma: s.olusturulma.toISOString() }));
}
