-- e-üni GÜNCELLEME 23 (canlı ders kayıtlarını koru, hoca hesap türü, iade işareti).
-- Supabase > SQL Editor'da bir kez çalıştırın. Tekrar çalıştırmak sorun çıkarmaz.

-- Öğrenci hesabını silse de canlı ders katılımı (gelir ve hocanın hak edişi) kaybolmasın:
-- katılımdaki öğrenci alanı boşalır, kayıt kalır (ödemelerdeki gibi).
alter table public.canli_katilimlar drop constraint if exists canli_katilimlar_pkey;
alter table public.canli_katilimlar alter column kullanici_id drop not null;
alter table public.canli_katilimlar drop constraint if exists canli_katilimlar_tekil;
alter table public.canli_katilimlar add constraint canli_katilimlar_tekil unique (canli_ders_id, kullanici_id);
alter table public.canli_katilimlar drop constraint if exists canli_katilimlar_kullanici_id_fkey;
alter table public.canli_katilimlar add constraint canli_katilimlar_kullanici_id_fkey
  foreign key (kullanici_id) references auth.users(id) on delete set null;

-- Hesap türü: akademisyen hesapları öğrenciden ayrılır (girişte hoca paneline gider)
alter table public.profiller add column if not exists hesap_turu text not null default 'ogrenci';
alter table public.profiller drop constraint if exists profiller_hesap_turu_kontrol;
alter table public.profiller add constraint profiller_hesap_turu_kontrol check (hesap_turu in ('ogrenci', 'hoca'));
update public.profiller set hesap_turu = 'hoca' where id in (select kullanici_id from public.hocalar) and hesap_turu <> 'hoca';

-- İade takibi: yönetici "İade edildi" diye işaretler; iade edilen ödeme gelirden düşer
alter table public.odemeler add column if not exists iade_tarihi timestamptz;
