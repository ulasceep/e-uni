import "server-only";
import { sql } from "./db";
import { epostaGonder, epostaHazirMi, sablon } from "./eposta";
import { siteAyarlari } from "./siteAyarlari";
import { tlYaz } from "./uyelik";

const tarih = (d: Date) => d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" });

/** Başarılı ödemeden sonra öğrenciye makbuz e-postası (sipariş no, paket, tutar, üyelik bitişi) */
export async function makbuzGonder(siparisNo: string, siteAdresi: string): Promise<void> {
  if (!epostaHazirMi()) return;
  const [o] = await sql()<{ email: string; ad: string | null; paket_ad: string; tutar_kurus: number; indirim_kodu: string | null; indirim_kurus: number; tamamlanma: Date; bitis: Date | null; canli_ders_id: string | null; sozlesme: string | null }[]>`
    select u.email, p.ad, o.paket_ad, o.canli_ders_id, o.tutar_kurus, o.indirim_kodu, o.indirim_kurus, o.tamamlanma, to_jsonb(o)->>'sozlesme_metni' as sozlesme,
      (select m.bitis from uyelikler m where m.odeme_oid = o.merchant_oid limit 1) as bitis
    from odemeler o join auth.users u on u.id = o.kullanici_id left join profiller p on p.id = o.kullanici_id
    where o.merchant_oid = ${siparisNo} and o.durum = 'basarili'`;
  if (!o) return;
  const ayar = await siteAyarlari();
  const satirlar = [
    `Sipariş no: ${siparisNo}`,
    o.canli_ders_id ? o.paket_ad : `Paket: ${o.paket_ad}`,
    ...(o.indirim_kurus > 0 ? [`İndirim (${o.indirim_kodu}): −${tlYaz(o.indirim_kurus)}`] : []),
    `Ödenen tutar: ${tlYaz(o.tutar_kurus)} (KDV dahil)`,
    `Ödeme tarihi: ${tarih(o.tamamlanma)}`,
    ...(o.bitis ? [`Üyeliğin ${tarih(o.bitis)} tarihine kadar açık.`] : []),
  ];
  const canli = o.canli_ders_id;
  const icerik = sablon({
    baslik: "Ödemen alındı",
    metin: `${o.ad ? `Merhaba ${o.ad},` : "Merhaba,"}\n\nÖdemen başarıyla alındı ve ${canli ? "canlı derse kaydın tamamlandı. Ders bağlantısı, ders başlamadan 30 dakika önce ders sayfasında açılır" : "üyeliğin açıldı"}.\n\n${satirlar.join("\n")}\n\nBu e-posta ödeme bilgilendirmesidir; fatura yerine geçmez.${o.sozlesme ? `\n\nSiparişinde onayladığın metin:\n\n${o.sozlesme}` : ""}`,
    dugme: canli ? { ad: "Ders sayfasına git", href: `${siteAdresi}/canli/${canli}` } : { ad: "Derslerime git", href: `${siteAdresi}/dersler` },
    kunye: [ayar.unvan, ayar.adres].filter(Boolean).join(" · "),
  });
  await epostaGonder({ kime: o.email, konu: `e-üni ödeme makbuzu · ${o.paket_ad}`, ...icerik });
}
