-- e-üni GÜNCELLEME 16 (kısa kayıt: T.C. Kimlik ödemede; cayma onayı; ziyaretçi istatistikleri).
-- Supabase > SQL Editor'da bir kez çalıştırın. Tekrar çalıştırmak sorun çıkarmaz.
-- Kısa kayıt: T.C. Kimlik ve doğum yılı kayıtta değil, ilk satın almada istenir (boş olabilir; dolunca değiştirilemez).
alter table public.profiller alter column tc_ozet drop not null;
alter table public.profiller alter column dogum_yili drop not null;
create or replace function public.profil_sabit_alanlar() returns trigger language plpgsql as $$
declare
  yonetici boolean := coalesce(current_setting('e_uni.yonetim_duzeltmesi', true), '') = 'evet';
begin
  if old.tc_ozet is not null and new.tc_ozet is distinct from old.tc_ozet then raise exception 'TC değiştirilemez'; end if;
  if new.bolum_id <> old.bolum_id and not yonetici then raise exception 'Bölüm değiştirilemez'; end if;
  if new.universite <> old.universite and not yonetici then raise exception 'Üniversite değiştirilemez'; end if;
  if new.sinif < old.sinif and not yonetici then raise exception 'Sınıf geri alınamaz'; end if;
  return new;
end $$;

-- Dijital içerikte cayma hakkının sona ermesine verilen onayın zamanı (ödeme başlatılırken)
alter table public.odemeler add column if not exists cayma_onay timestamptz;

-- Ziyaretçi sayımı (yönetim > Ziyaretçiler). Kişisel veri yok: ziyaretçi, her gün değişen geri çevrilemez bir özet.
create table if not exists public.ziyaretler (
  id bigserial primary key,
  zaman timestamptz not null default now(),
  gun date not null,
  ziyaretci text not null,
  yol text not null,
  kaynak text,
  cihaz text
);
create index if not exists ziyaretler_gun on public.ziyaretler(gun);
alter table public.ziyaretler enable row level security;
revoke all on public.ziyaretler from anon, authenticated;
select 'tamam' as sonuc;
