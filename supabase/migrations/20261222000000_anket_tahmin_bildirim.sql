-- e-üni GÜNCELLEME 25 (anketler, içerik/telif bildirimi, sınav notu tahmini, başvuru dosyası).
-- Supabase > SQL Editor'da bir kez çalıştırın. Tekrar çalıştırmak sorun çıkarmaz.

-- 1) Anketler: bekleme (fiyat ve alışkanlık, isimsiz), ornek (örnek ders, isimsiz), memnuniyet (üye, kişi başına bir kez)
create table if not exists public.anketler (
  id bigint generated always as identity primary key,
  tur text not null check (tur in ('bekleme', 'ornek', 'memnuniyet')),
  kullanici_id uuid references auth.users(id) on delete cascade,
  cevap jsonb not null default '{}'::jsonb,
  zaman timestamptz not null default now(),
  unique (kullanici_id, tur)
);
create index if not exists anketler_tur on public.anketler (tur, zaman desc);

-- 2) Bekleme listesinden deneme kullanıcısı olmak isteyenler
alter table public.bekleme_listesi add column if not exists pilot boolean not null default false;

-- 3) Ders notu hatası ve telif bildirimi (herkes gönderebilir)
create table if not exists public.icerik_bildirimleri (
  id uuid primary key default gen_random_uuid(),
  tur text not null check (tur in ('hata', 'telif')),
  adres text not null default '' check (char_length(adres) <= 300),
  aciklama text not null check (char_length(aciklama) between 10 and 2000),
  ad text not null default '' check (char_length(ad) <= 120),
  eposta text not null default '' check (char_length(eposta) <= 200),
  durum text not null default 'acik' check (durum in ('acik', 'kapali')),
  olusturulma timestamptz not null default now(),
  kapanma timestamptz
);
create index if not exists icerik_bildirimleri_durum on public.icerik_bildirimleri (durum, olusturulma desc);

-- 4) Sınavdan sonra girilen gerçek not ve o sınav için yapılmış tahmin (tahminin isabeti ölçülür)
alter table public.sinav_takvimi add column if not exists gercek_not smallint check (gercek_not between 0 and 100);
alter table public.sinav_takvimi add column if not exists tahmin_puan smallint check (tahmin_puan between 0 and 100);

-- 5) Yönetim > Başvuru paneli: destek başvurusunun doldurulan metinleri ve bütçe kalemleri
create table if not exists public.basvuru_dosyasi (
  anahtar text primary key check (char_length(anahtar) <= 40),
  deger text not null default '' check (char_length(deger) <= 20000),
  guncelleme timestamptz not null default now()
);

alter table public.anketler enable row level security;
alter table public.icerik_bildirimleri enable row level security;
alter table public.basvuru_dosyasi enable row level security;
revoke all on public.anketler, public.icerik_bildirimleri, public.basvuru_dosyasi from anon, authenticated;
select 'tamam' as sonuc;
