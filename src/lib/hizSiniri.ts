import "server-only";
import { createHash } from "node:crypto";
import { sql } from "./db";

/** İsteği yapan kişinin IP adresi (Vercel gerçek istemci adresini x-real-ip / x-forwarded-for'a yazar) */
export function istemciIp(req: Request): string {
  return req.headers.get("x-real-ip")?.trim() || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "bilinmiyor";
}

// IP ve e-postalar veritabanında açık hâlde tutulmaz (KVKK); gizli anahtarla özetlenir
const ozet = (s: string) => createHash("sha256").update(`${process.env.TC_GIZLI_ANAHTAR ?? ""}:${s}`).digest("base64url").slice(0, 32);

/**
 * Sabit pencereli deneme sınırı. Sınır aşıldıysa false döner.
 * Veritabanına ulaşılamazsa siteyi kilitlememek için izin verir (asıl koruma Supabase'in kendi sınırlarıdır).
 */
export async function hizSiniri(tur: string, kimlik: string, sinir: number, saniye: number): Promise<boolean> {
  try {
    const [r] = await sql()<{ sayi: number }[]>`
      insert into hiz_sayaclari (anahtar) values (${`${tur}:${ozet(kimlik)}`})
      on conflict (anahtar) do update set
        sayi = case when hiz_sayaclari.pencere_bas < now() - make_interval(secs => ${saniye}) then 1 else hiz_sayaclari.sayi + 1 end,
        pencere_bas = case when hiz_sayaclari.pencere_bas < now() - make_interval(secs => ${saniye}) then now() else hiz_sayaclari.pencere_bas end
      returning sayi`;
    return r.sayi <= sinir;
  } catch (e) {
    console.error("hız sınırı kontrol edilemedi:", e);
    return true;
  }
}

/** Birden çok sınırı birlikte kontrol eder (hepsi sayılır); biri aşılmışsa false */
export async function hizSinirlari(kurallar: [tur: string, kimlik: string, sinir: number, saniye: number][]): Promise<boolean> {
  const sonuclar = await Promise.all(kurallar.map((k) => hizSiniri(...k)));
  return sonuclar.every(Boolean);
}

export const COK_DENEME = "Çok fazla deneme yapıldı. Lütfen birkaç dakika sonra tekrar dene.";

export async function hizSayaclariniTemizle(): Promise<number> {
  return (await sql()`delete from hiz_sayaclari where pencere_bas < now() - (case when anahtar like 'not-isle:%' then interval '31 days' else interval '1 day' end)`).count;
}
