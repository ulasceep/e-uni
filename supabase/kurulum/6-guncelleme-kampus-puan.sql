-- e-üni GÜNCELLEME (Kampüs: 5 yıldızlı puanlama, çalışma grubu kaldırıldı). 5-guncelleme-kampus.sql'den SONRA çalıştırın.
-- Supabase > SQL Editor'da bir kez çalıştırın. Yanlışlıkla iki kez çalıştırmak sorun çıkarmaz.

-- Kampüs: "faydalı" oyu yerine 5 yıldızlı puanlama; çalışma grubu türü kaldırıldı; paylaşımlar yalnızca aynı üniversiteye açık.
-- Tekrar çalıştırılabilir.

alter table public.kampus_gonderiler add column if not exists puan_toplam integer not null default 0;
alter table public.kampus_gonderiler add column if not exists puan_sayisi integer not null default 0;
alter table public.kampus_cevaplar add column if not exists puan_toplam integer not null default 0;
alter table public.kampus_cevaplar add column if not exists puan_sayisi integer not null default 0;

-- Kişi başına içerik başına bir puan (1-5); sonradan değiştirilebilir
create table if not exists public.kampus_puanlar (
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  hedef_id uuid not null,
  puan smallint not null check (puan between 1 and 5),
  olusturulma timestamptz not null default now(),
  primary key (kullanici_id, hedef_id)
);
alter table public.kampus_puanlar enable row level security;
revoke all on public.kampus_puanlar from anon, authenticated;

drop table if exists public.kampus_oylar;
alter table public.kampus_gonderiler drop column if exists oy;
alter table public.kampus_cevaplar drop column if exists oy;

-- Çalışma grubu paylaşımları not olarak kalır
update public.kampus_gonderiler set tur = 'not' where tur = 'grup';
alter table public.kampus_gonderiler drop constraint if exists kampus_gonderiler_tur_check;
alter table public.kampus_gonderiler add constraint kampus_gonderiler_tur_check check (tur in ('soru', 'sinav', 'not'));
