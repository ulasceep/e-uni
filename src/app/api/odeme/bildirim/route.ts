import { sql } from "@/lib/db";
import { bildirimDogrula } from "@/lib/paytr";
import { PLANLAR, type PlanId } from "@/lib/uyelik";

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
  const [odeme] = await db<{ plan: PlanId; tutar_kurus: number; durum: string }[]>`
    select plan, tutar_kurus, durum from odemeler where merchant_oid = ${alanlar.merchant_oid}`;
  if (!odeme || odeme.durum !== "bekliyor") return new Response("OK"); // bilinmeyen veya zaten işlenmiş: tekrar gönderilmesin

  const ham = db.json(Object.fromEntries([...(f?.entries() ?? [])].filter(([k]) => k !== "hash").map(([k, v]) => [k, String(v)])));
  if (alanlar.status === "success" && Number(alanlar.total_amount) >= odeme.tutar_kurus) {
    await db`select odeme_onayla(${alanlar.merchant_oid}, ${ham}, ${PLANLAR[odeme.plan].gun})`;
  } else {
    await db`update odemeler set durum = 'basarisiz', ham_bildirim = ${ham}, tamamlanma = now()
             where merchant_oid = ${alanlar.merchant_oid} and durum = 'bekliyor'`;
  }
  return new Response("OK");
}
