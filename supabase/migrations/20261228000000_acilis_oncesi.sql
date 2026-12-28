-- e-üni · Güncelleme 28: açılış öncesi düzeltmeler
-- Supabase > SQL Editor'da bir kez çalıştırın. Yeniden çalıştırmak sorun çıkarmaz.

-- Şifre sıfırlama kodu
alter table public.dogrulama_kodlari drop constraint if exists dogrulama_kodlari_amac_check;
alter table public.dogrulama_kodlari add constraint dogrulama_kodlari_amac_check check (amac in ('kayit', 'giris', 'sifre'));

select 'tamam' as sonuc;
