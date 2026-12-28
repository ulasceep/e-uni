import { sql } from "@/lib/db";
import { bildirimDogrula } from "@/lib/paytr";
import { makbuzGonder } from "@/lib/makbuz";
import { hataBildir } from "@/lib/hataBildirimi";

/**
 * PayTR Bildirim URL'i (PayTR Mağaza Paneli > Ayarlar > Bildirim URL).
 * PayTR ödeme sonucunu sunucudan sunucuya buraya POST eder; yanıt düz metin "OK" olmalı.
 */
export async function POST(req: Request) {
  const f = await req.formData().catch(() => null);
  const al = (k: string) => String(f?.get(k) ?? "");
  const alanlar = { merchant_oid: al("merchant_oid"), status: al("status"), total_amount: al("total_amount"), hash: al("hash") };
  if (!alanlar.merchant_oid || !bildirimDogrula(alanlar)) {
    return new Response("PAYTR notification failed: bad hash", { status: 400 });
  }

  const db = sql();
  const [odeme] = await db<{ tutar_kurus: number; durum: string }[]>`
    select tutar_kurus, durum from odemeler where merchant_oid = ${alanlar.merchant_oid}`;
  const basarili = alanlar.status === "success";
  // Bilinmeyen veya zaten işlenmiş: tekrar gönderilmesin. Önce "başarısız" gelmiş siparişe sonradan gelen onay ise işlenir.
  if (!odeme || odeme.durum === "basarili" || (odeme.durum === "basarisiz" && !basarili)) return new Response("OK");

  const ham = db.json(Object.fromEntries([...(f?.entries() ?? [])].filter(([k]) => k !== "hash").map(([k, v]) => [k, String(v)])));
  if (basarili) {
    const onaylandi = Number(alanlar.total_amount) >= odeme.tutar_kurus && await db.begin(async (tx) => {
      // Yönetici bu siparişin yerine elle üyelik verdiyse ikinci kez açılmaz
      await tx`update odemeler set durum = 'bekliyor' where merchant_oid = ${alanlar.merchant_oid} and durum = 'basarisiz'
               and not coalesce(ham_bildirim ? 'elle_acildi', false)`;
      const [r] = await tx<{ onaylandi: boolean }[]>`select odeme_onayla(${alanlar.merchant_oid}, ${ham}) as onaylandi`;
      return r.onaylandi;
    });
    if (!onaylandi) {
      await hataBildir(new Error(`Ödeme alındı ama üyelik açılmadı. Sipariş: ${alanlar.merchant_oid}. PayTR panelinden kontrol edin.`), "/api/odeme/bildirim", "POST", "ödeme")
        .catch((e) => console.error("ödeme uyarısı:", e));
    }
    // Makbuz e-postası; gönderilemese de ödeme onayı geçerlidir (PayTR'a yine "OK" dönülür)
    if (onaylandi) await makbuzGonder(alanlar.merchant_oid, new URL(req.url).origin).catch((e) => console.error("makbuz e-postası:", e));
  } else {
    await db`update odemeler set durum = 'basarisiz', ham_bildirim = ${ham}, tamamlanma = now()
             where merchant_oid = ${alanlar.merchant_oid} and durum = 'bekliyor'`;
  }
  return new Response("OK");
}
