import "server-only";
import { cache } from "react";
import { sql } from "./db";
import { adminMi, erisimVarMi, UCRETSIZ_HAFTA, type Oturum } from "./uyelik";

/**
 * Ders bazında erişim.
 * - Yönetici ve yıllık üyelik (kapsam "tum"): bölümün tüm dersleri.
 * - Dönemlik üyelik (kapsam "secili"): yalnızca bu üyelik için onaylanmış (kilitli) en fazla 8 ders.
 *   Seçim onaylanınca üyelik bitene kadar değiştirilemez; onaylanmadıysa hiçbir ders tam açık değildir.
 * - Üyeliği olmayan: yalnızca her dersin ücretsiz deneme haftası.
 */
export type SecimKaydi = { dersler: string[]; kilitUyelik: string | null };

export const secimKaydi = cache(async (kullaniciId: string): Promise<SecimKaydi | null> => {
  const [r] = await sql()<{ dersler: string[]; kilit_uyelik: string | null }[]>`
    select dersler, kilit_uyelik from ders_secimleri where kullanici_id = ${kullaniciId}`.catch(() => []);
  return r ? { dersler: r.dersler, kilitUyelik: r.kilit_uyelik } : null;
});

/** Dönemlik üyeliğin ders seçimi bu üyelik için onaylanıp kilitlendi mi? */
export async function paketDersleriKilitli(o: Oturum): Promise<boolean> {
  if (o.uyelik.kapsam !== "secili" || !o.uyelik.aktifId) return false;
  return (await secimKaydi(o.kullaniciId))?.kilitUyelik === o.uyelik.aktifId;
}

/** Tam açık dersler: null = hepsi (yönetici/yıllık), küme = yalnızca bunlar */
export async function acikDersler(o: Oturum): Promise<Set<string> | null> {
  if (adminMi(o) || o.uyelik.kapsam === "tum") return null;
  if (!erisimVarMi(o) || !(await paketDersleriKilitli(o))) return new Set();
  return new Set((await secimKaydi(o.kullaniciId))?.dersler ?? []);
}

/** Dersin tamamı (tüm haftalar, sınırsız sınav, yapay zekâ) açık mı? */
export async function dersErisimi(o: Oturum | null, dersId: string): Promise<boolean> {
  if (!o?.profil) return false;
  const acik = await acikDersler(o);
  return acik === null || acik.has(dersId);
}

/** Haftanın konu anlatımı açık mı? (ücretsiz deneme haftası herkese açık) */
export async function dersHaftaErisimi(o: Oturum | null, dersId: string, hafta: number): Promise<boolean> {
  return Boolean(o?.profil) && (hafta === UCRETSIZ_HAFTA || (await dersErisimi(o, dersId)));
}
