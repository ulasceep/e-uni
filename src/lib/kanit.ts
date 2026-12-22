import "server-only";
import { sql } from "./db";

export type Kanit = {
  icerik: { ders: number; hafta: number; soru: number };
  bekleme: { kisi: number; okul: number; pilot: number };
  ziyaret: number;
  kullanim: { kayit: number; etkin: number; haftalik: number; sinav: number; soru: number; donusTaban: number; donus: number };
  gelir: { odeyen: number; netKurus: number };
  odeme: Record<string, number>; yollar: Record<string, number>; uzuntu: Record<string, number>; yarar: Record<string, number>;
  tahmin: { n: number; sapma: number | null; aralik10: number };
  kalite: { hata: number; hataKapali: number; telif: number; telifKapali: number };
};

/**
 * Başvurularda kanıt olarak kullanılacak ölçümler. Hepsi veritabanından sayılır; yönetici hesapları hariçtir.
 * Güncelleme 25 kurulmadıysa null döner.
 */
export async function kanitRaporu(): Promise<Kanit | null> {
  const db = sql();
  const dagilim = (r: { k: string; n: number }[]) => Object.fromEntries(r.map((x) => [x.k, x.n]));
  const secim = (tur: string, alan: string) => db<{ k: string; n: number }[]>`select cevap->>${alan} as k, count(*)::int as n from anketler where tur = ${tur} group by 1`;
  try {
    const [[icerik], [bekleme], [z], [kullanim], [gelir], odeme, yollar, uzuntu, yarar, [tahmin], [kalite]] = await Promise.all([
      db<Kanit["icerik"][]>`
        select count(distinct m.ders_id)::int as ders, count(*)::int as hafta, (select count(*)::int from sorular where aktif) as soru
        from mufredatlar m cross join lateral jsonb_array_elements(m.haftalar) h where coalesce(h->>'not', '') <> ''`,
      db<Kanit["bekleme"][]>`select count(*)::int as kisi, count(distinct universite)::int as okul, count(*) filter (where pilot)::int as pilot from bekleme_listesi`,
      db<{ n: number }[]>`select count(distinct ziyaretci)::int as n from ziyaretler where gun > (now() at time zone 'Europe/Istanbul')::date - 30`,
      db<Kanit["kullanim"][]>`
        with ogr as (select id, olusturulma from profiller where rol <> 'admin'),
        etk as (
          select s.kullanici_id as id, s.teslim as zaman from sinavlar s join ogr on ogr.id = s.kullanici_id where s.durum = 'bitti' and s.teslim is not null
          union all select k.kullanici_id, z.zaman from konu_goruntulemeler k join ogr on ogr.id = k.kullanici_id cross join lateral (values (k.ilk), (k.son)) z(zaman) where k.tur = 'not'
        ),
        taban as (select * from ogr where olusturulma < now() - interval '14 days')
        select (select count(*)::int from ogr) as kayit,
          (select count(distinct id)::int from etk) as etkin,
          (select count(distinct id)::int from etk where zaman > now() - interval '7 days') as haftalik,
          (select count(*)::int from sinavlar s join ogr on ogr.id = s.kullanici_id where s.durum = 'bitti') as sinav,
          (select coalesce(sum(jsonb_array_length(s.sonuclar)), 0)::int from sinavlar s join ogr on ogr.id = s.kullanici_id where s.durum = 'bitti' and s.sonuclar is not null) as soru,
          (select count(*)::int from taban) as "donusTaban",
          (select count(*)::int from taban t where exists (select 1 from etk e where e.id = t.id and e.zaman between t.olusturulma + interval '7 days' and t.olusturulma + interval '14 days')) as donus`,
      db<Kanit["gelir"][]>`
        select count(distinct o.kullanici_id)::int as odeyen, coalesce(sum(o.tutar_kurus), 0)::int as "netKurus"
        from odemeler o left join profiller p on p.id = o.kullanici_id
        where o.durum = 'basarili' and o.saglayici = 'paytr' and o.iade_tarihi is null and coalesce(p.rol, '') <> 'admin'`,
      secim("bekleme", "odeme"),
      db<{ k: string; n: number }[]>`select y as k, count(*)::int as n from anketler cross join lateral jsonb_array_elements_text(cevap->'yollar') y where tur = 'bekleme' group by 1`,
      secim("memnuniyet", "uzuntu"),
      secim("ornek", "yarar"),
      db<Kanit["tahmin"][]>`
        select count(*)::int as n, avg(abs(t.gercek_not - t.tahmin_puan))::float8 as sapma, count(*) filter (where abs(t.gercek_not - t.tahmin_puan) <= 10)::int as aralik10
        from sinav_takvimi t join profiller p on p.id = t.kullanici_id where p.rol <> 'admin' and t.gercek_not is not null and t.tahmin_puan is not null`,
      db<Kanit["kalite"][]>`
        select (select count(*)::int from soru_hatalari) + count(*) filter (where tur = 'hata')::int as hata,
          (select count(*)::int from soru_hatalari where durum = 'kapali') + count(*) filter (where tur = 'hata' and durum = 'kapali')::int as "hataKapali",
          count(*) filter (where tur = 'telif')::int as telif, count(*) filter (where tur = 'telif' and durum = 'kapali')::int as "telifKapali"
        from icerik_bildirimleri`,
    ]);
    return { icerik, bekleme, ziyaret: z.n, kullanim, gelir, odeme: dagilim(odeme), yollar: dagilim(yollar), uzuntu: dagilim(uzuntu), yarar: dagilim(yarar), tahmin, kalite };
  } catch (e) {
    console.error("Kanıt raporu:", e);
    return null;
  }
}

export type AnketYorumu = { tur: string; metin: string; zaman: Date };
/** Örnek ders ve memnuniyet anketlerinde yazılan son görüşler (isimsiz) */
export const anketYorumlari = () => sql()<AnketYorumu[]>`
  select tur, cevap->>'metin' as metin, zaman from anketler where coalesce(cevap->>'metin', '') <> '' order by zaman desc limit 30`.catch(() => [] as AnketYorumu[]);
