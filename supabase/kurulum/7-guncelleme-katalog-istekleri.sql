-- e-üni GÜNCELLEME (“Üniversitem / bölümüm listede yok” bildirimleri).
-- Supabase > SQL Editor'da bir kez çalıştırın. Yanlışlıkla iki kez çalıştırmak sorun çıkarmaz.

-- Listede bulamadığı üniversiteyi / bölümü kendisi yazan öğrenciler: kimse kayıt dışında kalmasın,
-- yönetici bu istekleri görüp kataloğa ekler. Tekrar çalıştırılabilir.

alter table public.profiller add column if not exists bolum_ozel_ad text;

create table if not exists public.katalog_istekleri (
  id uuid primary key default gen_random_uuid(),
  kullanici_id uuid references auth.users(id) on delete set null,
  tur text not null check (tur in ('universite', 'bolum')),
  ad text not null check (char_length(ad) between 2 and 120),
  duzey text check (duzey in ('lisans', 'onlisans')),
  universite text,
  cozuldu boolean not null default false,
  olusturulma timestamptz not null default now()
);
create index if not exists katalog_istekleri_acik on public.katalog_istekleri(cozuldu, olusturulma desc);
alter table public.katalog_istekleri enable row level security;
revoke all on public.katalog_istekleri from anon, authenticated;
