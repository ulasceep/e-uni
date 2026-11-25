-- e-üni GÜNCELLEME (açılış: satış ayarı, yabancı uyruklu kayıt, şirket bilgileri, kayıt kaynağı, e-posta izni,
-- okul e-postası doğrulaması, toplu duyurular, Kampüs fotoğrafları, oturum cihazları).
-- Supabase > SQL Editor'da bir kez çalıştırın. Yanlışlıkla iki kez çalıştırmak sorun çıkarmaz.

-- Açılış hazırlığı: satış ayarı, yabancı uyruklu kayıt, site ayarları (şirket bilgileri), kayıt kaynağı,
-- ticari ileti izni, okul e-postası doğrulaması, toplu duyurular, Kampüs fotoğrafları. Tekrar çalıştırılabilir.

-- ============ Bölüm bazında satış ayarı ============
-- Satır yoksa: bölümde hazır içerik varsa satış açık, yoksa kapalı. Yönetici satırla zorla açar/kapatır.
create table if not exists public.bolum_satis (
  bolum_id text primary key,
  acik boolean not null,
  guncelleme timestamptz not null default now()
);

-- ============ Profil ekleri ============
alter table public.profiller add column if not exists yabanci boolean not null default false;
-- NVİ yabancı kimlik servisi yanıt veremediyse kayıt açılır ama yönetici kontrolüne düşer
alter table public.profiller add column if not exists kimlik_inceleme boolean not null default false;
alter table public.profiller add column if not exists kaynak jsonb;
-- Ticari elektronik ileti (kampanya e-postası) izni; null = izin yok
alter table public.profiller add column if not exists eposta_izni timestamptz;
-- Okul e-postası doğrulaması: adresin kendisi değil, alan adı ve gizli anahtarlı özeti tutulur
alter table public.profiller add column if not exists okul_alan_adi text;
alter table public.profiller add column if not exists okul_eposta_ozet text;
alter table public.profiller add column if not exists okul_dogrulama timestamptz;
create unique index if not exists profiller_okul_eposta on public.profiller(okul_eposta_ozet) where okul_eposta_ozet is not null;

create table if not exists public.eposta_kodlari (
  kullanici_id uuid primary key references auth.users(id) on delete cascade,
  eposta_ozet text not null,
  alan_adi text not null,
  kod_ozet text not null,
  deneme smallint not null default 0,
  son_gecerlilik timestamptz not null
);

-- ============ Site ayarları (şirket künyesi, iletişim, iade politikası) ============
create table if not exists public.site_ayarlari (
  anahtar text primary key,
  deger text not null default '',
  guncelleme timestamptz not null default now()
);

-- ============ Toplu duyurular ============
create table if not exists public.duyurular (
  id uuid primary key default gen_random_uuid(),
  baslik text not null check (char_length(baslik) between 3 and 120),
  metin text not null check (char_length(metin) between 3 and 1000),
  href text,
  -- {universite?, bolumId?, uyelik?: 'uye'|'uyesiz'}
  hedef jsonb not null default '{}'::jsonb,
  kanallar text[] not null default '{site}',
  sonuc jsonb not null default '{}'::jsonb,
  gonderen uuid references auth.users(id) on delete set null,
  olusturulma timestamptz not null default now()
);
create index if not exists duyurular_tarih on public.duyurular(olusturulma desc);

-- ============ Kampüs fotoğrafları ============
create table if not exists public.kampus_gorselleri (
  id uuid primary key default gen_random_uuid(),
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  gonderi_id uuid references public.kampus_gonderiler(id) on delete cascade,
  cevap_id uuid references public.kampus_cevaplar(id) on delete cascade,
  sira smallint not null default 0,
  mime text not null check (mime in ('image/jpeg', 'image/png', 'image/webp')),
  genislik integer,
  yukseklik integer,
  veri bytea not null,
  olusturulma timestamptz not null default now()
);
create index if not exists kampus_gorselleri_gonderi on public.kampus_gorselleri(gonderi_id, sira);
create index if not exists kampus_gorselleri_cevap on public.kampus_gorselleri(cevap_id, sira);
create index if not exists kampus_gorselleri_sahipsiz on public.kampus_gorselleri(olusturulma) where gonderi_id is null and cevap_id is null;

-- ============ Oturum cihazları ============
-- Giriş sunucu üzerinden yapıldığı için Supabase oturumda öğrencinin değil sunucunun tarayıcı bilgisini görür;
-- "Açık oturumlar" listesi için öğrencinin cihaz bilgisi burada tutulur.
create table if not exists public.oturum_cihazlari (
  oturum_id uuid primary key,
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  cihaz text,
  olusturulma timestamptz not null default now()
);
create index if not exists oturum_cihazlari_kullanici on public.oturum_cihazlari(kullanici_id);

-- ============ Güvenlik ============
alter table public.bolum_satis enable row level security;
alter table public.eposta_kodlari enable row level security;
alter table public.site_ayarlari enable row level security;
alter table public.duyurular enable row level security;
alter table public.kampus_gorselleri enable row level security;
alter table public.oturum_cihazlari enable row level security;
revoke all on public.bolum_satis, public.eposta_kodlari, public.site_ayarlari, public.duyurular, public.kampus_gorselleri, public.oturum_cihazlari from anon, authenticated;
