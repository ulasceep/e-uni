import "server-only";
import { sql } from "./db";
import type { SinavTuru } from "./calismaPlani";
import { notTahmini, type Gozlem, type Tahmin } from "./tahmin";

/** Öğrencinin verilen derslerdeki puanlanmış bütün cevapları (ders kimliğine göre) */
async function gozlemler(kullaniciId: string, dersIdleri: string[]): Promise<Map<string, Gozlem[]>> {
  const harita = new Map<string, Gozlem[]>();
  if (!dersIdleri.length) return harita;
  const r = await sql()<(Gozlem & { ders_id: string })[]>`
    select x.ders_id, s.hafta, s.tip, s.zorluk, (c->>'puan')::float8 / 10 as skor, x.teslim as zaman
    from sinavlar x cross join lateral jsonb_array_elements(x.sonuclar) c join sorular s on s.id = c->>'soruId'
    where x.kullanici_id = ${kullaniciId} and x.ders_id = any(${dersIdleri}::text[]) and x.durum = 'bitti' and x.teslim is not null
      and not coalesce((c->>'puanlanmadi')::boolean, false)`;
  for (const g of r) harita.set(g.ders_id, [...(harita.get(g.ders_id) ?? []), g]);
  return harita;
}

/** Yaklaşan sınavların tahminleri (sınav kimliğine göre; yeterli cevap yoksa null) */
export async function sinavTahminleri(kullaniciId: string, sinavlar: { id: string; dersId: string; haftalar: number[] }[]): Promise<Map<string, Tahmin | null>> {
  const g = await gozlemler(kullaniciId, [...new Set(sinavlar.map((s) => s.dersId))]);
  const an = new Date();
  return new Map(sinavlar.map((s) => [s.id, notTahmini(s.haftalar, g.get(s.dersId) ?? [], an)]));
}

export type NotBekleyen = { id: string; dersId: string; tur: SinavTuru; tarih: Date };
/** Son 60 günde geçmiş ve notu henüz girilmemiş sınavlar (Güncelleme 25 kurulmadıysa boş) */
export async function notBekleyenler(kullaniciId: string): Promise<NotBekleyen[]> {
  return sql()<NotBekleyen[]>`
    select id, ders_id as "dersId", tur, tarih from sinav_takvimi
    where kullanici_id = ${kullaniciId} and gercek_not is null and tarih < now() and tarih > now() - interval '60 days'
    order by tarih desc limit 5`.catch(() => []);
}

/** Gerçek notu kaydeder. Tahmin yalnızca sınavdan önceki cevaplarla hesaplanır; sonradan çözülenler isabeti şişirmez. */
export async function gercekNotKaydet(kullaniciId: string, id: string, not: number): Promise<{ tahmin: number | null } | null> {
  const [s] = await sql()<{ ders_id: string; haftalar: number[]; tarih: Date }[]>`
    select ders_id, haftalar, tarih from sinav_takvimi where id = ${id} and kullanici_id = ${kullaniciId} and tarih < now()`;
  if (!s) return null;
  const t = notTahmini(s.haftalar, (await gozlemler(kullaniciId, [s.ders_id])).get(s.ders_id) ?? [], s.tarih);
  await sql()`update sinav_takvimi set gercek_not = ${not}, tahmin_puan = ${t?.puan ?? null} where id = ${id} and kullanici_id = ${kullaniciId}`;
  return { tahmin: t?.puan ?? null };
}
