-- e-üni GÜNCELLEME (Kampüs: üniversite içi ders bazlı yardımlaşma).
-- Mevcut kuruluma Supabase > SQL Editor'da bir kez çalıştırın. Yanlışlıkla iki kez çalıştırmak sorun çıkarmaz.

-- Kampüs: öğrencilerin kendi üniversiteleri içinde ders bazlı yardımlaşması.
-- Tekrar çalıştırılabilir (if not exists): mevcut bir kuruluma güvenle uygulanır.

create table if not exists public.kampus_gonderiler (
  id uuid primary key default gen_random_uuid(),
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  universite text not null,
  bolum_id text not null,
  -- 'genel' = bölümün genel alanı; aksi halde ders kimliği
  ders_id text not null,
  tur text not null check (tur in ('soru', 'sinav', 'not', 'grup')),
  baslik text not null check (char_length(baslik) between 3 and 140),
  metin text not null check (char_length(metin) between 1 and 5000),
  -- Sınav deneyimi alanları: {sinav, donem, hoca, tipler[], konular}
  ek jsonb not null default '{}'::jsonb,
  oy integer not null default 0,
  cevap_sayisi integer not null default 0,
  en_iyi_cevap uuid,
  sikayet integer not null default 0,
  gizli boolean not null default false,
  olusturulma timestamptz not null default now()
);
create index if not exists kampus_gonderiler_akis on public.kampus_gonderiler(universite, ders_id, olusturulma desc);
create index if not exists kampus_gonderiler_ders on public.kampus_gonderiler(ders_id, olusturulma desc);
create index if not exists kampus_gonderiler_kullanici on public.kampus_gonderiler(kullanici_id, olusturulma desc);
create index if not exists kampus_gonderiler_sikayet on public.kampus_gonderiler(sikayet) where sikayet > 0;

create table if not exists public.kampus_cevaplar (
  id uuid primary key default gen_random_uuid(),
  gonderi_id uuid not null references public.kampus_gonderiler(id) on delete cascade,
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  metin text not null check (char_length(metin) between 1 and 3000),
  oy integer not null default 0,
  sikayet integer not null default 0,
  gizli boolean not null default false,
  olusturulma timestamptz not null default now()
);
create index if not exists kampus_cevaplar_gonderi on public.kampus_cevaplar(gonderi_id, olusturulma);
create index if not exists kampus_cevaplar_sikayet on public.kampus_cevaplar(sikayet) where sikayet > 0;

-- "Faydalı" oyları: kişi başına hedef başına bir oy
create table if not exists public.kampus_oylar (
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  hedef_id uuid not null,
  primary key (kullanici_id, hedef_id)
);

-- Şikayetler: kişi başına hedef başına bir şikayet; 3 şikayette içerik otomatik gizlenir
create table if not exists public.kampus_sikayetler (
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  hedef_id uuid not null,
  tur text not null check (tur in ('gonderi', 'cevap')),
  neden text not null,
  olusturulma timestamptz not null default now(),
  primary key (kullanici_id, hedef_id)
);

alter table public.kampus_gonderiler enable row level security;
alter table public.kampus_cevaplar enable row level security;
alter table public.kampus_oylar enable row level security;
alter table public.kampus_sikayetler enable row level security;
revoke all on public.kampus_gonderiler, public.kampus_cevaplar, public.kampus_oylar, public.kampus_sikayetler from anon, authenticated;
