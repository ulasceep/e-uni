import { adminDogrula } from "@/lib/admin";
import { sql } from "@/lib/db";

const DURUM: Record<string, string> = { basarili: "Başarılı", bekliyor: "Bekliyor", basarisiz: "Başarısız" };
const tl = (kurus: number) => (kurus / 100).toFixed(2).replace(".", ",");
// Excel'de formül olarak çalışmasın, ; ve tırnak bozmasın
const hucre = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? "'" + v : v).replace(/"/g, '""')}"`;

/** Muhasebe için ödeme listesi (Excel'de açılan CSV). ay=YYYY-AA, durum isteğe bağlı */
export async function GET(req: Request) {
  if (!(await adminDogrula())) return new Response("Yetkisiz.", { status: 403 });
  const p = new URL(req.url).searchParams;
  const ay = /^\d{4}-(0[1-9]|1[0-2])$/.test(p.get("ay") ?? "") ? p.get("ay")! : null;
  const durum = p.get("durum") && p.get("durum")! in DURUM ? p.get("durum")! : null;
  const satirlar = await sql()<{ olusturulma: Date; merchant_oid: string; ad_soyad: string | null; eposta: string | null; paket_ad: string; tutar_kurus: number; indirim_kurus: number; indirim_kodu: string | null; saglayici: string; durum: string }[]>`
    select o.olusturulma, o.merchant_oid, pr.ad || ' ' || pr.soyad as ad_soyad, u.email as eposta, o.paket_ad,
      o.tutar_kurus, o.indirim_kurus, o.indirim_kodu, o.saglayici, o.durum
    from odemeler o left join auth.users u on u.id = o.kullanici_id left join profiller pr on pr.id = o.kullanici_id
    where (${durum}::text is null or o.durum = ${durum})
      and (${ay}::text is null or to_char(o.olusturulma at time zone 'Europe/Istanbul', 'YYYY-MM') = ${ay})
    order by o.olusturulma`;
  const baslik = ["Tarih", "Sipariş no", "Ad soyad", "E-posta", "Paket", "Liste fiyatı (₺)", "İndirim (₺)", "İndirim kodu", "Ödenen tutar, KDV dahil (₺)", "Yöntem", "Durum"];
  const govde = satirlar.map((s) => [
    s.olusturulma.toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "short", timeStyle: "short" }),
    s.merchant_oid, s.ad_soyad ?? "Silinmiş hesap", s.eposta ?? "", s.paket_ad,
    tl(s.tutar_kurus + s.indirim_kurus), tl(s.indirim_kurus), s.indirim_kodu ?? "", tl(s.tutar_kurus),
    s.saglayici === "manuel" ? "Manuel" : "PayTR", DURUM[s.durum] ?? s.durum,
  ].map(hucre).join(";"));
  // BOM: Excel Türkçe karakterleri doğru göstersin; ; ayırıcı Türkçe Excel'in varsayılanı
  const csv = "﻿" + [baslik.map(hucre).join(";"), ...govde].join("\r\n");
  const ad = `e-uni-odemeler${ay ? "-" + ay : ""}${durum ? "-" + durum : ""}.csv`;
  return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="${ad}"`, "cache-control": "no-store" } });
}
