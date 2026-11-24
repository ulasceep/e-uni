-- e-üni GÜNCELLEME (e-üni Asistan: not yükleme → özet, ezber kartları, örnek vize).
-- Mevcut kuruluma Supabase > SQL Editor'da bir kez çalıştırın. Yanlışlıkla iki kez çalıştırmak sorun çıkarmaz.

-- e-üni Asistan: öğrencinin yüklediği notlardan özet, ezber kartları ve örnek vize üretimi.
-- Tekrar çalıştırılabilir (if not exists): mevcut bir kuruluma güvenle uygulanır.

create table if not exists public.kisisel_notlar (
  id uuid primary key default gen_random_uuid(),
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  ders_id text,
  baslik text not null check (char_length(baslik) between 1 and 120),
  -- [{ad, tur: pdf|resim|metin, boyut, parca}] — yüklenen dosyaların özeti
  dosyalar jsonb not null default '[]'::jsonb,
  durum text not null default 'yukleniyor' check (durum in ('yukleniyor', 'isleniyor', 'hazir', 'hata')),
  hata text,
  ozet text,
  kavramlar jsonb,
  kartlar jsonb,
  vize jsonb,
  model text,
  girdi_token integer,
  cikti_token integer,
  olusturulma timestamptz not null default now(),
  isleme_baslangic timestamptz,
  tamamlanma timestamptz
);
create index if not exists kisisel_notlar_kullanici on public.kisisel_notlar(kullanici_id, olusturulma desc);

-- Yüklenen dosyaların ham parçaları (Vercel istek sınırı yüzünden parça parça gelir).
-- İşlem başarıyla bitince silinir; hatada "tekrar dene" için saklanır, en geç 2 gün sonra temizlenir.
create table if not exists public.not_parcalari (
  not_id uuid not null references public.kisisel_notlar(id) on delete cascade,
  dosya smallint not null,
  sira smallint not null,
  veri bytea not null,
  primary key (not_id, dosya, sira)
);

-- Ezber kartlarında öğrencinin "bildim" işaretleri
alter table public.kisisel_notlar add column if not exists bilinen_kartlar smallint[] not null default '{}';
-- Öğrenci başlık yazmadıysa asistanın önerdiği başlık kullanılır
alter table public.kisisel_notlar add column if not exists baslik_otomatik boolean not null default false;

alter table public.kisisel_notlar enable row level security;
alter table public.not_parcalari enable row level security;
