-- e-üni · Güncelleme 29: biten konuların hesapta tutulması
-- Supabase > SQL Editor'da bir kez çalıştırın. Yeniden çalıştırmak sorun çıkarmaz.

-- Öğrencinin "Anladım" dediği konular (notun başlık kimlikleri)
alter table public.konu_goruntulemeler add column if not exists biten text[] not null default '{}';

select 'tamam' as sonuc;
