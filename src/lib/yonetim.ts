import "server-only";
import { sql } from "./db";
import { iadeKolonuVar } from "./canliDers";

export async function genelIstatistik() {
  const db = sql();
  // İade edilen ödemeler gelirden düşer (SQL 23 kurulmadıysa filtre uygulanmaz)
  const iadesiz = (await iadeKolonuVar()) ? db`and iade_tarihi is null` : db``;
  const [r] = await db<{
    ogrenci: number; aktif_uye: number; bugun_kayit: number; hafta_kayit: number; gelir_ay: number; gelir_toplam: number;
    sinav_bugun: number; sinav_toplam: number; bekleyen_odeme: number;
  }[]>`
    select
      (select count(*)::int from profiller) as ogrenci,
      (select count(distinct kullanici_id)::int from uyelikler where baslangic <= now() and bitis > now()) as aktif_uye,
      (select count(*)::int from profiller where olusturulma >= date_trunc('day', (now() at time zone 'Europe/Istanbul')) at time zone 'Europe/Istanbul') as bugun_kayit,
      (select count(*)::int from profiller where olusturulma >= now() - interval '7 days') as hafta_kayit,
      (select coalesce(sum(tutar_kurus), 0)::int from odemeler where durum = 'basarili' and saglayici = 'paytr' ${iadesiz} and tamamlanma >= date_trunc('month', (now() at time zone 'Europe/Istanbul')) at time zone 'Europe/Istanbul') as gelir_ay,
      (select coalesce(sum(tutar_kurus), 0)::int from odemeler where durum = 'basarili' and saglayici = 'paytr' ${iadesiz}) as gelir_toplam,
      (select count(*)::int from sinavlar where baslangic >= date_trunc('day', (now() at time zone 'Europe/Istanbul')) at time zone 'Europe/Istanbul') as sinav_bugun,
      (select count(*)::int from sinavlar) as sinav_toplam,
      (select count(*)::int from odemeler where durum = 'bekliyor' and olusturulma < now() - interval '1 hour') as bekleyen_odeme`;
  return r;
}

export async function gunlukKayitlar(gun = 30) {
  return sql()<{ gun: string; kayit: number; sinav: number }[]>`
    select to_char(g, 'YYYY-MM-DD') as gun,
      (select count(*)::int from profiller where (olusturulma at time zone 'Europe/Istanbul')::date = g::date) as kayit,
      (select count(*)::int from sinavlar where (baslangic at time zone 'Europe/Istanbul')::date = g::date) as sinav
    from generate_series((now() at time zone 'Europe/Istanbul')::date - (${gun}::int - 1), (now() at time zone 'Europe/Istanbul')::date, interval '1 day') g order by g`;
}

export type OgrenciSatiri = {
  id: string; ad: string; soyad: string; eposta: string; universite: string; bolum_id: string; sinif: number; rol: string;
  olusturulma: Date; uyelik_bitis: Date | null; aktif: boolean; sinav_sayisi: number;
};

export async function ogrenciler(p: { arama?: string; durum?: "aktif" | "pasif" | "admin"; sayfa: number; boyut: number }) {
  const db = sql();
  // I, İ ve ı aynı harf sayılır ("Işıl" aramada kaybolmasın)
  const ara = p.arama?.trim() ? `%${p.arama.trim().replace(/[Iİı]/g, "i").toLowerCase()}%` : null;
  const satirlar = await db<(OgrenciSatiri & { toplam: number })[]>`
    with t as (
      select pr.id, pr.ad, pr.soyad, u.email as eposta, pr.universite, pr.bolum_id, pr.sinif, pr.rol, pr.olusturulma,
        (select max(bitis) from uyelikler m where m.kullanici_id = pr.id) as uyelik_bitis,
        exists (select 1 from uyelikler m where m.kullanici_id = pr.id and m.baslangic <= now() and m.bitis > now()) as aktif,
        (select count(*)::int from sinavlar s where s.kullanici_id = pr.id) as sinav_sayisi
      from profiller pr join auth.users u on u.id = pr.id
      where (${ara}::text is null or lower(translate(pr.ad || ' ' || pr.soyad || ' ' || u.email || ' ' || pr.universite, 'Iİı', 'iii')) like ${ara})
    )
    select *, count(*) over ()::int as toplam from t
    where (${p.durum ?? null}::text is null
      or (${p.durum ?? null} = 'aktif' and aktif) or (${p.durum ?? null} = 'pasif' and not aktif) or (${p.durum ?? null} = 'admin' and rol = 'admin'))
    order by olusturulma desc
    limit ${p.boyut} offset ${(p.sayfa - 1) * p.boyut}`;
  return { satirlar, toplam: satirlar[0]?.toplam ?? 0 };
}

