-- e-üni GÜNCELLEME 24 (canlı ders hatırlatması, hoca ödemeleri, sınav taslakları, yönetim işlem kaydı).
-- Supabase > SQL Editor'da bir kez çalıştırın. Tekrar çalıştırmak sorun çıkarmaz.

-- 1) Canlı ders hatırlatması: her katılımcıya bir kez gönderilir, gönderim zamanı burada tutulur
alter table public.canli_katilimlar add column if not exists hatirlatma timestamptz;

-- 2) Hocalara yapılan ödemeler (ay ay). Hoca hesabı silinse de muhasebe kaydı kalır (ad o anki hâliyle saklanır).
create table if not exists public.hoca_odemeleri (
  id uuid primary key default gen_random_uuid(),
  hoca_id uuid references public.hocalar(kullanici_id) on delete set null,
  hoca_adi text not null default '',
  ay text not null check (ay ~ '^\d{4}-(0[1-9]|1[0-2])$'),
  tutar_kurus integer not null check (tutar_kurus > 0),
  aciklama text not null default '' check (char_length(aciklama) <= 200),
  odeme_tarihi timestamptz not null default now(),
  isleyen uuid references auth.users(id) on delete set null
);
create index if not exists hoca_odemeleri_hoca_ay on public.hoca_odemeleri (hoca_id, ay);

-- 3) Sınav sırasında cevaplar sunucuda da saklanır (sayfa kapanır ya da cihaz değişirse kaldığı yerden devam)
create table if not exists public.sinav_taslaklari (
  sinav_id uuid primary key references public.sinavlar(id) on delete cascade,
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  cevaplar jsonb not null default '{}'::jsonb,
  guncelleme timestamptz not null default now()
);

-- 4) Yönetim işlem kaydı: yönetimden yapılan her değişiklik (kim, ne zaman, ne yaptı)
create table if not exists public.yonetim_kayitlari (
  id bigint generated always as identity primary key,
  yonetici_id uuid references auth.users(id) on delete set null,
  yonetici text not null default '',
  islem text not null check (char_length(islem) between 1 and 60),
  hedef text check (char_length(hedef) <= 200),
  ayrinti jsonb not null default '{}'::jsonb,
  zaman timestamptz not null default now()
);
create index if not exists yonetim_kayitlari_zaman on public.yonetim_kayitlari (zaman desc);

alter table public.hoca_odemeleri enable row level security;
alter table public.sinav_taslaklari enable row level security;
alter table public.yonetim_kayitlari enable row level security;
revoke all on public.hoca_odemeleri, public.sinav_taslaklari, public.yonetim_kayitlari from anon, authenticated;
