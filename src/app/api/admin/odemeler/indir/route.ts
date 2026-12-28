import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { sql } from "@/lib/db";
import { iadeKolonuVar } from "@/lib/canliDers";

const DURUM: Record<string, string> = { basarili: "Başarılı", bekliyor: "Bekliyor", basarisiz: "Başarısız" };
const tl = (kurus: number) => (kurus / 100).toFixed(2).replace(".", ",");
// Excel'de formül olarak çalışmasın, ; ve tırnak bozmasın
const hucre = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? "'" + v : v).replace(/"/g, '""')}"`;

/** Muhasebe için ödeme listesi (Excel'de açılan CSV). ay=YYYY-AA, durum isteğe bağlı */
export async function GET(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return new Response("Yetkisiz.", { status: 403 });
  const p = new URL(req.url).searchParams;
  const ay = /^\d{4}-(0[1-9]|1[0-2])$/.test(p.get("ay") ?? "") ? p.get("ay")! : null;
  const durum = p.get("durum") && p.get("durum")! in DURUM ? p.get("durum")! : null;
  const db = sql();
  const iadeSutunu = (await iadeKolonuVar()) ? db`o.iade_tarihi` : db`null::timestamptz`;
  const satirlar = await db<{ olusturulma: Date; merchant_oid: string; ad_soyad: string | null; eposta: string | null; paket_ad: string; tutar_kurus: number; indirim_kurus: number; indirim_kodu: string | null; saglayici: string; durum: string; iade_tarihi: Date | null; telefon: string | null; adres: string | null }[]>`
    select o.olusturulma, o.merchant_oid, coalesce(to_jsonb(o)->>'alici_ad', pr.ad || ' ' || pr.soyad) as ad_soyad, coalesce(to_jsonb(o)->>'alici_eposta', u.email) as eposta,
      to_jsonb(o)->>'alici_telefon' as telefon, to_jsonb(o)->>'alici_adres' as adres, o.paket_ad,
      o.tutar_kurus, o.indirim_kurus, o.indirim_kodu, o.saglayici, o.durum, ${iadeSutunu} as iade_tarihi
    from odemeler o left join auth.users u on u.id = o.kullanici_id left join profiller pr on pr.id = o.kullanici_id
    where (${durum}::text is null or o.durum = ${durum})
      and (${ay}::text is null or to_char(o.olusturulma at time zone 'Europe/Istanbul', 'YYYY-MM') = ${ay})
    order by o.olusturulma`;
  await yonetimKaydi(yonetici, "odeme-indir", ay, { durum });
  const baslik = ["Tarih", "Sipariş no", "Ad soyad", "E-posta", "Telefon", "Fatura adresi", "Paket", "Liste fiyatı (₺)", "İndirim (₺)", "İndirim kodu", "Ödenen tutar, KDV dahil (₺)", "Yöntem", "Durum", "İade tarihi"];
  const govde = satirlar.map((s) => [
    s.olusturulma.toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "short", timeStyle: "short" }),
    s.merchant_oid, s.ad_soyad ?? "Silinmiş hesap", s.eposta ?? "", s.telefon ?? "", s.adres ?? "", s.paket_ad,
    tl(s.tutar_kurus + s.indirim_kurus), tl(s.indirim_kurus), s.indirim_kodu ?? "", tl(s.tutar_kurus),
    s.saglayici === "manuel" ? "Manuel" : "PayTR", s.iade_tarihi ? "İade edildi" : DURUM[s.durum] ?? s.durum,
    s.iade_tarihi ? s.iade_tarihi.toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "short", timeStyle: "short" }) : "",
  ].map(hucre).join(";"));
  // BOM: Excel Türkçe karakterleri doğru göstersin; ; ayırıcı Türkçe Excel'in varsayılanı
  const csv = "﻿" + [baslik.map(hucre).join(";"), ...govde].join("\r\n");
  const ad = `e-uni-odemeler${ay ? "-" + ay : ""}${durum ? "-" + durum : ""}.csv`;
  return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="${ad}"`, "cache-control": "no-store" } });
}
