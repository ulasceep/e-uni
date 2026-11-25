import "server-only";
import { sql } from "./db";
import { satisaHazirBolumIdleri } from "./depo";

export type SatisAyari = "otomatik" | "acik" | "kapali";

/** Yöneticinin elle verdiği kararlar (satırı olmayan bölümler "otomatik") */
export async function satisAyarlari(): Promise<Map<string, boolean>> {
  const r = await sql()<{ bolum_id: string; acik: boolean }[]>`select bolum_id, acik from bolum_satis`.catch(() => []);
  return new Map(r.map((x) => [x.bolum_id, x.acik]));
}

/**
 * Bölümde üyelik satışı açık mı? Yönetici elle karar verdiyse o geçerli;
 * vermediyse bölümde baştan sona hazır en az bir ders varsa açık, yoksa kapalı (boş ya da yarım bölüme para alınmaz).
 */
export async function satisAcikMi(bolumId: string): Promise<{ acik: boolean; ayar: SatisAyari }> {
  const [elle, hazir] = await Promise.all([satisAyarlari(), satisaHazirBolumIdleri().catch(() => new Set<string>())]);
  if (elle.has(bolumId)) return { acik: elle.get(bolumId)!, ayar: elle.get(bolumId) ? "acik" : "kapali" };
  return { acik: hazir.has(bolumId), ayar: "otomatik" };
}

export async function satisAyarla(bolumId: string, ayar: SatisAyari): Promise<void> {
  if (ayar === "otomatik") await sql()`delete from bolum_satis where bolum_id = ${bolumId}`;
  else await sql()`insert into bolum_satis (bolum_id, acik) values (${bolumId}, ${ayar === "acik"})
                   on conflict (bolum_id) do update set acik = excluded.acik, guncelleme = now()`;
}

export const SATIS_KAPALI_MESAJI = "Bölümünün ders içerikleri hazırlanıyor; üyelik satışı içerikler eklenince açılacak. Bu sırada Kampüs'ü, sınav takvimini ve ücretsiz deneme derslerini kullanabilirsin.";