export async function ogrenciDetay(id: string) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const db = sql();
  const [o] = await db<(OgrenciSatiri & { dogum_yili: number | null; kimlikli: boolean; yabanci: boolean; kimlik_inceleme: boolean; dersKilitli: boolean })[]>`
    select pr.id, pr.ad, pr.soyad, u.email as eposta, pr.universite, pr.bolum_id, pr.sinif, pr.rol, pr.olusturulma, pr.dogum_yili, pr.tc_ozet is not null as kimlikli, pr.yabanci, pr.kimlik_inceleme,
      (select max(bitis) from uyelikler m where m.kullanici_id = pr.id) as uyelik_bitis,
      exists (select 1 from uyelikler m where m.kullanici_id = pr.id and m.baslangic <= now() and m.bitis > now()) as aktif,
      exists (select 1 from ders_secimleri d join uyelikler m on m.id = d.kilit_uyelik where d.kullanici_id = pr.id and m.bitis > now()) as "dersKilitli",
      (select count(*)::int from sinavlar s where s.kullanici_id = pr.id) as sinav_sayisi
    from profiller pr join auth.users u on u.id = pr.id where pr.id = ${id}`;
  if (!o) return null;
  const [uyelikler, odemeler] = await Promise.all([
    db<{ paket_ad: string; baslangic: Date; bitis: Date }[]>`select paket_ad, baslangic, bitis from uyelikler where kullanici_id = ${id} order by baslangic desc`,
    db<OdemeSatiri[]>`select merchant_oid, paket_ad, tutar_kurus, durum, saglayici, olusturulma, null::text as eposta, null::text as ad_soyad from odemeler where kullanici_id = ${id} order by olusturulma desc`,
  ]);
  return { ...o, uyelikler, odemeler };
}

export type OdemeSatiri = {
  merchant_oid: string; paket_ad: string; tutar_kurus: number; durum: string; saglayici: string; olusturulma: Date;
  eposta: string | null; ad_soyad: string | null;
};

/** durum: basarili | bekliyor | basarisiz | iade (iade edildi diye işaretlenenler) */
export async function odemeler(p: { durum?: string; sayfa: number; boyut: number }) {
  const db = sql();
  const iadeVar = await iadeKolonuVar();
  const iadeSutunu = iadeVar ? db`o.iade_tarihi` : db`null::timestamptz`;
  const filtre = p.durum === "iade" ? (iadeVar ? db`o.iade_tarihi is not null` : db`false`) : p.durum ? db`o.durum = ${p.durum}` : db`true`;
  const satirlar = await db<(OdemeSatiri & { kullanici_id: string | null; iade_tarihi: Date | null; toplam: number })[]>`
    select o.merchant_oid, o.paket_ad, o.tutar_kurus, o.durum, o.saglayici, o.olusturulma, o.kullanici_id, ${iadeSutunu} as iade_tarihi,
      u.email as eposta, pr.ad || ' ' || pr.soyad as ad_soyad, count(*) over ()::int as toplam
    from odemeler o left join auth.users u on u.id = o.kullanici_id left join profiller pr on pr.id = o.kullanici_id
    where ${filtre}
    order by o.olusturulma desc limit ${p.boyut} offset ${(p.sayfa - 1) * p.boyut}`;
  return { satirlar, toplam: satirlar[0]?.toplam ?? 0 };
}

export type OdemeOzeti = { adet: number; brutKurus: number; iadeAdet: number; iadeKurus: number; netKurus: number };
/** Başarılı ödemelerin toplamı, iade edilenler ve net gelir; ay verilirse (YYYY-AA, Türkiye saati) yalnızca o ay */
export async function odemeOzeti(ay?: string): Promise<OdemeOzeti> {
  const db = sql();
  const iade = (await iadeKolonuVar()) ? db`o.iade_tarihi is not null` : db`false`;
  const [r] = await db<{ adet: number; brut: number; iade_adet: number; iade: number }[]>`
    select count(*)::int as adet, coalesce(sum(o.tutar_kurus), 0)::bigint::int as brut,
      count(*) filter (where ${iade})::int as iade_adet, coalesce(sum(o.tutar_kurus) filter (where ${iade}), 0)::bigint::int as iade
    from odemeler o
    where o.durum = 'basarili' and (${ay ?? null}::text is null or to_char(o.olusturulma at time zone 'Europe/Istanbul', 'YYYY-MM') = ${ay ?? null})`;
  return { adet: r.adet, brutKurus: r.brut, iadeAdet: r.iade_adet, iadeKurus: r.iade, netKurus: r.brut - r.iade };
}

/** Son N günde kayıtların geldiği kaynaklar ve bunlardan kaçının ücretli üye olduğu */
export async function kayitKaynaklari(gun = 30): Promise<{ kaynak: string; kayit: number; uye: number }[]> {
  return sql()<{ kaynak: string; kayit: number; uye: number }[]>`
    select
      coalesce(nullif(p.kaynak->>'kaynak', ''), case when p.kaynak->>'ref' is not null then 'ref: ' || (p.kaynak->>'ref') end,
               nullif(p.kaynak->>'yonlendiren', ''), 'doğrudan / bilinmiyor')
        || coalesce(' · ' || nullif(p.kaynak->>'kampanya', ''), '') as kaynak,
      count(*)::int as kayit,
      count(*) filter (where exists (select 1 from uyelikler u where u.kullanici_id = p.id and u.odeme_oid is not null))::int as uye
    from profiller p
    where p.olusturulma > now() - make_interval(days => ${gun}) and p.rol <> 'admin'
    group by 1 order by 2 desc limit 30`;
}
