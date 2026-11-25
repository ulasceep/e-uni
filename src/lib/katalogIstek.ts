import "server-only";
import { sql } from "./db";
import { universiteler } from "./katalog";

/** Listede olmayan üniversite / bölüm adı için izin verilen karakterler */
const OZEL_AD = /^[\p{L}\p{N}][\p{L}\p{N} .,'’()&/-]{1,118}[\p{L}\p{N}.)]$/u;

export const listedeMi = (ad: string) => universiteler.some((u) => u.ad === ad);
export const ozelAdGecerliMi = (ad: string) => OZEL_AD.test(ad.trim());
/** Bölümü listede olmayanlar için yer tutucu programlar (bkz. scripts/katalog/olustur.py) */
export const DIGER_BOLUMLER = ["diger-lisans", "diger-onlisans"] as const;
export const digerBolumMu = (id: string) => (DIGER_BOLUMLER as readonly string[]).includes(id);

/**
 * Üniversite seçimini doğrular. Listeden seçilmişse olduğu gibi kabul edilir;
 * "listede yok" denmişse ad biçim olarak kontrol edilir. Hata mesajı ya da null döner.
 */
export function universiteSorunu(ad: string, ozel: boolean): string | null {
  if (listedeMi(ad)) return null;
  if (!ozel) return "Üniversiteni listeden seç ya da “Üniversitem listede yok”a tıklayıp adını yaz.";
  if (!ozelAdGecerliMi(ad) || ad.trim().length < 5) return "Üniversitenin tam adını yaz (ör. “… Üniversitesi”).";
  return null;
}

type Tx = ReturnType<typeof sql>;
export async function istekKaydet(db: Tx, kullaniciId: string, i: { tur: "universite" | "bolum"; ad: string; duzey?: "lisans" | "onlisans"; universite?: string }) {
  await db`insert into katalog_istekleri (kullanici_id, tur, ad, duzey, universite)
           values (${kullaniciId}, ${i.tur}, ${i.ad.trim()}, ${i.duzey ?? null}, ${i.universite ?? null})`;
}

export type KatalogIstegi = { tur: "universite" | "bolum"; ad: string; duzey: string | null; ogrenci: number; universiteler: string[]; son: Date };

/** Yönetim: henüz kataloğa eklenmemiş istekler, aynı ada göre gruplanmış */
export async function acikIstekler(): Promise<KatalogIstegi[]> {
  const r = await sql()<{ tur: "universite" | "bolum"; ad: string; duzey: string | null; ogrenci: number; universiteler: string[]; son: Date }[]>`
    select tur, ad, max(duzey) as duzey, count(*)::int as ogrenci,
      array_remove(array_agg(distinct universite), null) as universiteler, max(olusturulma) as son
    from katalog_istekleri where not cozuldu
    group by tur, lower(ad), ad order by count(*) desc, max(olusturulma) desc limit 100`;
  return r;
}

export async function istegiKapat(tur: "universite" | "bolum", ad: string): Promise<void> {
  await sql()`update katalog_istekleri set cozuldu = true where tur = ${tur} and lower(ad) = lower(${ad})`;
}
