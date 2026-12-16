import "server-only";
import { randomInt } from "node:crypto";
import { sql } from "./db";

/** Arkadaşını getir: davetle gelen arkadaşa ilk bölüm üyeliğinde %10 indirim, davet edene 30 gün */
export const DAVET_ORAN = 10;
export const DAVET_ODUL_GUN = 30;
/** Ödemeler tablosunda davet indiriminin işareti (yönetici bu adla kod oluşturamaz) */
export const DAVET_ETIKETI = "DAVET";
const EN_AZ_KURUS = 100;
const HARFLER = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export const davetKoduDuzelt = (kod: string) => kod.trim().toUpperCase().replace(/[^A-Z2-9]/g, "").slice(0, 6);

/** Öğrencinin davet kodu (ilk istenişte oluşturulur) */
export async function davetKodu(kullaniciId: string): Promise<string> {
  const db = sql();
  for (let i = 0; i < 5; i++) {
    const [m] = await db<{ davet_kodu: string | null }[]>`select davet_kodu from profiller where id = ${kullaniciId}`;
    if (m?.davet_kodu) return m.davet_kodu;
    const yeni = Array.from({ length: 6 }, () => HARFLER[randomInt(HARFLER.length)]).join("");
    try {
      await db`update profiller set davet_kodu = ${yeni} where id = ${kullaniciId} and davet_kodu is null`;
    } catch (e) {
      if ((e as { code?: string }).code !== "23505") throw e; // aynı kod başkasında varsa yeniden dene
    }
  }
  throw new Error("Davet kodu oluşturulamadı");
}

/** Kayıtta: davet koduyla gelen öğrenciyi davet edene bağlar */
export async function davetBagla(kullaniciId: string, hamKod: string) {
  const kod = davetKoduDuzelt(hamKod);
  if (kod.length !== 6) return;
  await sql()`
    update profiller set davet_eden = (select id from profiller where davet_kodu = ${kod} and id <> ${kullaniciId})
    where id = ${kullaniciId} and davet_eden is null and exists (select 1 from profiller where davet_kodu = ${kod} and id <> ${kullaniciId})`;
}

/** Davetle gelmiş ve henüz bölüm üyeliği almamış öğrenciye ödeme ekranında uygulanacak indirim */
export async function davetIndirimi(kullaniciId: string, paket: { tur: string; fiyatKurus: number }): Promise<number> {
  if (paket.tur !== "bolum") return 0;
  const [r] = await sql()<{ uygun: boolean }[]>`
    select p.davet_eden is not null and not exists (
      select 1 from odemeler o left join paketler k on k.id = o.plan
      where o.kullanici_id = p.id and o.durum = 'basarili' and o.canli_ders_id is null and coalesce(k.tur, 'bolum') = 'bolum') as uygun
    from profiller p where p.id = ${kullaniciId}`;
  if (!r?.uygun) return 0;
  return Math.max(0, Math.min(Math.round((paket.fiyatKurus * DAVET_ORAN) / 100), paket.fiyatKurus - EN_AZ_KURUS));
}

export type DavetOzeti = { kod: string; kayit: number; odeyen: number; kazanilanGun: number; bekleyenGun: number };

export async function davetOzeti(kullaniciId: string): Promise<DavetOzeti> {
  const kod = await davetKodu(kullaniciId);
  const [s] = await sql()<Omit<DavetOzeti, "kod">[]>`
    select
      (select count(*)::int from profiller where davet_eden = ${kullaniciId}) as kayit,
      (select count(*)::int from davet_odulleri where davet_eden = ${kullaniciId}) as odeyen,
      (select coalesce(sum(gun), 0)::int from davet_odulleri where davet_eden = ${kullaniciId}) as "kazanilanGun",
      (select bekleyen_odul_gun from profiller where id = ${kullaniciId}) as "bekleyenGun"`;
  return { kod, ...s };
}
