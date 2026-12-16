import "server-only";
import { sql } from "./db";

/**
 * Yönetim > Ziyaretçiler. "Ziyaretçi" günlük tekildir (özet her gün değiştiği için aynı kişi farklı günlerde ayrı sayılır).
 * Tablo henüz kurulmadıysa (güncelleme 16) null döner.
 */
export async function ziyaretRaporu(gun: number) {
  const db = sql();
  const bugun = db`(now() at time zone 'Europe/Istanbul')::date`;
  const bas = db`(now() at time zone 'Europe/Istanbul')::date - ${gun - 1}::int`;
  try {
    const [gunluk, [ozet], [huni], sayfalar, kaynaklar, cihazlar] = await Promise.all([
      db<{ gun: string; ziyaretci: number; goruntuleme: number }[]>`
        select to_char(g, 'YYYY-MM-DD') as gun, count(distinct z.ziyaretci)::int as ziyaretci, count(z.id)::int as goruntuleme
        from generate_series(${bas}, ${bugun}, interval '1 day') g
        left join ziyaretler z on z.gun = g::date
        group by g order by g`,
      db<{ bugun: number; dun: number; ziyaretci: number; goruntuleme: number }[]>`
        select
          (select count(distinct ziyaretci)::int from ziyaretler where gun = ${bugun}) as bugun,
          (select count(distinct ziyaretci)::int from ziyaretler where gun = ${bugun} - 1) as dun,
          (select count(distinct (gun, ziyaretci))::int from ziyaretler where gun >= ${bas}) as ziyaretci,
          (select count(*)::int from ziyaretler where gun >= ${bas}) as goruntuleme`,
      db<{ ziyaretci: number; kayit_sayfasi: number; kayit: number; odeme_sayfasi: number; odeme: number }[]>`
        select
          (select count(distinct (gun, ziyaretci))::int from ziyaretler where gun >= ${bas}) as ziyaretci,
          (select count(distinct (gun, ziyaretci))::int from ziyaretler where gun >= ${bas} and yol = '/kayit') as kayit_sayfasi,
          (select count(*)::int from profiller where rol = 'ogrenci' and (olusturulma at time zone 'Europe/Istanbul')::date >= ${bas}) as kayit,
          (select count(distinct (gun, ziyaretci))::int from ziyaretler where gun >= ${bas} and yol = '/odeme') as odeme_sayfasi,
          (select count(distinct kullanici_id)::int from odemeler where durum = 'basarili' and saglayici = 'paytr' and canli_ders_id is null and (olusturulma at time zone 'Europe/Istanbul')::date >= ${bas}) as odeme`,
      db<{ yol: string; goruntuleme: number; ziyaretci: number }[]>`
        select yol, count(*)::int as goruntuleme, count(distinct (gun, ziyaretci))::int as ziyaretci
        from ziyaretler where gun >= ${bas} group by yol order by ziyaretci desc, goruntuleme desc limit 15`,
      db<{ kaynak: string; ziyaretci: number }[]>`
        select coalesce(kaynak, 'doğrudan') as kaynak, count(distinct (gun, ziyaretci))::int as ziyaretci
        from ziyaretler where gun >= ${bas} group by 1 order by 2 desc limit 10`,
      db<{ cihaz: string; ziyaretci: number }[]>`
        select coalesce(cihaz, 'bilinmiyor') as cihaz, count(distinct (gun, ziyaretci))::int as ziyaretci
        from ziyaretler where gun >= ${bas} group by 1 order by 2 desc`,
    ]);
    return { gunluk, ozet, huni, sayfalar, kaynaklar, cihazlar };
  } catch (e) {
    console.error("ziyaret raporu:", (e as Error).message);
    return null;
  }
}

/** Genel bakış kartı için bugünkü tekil ziyaretçi (tablo yoksa null) */
export async function bugunkuZiyaretci(): Promise<number | null> {
  const [r] = await sql()<{ n: number }[]>`
    select count(distinct ziyaretci)::int as n from ziyaretler where gun = (now() at time zone 'Europe/Istanbul')::date`.catch(() => [null]);
  return r?.n ?? null;
}
