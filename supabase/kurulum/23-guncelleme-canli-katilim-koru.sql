-- e-üni GÜNCELLEME 23 (canlı ders kayıtlarını koru).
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
