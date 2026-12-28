import "server-only";
import webpush from "web-push";
import { sql } from "./db";

// Telefon / tarayıcı bildirimleri (Web Push). Anahtarlar yoksa özellik kapalıdır; site sorunsuz çalışmaya devam eder.
export function pushHazirMi(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY && process.env.VAPID_PRIVATE_KEY);
}

let ayarlandi = false;
function ayarla() {
  if (ayarlandi) return;
  const iletisim =
    process.env.VAPID_SUBJECT ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://euni.com.tr");
  webpush.setVapidDetails(iletisim, process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!, process.env.VAPID_PRIVATE_KEY!);
  ayarlandi = true;
}

export type Abonelik = { endpoint: string; keys: { p256dh: string; auth: string } };
export type PushMesaji = { baslik: string; govde: string; href: string; etiket?: string };

export async function aboneKaydet(kullaniciId: string, a: Abonelik): Promise<void> {
  await sql()`
    insert into push_abonelikleri (endpoint, kullanici_id, p256dh, auth) values (${a.endpoint}, ${kullaniciId}, ${a.keys.p256dh}, ${a.keys.auth})
    on conflict (endpoint) do update set kullanici_id = excluded.kullanici_id, p256dh = excluded.p256dh, auth = excluded.auth`;
}

export async function aboneSil(kullaniciId: string, endpoint: string): Promise<void> {
  await sql()`delete from push_abonelikleri where endpoint = ${endpoint} and kullanici_id = ${kullaniciId}`;
}

export type AboneSatiri = { endpoint: string; kullanici_id: string; p256dh: string; auth: string };

/** Tek bir aboneliğe gönderir; abonelik geçersizleşmişse (404/410) siler. Başarılıysa true. */
export async function gonder(a: AboneSatiri, m: PushMesaji): Promise<boolean> {
  ayarla();
  try {
    await webpush.sendNotification(
      { endpoint: a.endpoint, keys: { p256dh: a.p256dh, auth: a.auth } },
      JSON.stringify({ baslik: m.baslik, govde: m.govde, href: m.href, etiket: m.etiket ?? "e-uni" }),
      { TTL: 12 * 3600, urgency: "normal" },
    );
    return true;
  } catch (e) {
    const durum = (e as { statusCode?: number }).statusCode;
    if (durum === 404 || durum === 410) await sql()`delete from push_abonelikleri where endpoint = ${a.endpoint}`;
    else console.error("Bildirim gönderilemedi:", durum, (e as Error).message);
    return false;
  }
}

export async function kullaniciyaGonder(kullaniciId: string, m: PushMesaji): Promise<number> {
  const aboneler = await sql()<AboneSatiri[]>`select endpoint, kullanici_id, p256dh, auth from push_abonelikleri where kullanici_id = ${kullaniciId}`;
  let n = 0;
  for (const a of aboneler) if (await gonder(a, m)) n++;
  return n;
}

export async function bugunGonderilmemisAboneler(bugun: string, limit: number): Promise<AboneSatiri[]> {
  return sql()<AboneSatiri[]>`
    select endpoint, kullanici_id, p256dh, auth from push_abonelikleri
    where son_gonderim is null or son_gonderim < ${bugun}::date
    order by son_gonderim nulls first, kullanici_id limit ${limit}`;
}

export async function gonderildiIsaretle(kullaniciId: string, bugun: string): Promise<void> {
  await sql()`update push_abonelikleri set son_gonderim = ${bugun}::date where kullanici_id = ${kullaniciId}`;
}

export function vapidAnahtarlariUret(): { publicKey: string; privateKey: string } {
  return webpush.generateVAPIDKeys();
}
