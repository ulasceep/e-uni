import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "crypto";

/**
 * PayTR iFrame API entegrasyonu.
 * Belge: https://dev.paytr.com/iframe-api
 */
function ayar() {
  const merchantId = process.env.PAYTR_MERCHANT_ID;
  const key = process.env.PAYTR_MERCHANT_KEY;
  const salt = process.env.PAYTR_MERCHANT_SALT;
  if (!merchantId || !key || !salt) return null;
  return {
    merchantId, key, salt,
    testModu: process.env.PAYTR_TEST_MODE !== "0" ? "1" : "0",
    apiUrl: process.env.PAYTR_API_URL || "https://www.paytr.com/odeme/api/get-token",
  };
}

export const paytrHazirMi = () => ayar() !== null;
/** Deneme modunda para çekilmez ama üyelik açılır */
export const paytrDenemeMi = () => ayar()?.testModu === "1";

const hmac = (key: string, veri: string) => createHmac("sha256", key).update(veri).digest("base64");

/** PayTR sadece harf+rakam kabul eder */
export const siparisNoUret = () => `EU${Date.now()}${randomBytes(6).toString("hex").toUpperCase()}`;

export class PaytrHatasi extends Error {}

export async function iframeTokenAl(p: {
  siparisNo: string; kullaniciIp: string; eposta: string; tutarKurus: number; urunAdi: string;
  adSoyad: string; adres: string; telefon: string; basariliUrl: string; hataliUrl: string;
}): Promise<string> {
  const a = ayar();
  if (!a) throw new PaytrHatasi("Ödeme sistemi henüz yapılandırılmadı.");

  const sepet = Buffer.from(JSON.stringify([[p.urunAdi, (p.tutarKurus / 100).toFixed(2), 1]])).toString("base64");
  const tutar = String(p.tutarKurus);
  const taksitYok = "0";
  const maksTaksit = "0";
  const paraBirimi = "TL";
  const hashStr = a.merchantId + p.kullaniciIp + p.siparisNo + p.eposta + tutar + sepet + taksitYok + maksTaksit + paraBirimi + a.testModu;

  const form = new URLSearchParams({
    merchant_id: a.merchantId,
    user_ip: p.kullaniciIp,
    merchant_oid: p.siparisNo,
    email: p.eposta,
    payment_amount: tutar,
    paytr_token: hmac(a.key, hashStr + a.salt),
    user_basket: sepet,
    debug_on: a.testModu,
    no_installment: taksitYok,
    max_installment: maksTaksit,
    user_name: p.adSoyad,
    user_address: p.adres,
    user_phone: p.telefon,
    merchant_ok_url: p.basariliUrl,
    merchant_fail_url: p.hataliUrl,
    timeout_limit: "30",
    currency: paraBirimi,
    test_mode: a.testModu,
    lang: "tr",
  });

  let yanit: Response;
  try {
    yanit = await fetch(a.apiUrl, { method: "POST", body: form, signal: AbortSignal.timeout(20_000), cache: "no-store" });
  } catch {
    throw new PaytrHatasi("Ödeme sistemine ulaşılamadı, tekrar deneyin.");
  }
  const j = (await yanit.json().catch(() => null)) as { status?: string; token?: string; reason?: string } | null;
  if (j?.status !== "success" || !j.token) {
    console.error("PayTR token hatası:", j?.reason ?? yanit.status);
    throw new PaytrHatasi("Ödeme başlatılamadı, tekrar deneyin.");
  }
  return j.token;
}

/** PayTR'nin bildirim (callback) isteğinin gerçekten PayTR'den geldiğini doğrular */
export function bildirimDogrula(alanlar: { merchant_oid: string; status: string; total_amount: string; hash: string }): boolean {
  const a = ayar();
  if (!a) return false;
  const beklenen = Buffer.from(hmac(a.key, alanlar.merchant_oid + a.salt + alanlar.status + alanlar.total_amount));
  const gelen = Buffer.from(alanlar.hash);
  return beklenen.length === gelen.length && timingSafeEqual(beklenen, gelen);
}
