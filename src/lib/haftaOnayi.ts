import "server-only";
import { createHash } from "node:crypto";
import { sql } from "./db";
import { icerikKimligi } from "./depo";

/** Notun özeti: not değişince eski onay geçerli sayılmaz */
const ozet = (not: string) => createHash("sha256").update(not).digest("hex").slice(0, 32);

export type HaftaOnayi = { ad: string | null }; // ad: hoca adının görünmesine izin verdiyse "Dr. Ad Soyad, Kurum"

/** Haftanın geçerli akademisyen onayları (yalnızca onaylı hocalar, notun bugünkü hâli için) */
export async function haftaOnaylari(dersId: string, hafta: number, not: string): Promise<HaftaOnayi[]> {
  return sql()<HaftaOnayi[]>`
    select case when o.ad_goster then concat_ws(', ', concat_ws(' ', h.unvan, p.ad, p.soyad), h.kurum) end as ad
    from hafta_onaylari o join hocalar h on h.kullanici_id = o.hoca_id and h.durum = 'onayli' left join profiller p on p.id = h.kullanici_id
    where o.icerik_id = ${icerikKimligi(dersId)} and o.hafta = ${hafta} and o.ozet = ${ozet(not)} order by o.zaman`.catch(() => []);
}

/** Hocanın kontrol ettiği haftalar: "içerik:hafta" → not o günden beri aynı mı, adı görünsün mü */
export async function hocaOnaylari(hocaId: string): Promise<Map<string, { ozet: string; adGoster: boolean }>> {
  const r = await sql()<{ k: string; ozet: string; ad_goster: boolean }[]>`select icerik_id || ':' || hafta as k, ozet, ad_goster from hafta_onaylari where hoca_id = ${hocaId}`.catch(() => []);
  return new Map(r.map((x) => [x.k, { ozet: x.ozet, adGoster: x.ad_goster }]));
}
export const onayGecerli = (kayit: { ozet: string } | undefined, not: string) => kayit?.ozet === ozet(not);

export async function haftaOnayla(hocaId: string, dersId: string, hafta: number, not: string, adGoster: boolean): Promise<void> {
  await sql()`
    insert into hafta_onaylari (icerik_id, hafta, hoca_id, ozet, ad_goster) values (${icerikKimligi(dersId)}, ${hafta}, ${hocaId}, ${ozet(not)}, ${adGoster})
    on conflict (icerik_id, hafta, hoca_id) do update set ozet = excluded.ozet, ad_goster = excluded.ad_goster, zaman = now()`;
}

/** Hoca hata bulursa: varsa onayı kalkar, düzeltme yönetimdeki "Hata ve telif" listesine düşer */
export async function duzeltmeIste(hoca: { id: string; ad: string; eposta: string }, dersId: string, yer: string, hafta: number, aciklama: string): Promise<void> {
  await sql().begin(async (tx) => {
    await tx`delete from hafta_onaylari where hoca_id = ${hoca.id} and icerik_id = ${icerikKimligi(dersId)} and hafta = ${hafta}`;
    await tx`insert into icerik_bildirimleri (tur, adres, aciklama, ad, eposta) values ('hata', ${yer}, ${aciklama}, ${hoca.ad.slice(0, 120)}, ${hoca.eposta.slice(0, 200)})`;
  });
}
