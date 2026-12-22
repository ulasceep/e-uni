-- e-üni güncelleme 27: Canlı Tahta'da "Takıldım" kayıtları (hangi adımda kaç öğrenci takılıyor)
-- Supabase > SQL Editor'da bir kez çalıştırın. Tekrar çalıştırmak zarar vermez.
create table if not exists public.adim_takilmalari (
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  icerik_id text not null,
  hafta smallint not null,
  adim text not null check (char_length(adim) <= 300),
  zaman timestamptz not null default now(),
  primary key (kullanici_id, icerik_id, hafta, adim)
);
create index if not exists adim_takilmalari_konu on public.adim_takilmalari (icerik_id, hafta);
alter table public.adim_takilmalari enable row level security;
revoke all on public.adim_takilmalari from anon, authenticated;
select 'tamam' as sonuc;
