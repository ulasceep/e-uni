-- e-üni GÜNCELLEME (öğrencinin kendi ders seçimi).
-- Supabase > SQL Editor'da bir kez çalıştırın. Yanlışlıkla iki kez çalıştırmak sorun çıkarmaz.

-- Öğrencinin kendi seçtiği dersler (kendi bölümünün kataloğundan). Tekrar çalıştırılabilir.
-- Satır yoksa öğrenci henüz seçim yapmamıştır: okul planından önerilen dersler gösterilir.
create table if not exists public.ders_secimleri (
  kullanici_id uuid primary key references auth.users(id) on delete cascade,
  dersler text[] not null default '{}',
  guncelleme timestamptz not null default now()
);
alter table public.ders_secimleri enable row level security;
revoke all on public.ders_secimleri from anon, authenticated;
