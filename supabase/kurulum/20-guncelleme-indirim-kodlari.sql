-- e-üni GÜNCELLEME 20 (indirim kodları).
-- Supabase > SQL Editor'da bir kez çalıştırın. Tekrar çalıştırmak sorun çıkarmaz.

-- İndirim kodları (kampanya kodu) ve ödemelerde uygulanan indirim
create table if not exists public.indirim_kodlari (
  kod text primary key check (kod ~ '^[A-Z0-9-]{3,30}$'),
  oran smallint check (oran between 1 and 90),
  tutar_kurus integer check (tutar_kurus > 0),
  paketler text[],
  son_tarih timestamptz,
  kullanim_siniri integer check (kullanim_siniri > 0),
  aktif boolean not null default true,
  aciklama text check (char_length(aciklama) <= 200),
  olusturulma timestamptz not null default now(),
  check ((oran is null) <> (tutar_kurus is null))
);
alter table public.indirim_kodlari enable row level security;
revoke all on public.indirim_kodlari from anon, authenticated;

alter table public.odemeler add column if not exists indirim_kodu text;
alter table public.odemeler add column if not exists indirim_kurus integer not null default 0;
create index if not exists odemeler_indirim_kodu on public.odemeler (indirim_kodu) where indirim_kodu is not null;
select 'tamam' as sonuc;
