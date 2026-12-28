-- e-üni · Güncelleme 28: açılış öncesi düzeltmeler
-- Supabase > SQL Editor'da bir kez çalıştırın. Yeniden çalıştırmak sorun çıkarmaz.

-- Şifre sıfırlama kodu
alter table public.dogrulama_kodlari drop constraint if exists dogrulama_kodlari_amac_check;
alter table public.dogrulama_kodlari add constraint dogrulama_kodlari_amac_check check (amac in ('kayit', 'giris', 'sifre'));

-- Sipariş: fatura bilgileri ve onaylanan sözleşme metni (hesap silinse de siparişte kalır)
alter table public.odemeler
  add column if not exists alici_ad text,
  add column if not exists alici_eposta text,
  add column if not exists alici_telefon text,
  add column if not exists alici_adres text,
  add column if not exists sozlesme_onay timestamptz,
  add column if not exists sozlesme_metni text;

select 'tamam' as sonuc;
