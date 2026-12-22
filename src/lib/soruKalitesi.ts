import "server-only";
import { sql } from "./db";
import { onbellekli, onbellekTemizle } from "./onbellek";
import { OLCUM_ICIN_CEVAP, olcumYorumu, type Olcum } from "./soruOlcumu";
import type { Soru, SoruTipi } from "./tipler";

/** Bütün soruların ölçümlerini bitmiş sınavlardan yeniden hesaplar (her gece). Boş cevap, tekrar sınavı ve yönetici sayılmaz. */
export async function soruOlcumleriniGuncelle(): Promise<number> {
  const r = await sql()`
    with satir as (
      select x.id as sinav, x.kullanici_id, x.teslim, c->>'soruId' as soru_id, (c->>'puan')::float8 / 10 as skor
      from sinavlar x join profiller p on p.id = x.kullanici_id and p.rol <> 'admin'
      cross join lateral jsonb_array_elements(x.sonuclar) c
      where x.durum = 'bitti' and x.tur = 'normal' and x.sonuclar is not null and x.cevaplar is not null and c->>'dogruMu' is not null
        and exists (select 1 from jsonb_array_elements(x.cevaplar) v where v->>'soruId' = c->>'soruId' and v->>'secim' is not null)
    ), toplam as (
      select *, sum(skor) over (partition by sinav) as t, count(*) over (partition by sinav) as m from satir
    ), ilk as (
      select distinct on (kullanici_id, soru_id) soru_id, skor, case when m >= 5 then (t - skor) / (m - 1) end as gerisi
      from toplam order by kullanici_id, soru_id, teslim
    )
    insert into soru_olcumleri (soru_id, n, basari, ayirt)
    select i.soru_id, count(*), avg(skor), 
      case when count(gerisi) filter (where skor = 1) >= 5 and count(gerisi) filter (where skor = 0) >= 5
        then avg(gerisi) filter (where skor = 1) - avg(gerisi) filter (where skor = 0) end
    from ilk i join sorular s on s.id = i.soru_id group by i.soru_id having count(*) >= 5
    on conflict (soru_id) do update set n = excluded.n, basari = excluded.basari, ayirt = excluded.ayirt, guncelleme = now()`;
  onbellekTemizle("soruOlcum");
  return r.count;
}

/** Şüpheli ve kaldırılan soruları havuzdan çıkarır, zorluğu ölçülen değerle değiştirir (Güncelleme 26 yoksa dokunmaz) */
export async function olcumleriUygula(sorular: Soru[]): Promise<Soru[]> {
  const satirlar = await onbellekli("soruOlcum", () => sql()<(Olcum & { soru_id: string })[]>`
    select soru_id, n, basari, ayirt, karar from soru_olcumleri where n >= ${OLCUM_ICIN_CEVAP} or karar is not null`).catch(() => []);
  if (!satirlar.length) return sorular;
  const harita = new Map(satirlar.map((s) => [s.soru_id, s]));
  return sorular.flatMap((s) => {
    const o = harita.get(s.id);
    if (!o) return [s];
    const y = olcumYorumu(o, s.tip);
    return y.elendi ? [] : [{ ...s, zorluk: y.zorluk ?? s.zorluk }];
  });
}

export type SupheliSoru = Olcum & { soru_id: string; ders_id: string; hafta: number; tip: SoruTipi; metin: string; siklar: string[]; dogru: number; aciklama: string };
/** Yönetimde karar bekleyen ve kaldırılmış sorular */
export async function supheliSorular(): Promise<SupheliSoru[] | null> {
  const r = await sql()<SupheliSoru[]>`
    select o.soru_id, o.n, o.basari, o.ayirt, o.karar, s.ders_id, s.hafta, s.tip, s.metin, s.siklar, s.dogru, s.aciklama
    from soru_olcumleri o join sorular s on s.id = o.soru_id
    where s.aktif and (o.n >= ${OLCUM_ICIN_CEVAP} or o.karar is not null) and o.karar is distinct from 'dogru' order by o.n desc`.catch(() => null);
  return r && r.filter((s) => olcumYorumu(s, s.tip).elendi);
}

export async function soruKarari(soruId: string, karar: "dogru" | "kaldirildi"): Promise<boolean> {
  const r = await sql()`update soru_olcumleri set karar = ${karar} where soru_id = ${soruId}`;
  onbellekTemizle("soruOlcum");
  return r.count > 0;
}
