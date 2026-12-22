-- e-üni GÜNCELLEME 26 (çözüm kontrolü, hocanın sınav tarzı, soru ölçümleri, akademisyen onayı).
-- Supabase > SQL Editor'da bir kez çalıştırın. Tekrar çalıştırmak sorun çıkarmaz.

-- 1) Kâğıttaki çözümün fotoğrafla kontrolü (fotoğraf saklanmaz, yalnızca sonuç)
create table if not exists public.cozum_kontrolleri (
  id uuid primary key default gen_random_uuid(),
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  soru_id text not null,
  sonuc jsonb not null,
  dogru_okundu boolean, -- öğrencinin "yazımı doğru okudu mu?" cevabı
  zaman timestamptz not null default now()
);
create index if not exists cozum_kontrolleri_kisi on public.cozum_kontrolleri (kullanici_id, zaman desc);

-- 2) Öğrencinin girdiği, hocanın sınav tarzı (yalnızca soru sayıları ve ağırlık; soru metni alınmaz)
create table if not exists public.hoca_tarzi (
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  ders_id text not null,
  coktan smallint not null check (coktan between 0 and 40),
  dy smallint not null check (dy between 0 and 40),
  klasik smallint not null check (klasik between 0 and 40),
  agirlikli smallint[] not null default '{}',
  guncelleme timestamptz not null default now(),
  primary key (kullanici_id, ders_id)
);
create index if not exists hoca_tarzi_ders on public.hoca_tarzi (ders_id);

-- 3) Soruların gerçek cevaplardan ölçülen zorluğu ve ayırt ediciliği (her gece yenilenir)
create table if not exists public.soru_olcumleri (
  soru_id text primary key,
  n integer not null,
  basari real not null,
  ayirt real,
  karar text check (karar in ('dogru', 'kaldirildi')), -- yöneticinin kararı
  guncelleme timestamptz not null default now()
);

-- 4) Akademisyenin kontrol ettiği haftalar (not değişirse onay kendiliğinden düşer)
create table if not exists public.hafta_onaylari (
  icerik_id text not null,
  hafta smallint not null,
  hoca_id uuid not null references public.hocalar(kullanici_id) on delete cascade,
  ozet text not null,
  ad_goster boolean not null default false,
  zaman timestamptz not null default now(),
  primary key (icerik_id, hafta, hoca_id)
);

alter table public.cozum_kontrolleri enable row level security;
alter table public.hoca_tarzi enable row level security;
alter table public.soru_olcumleri enable row level security;
alter table public.hafta_onaylari enable row level security;
revoke all on public.cozum_kontrolleri, public.hoca_tarzi, public.soru_olcumleri, public.hafta_onaylari from anon, authenticated;
select 'tamam' as sonuc;
