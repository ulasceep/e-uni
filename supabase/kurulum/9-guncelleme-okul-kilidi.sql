-- e-üni GÜNCELLEME (okul bilgisi kilidi: üniversite ve bölüm değiştirilemez, sınıf yalnızca ileri alınır).
-- Supabase > SQL Editor'da bir kez çalıştırın. Yanlışlıkla iki kez çalıştırmak sorun çıkarmaz.

-- Okul bilgileri kayıttan sonra kilitlenir: TC, bölüm ve üniversite değiştirilemez; sınıf yalnızca ileri alınabilir.
-- Yalnızca yönetici düzeltmesi (aynı işlemde "set local e_uni.yonetim_duzeltmesi = 'evet'") bu kuralı aşabilir.
-- Tekrar çalıştırılabilir.
create or replace function public.profil_sabit_alanlar() returns trigger language plpgsql as $$
declare
  yonetici boolean := coalesce(current_setting('e_uni.yonetim_duzeltmesi', true), '') = 'evet';
begin
  if new.tc_ozet <> old.tc_ozet then raise exception 'TC değiştirilemez'; end if;
  if new.bolum_id <> old.bolum_id and not yonetici then raise exception 'Bölüm değiştirilemez'; end if;
  if new.universite <> old.universite and not yonetici then raise exception 'Üniversite değiştirilemez'; end if;
  if new.sinif < old.sinif and not yonetici then raise exception 'Sınıf geri alınamaz'; end if;
  return new;
end $$;
