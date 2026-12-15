-- e-üni GÜNCELLEME 19 (soru hata bildirimi, açılış bekleme listesi, otomatik içerik eşitleme).
-- Supabase > SQL Editor'da bir kez çalıştırın. Tekrar çalıştırmak sorun çıkarmaz.

-- Öğrencinin "Bu soruda hata var" bildirimi (yönetimde listelenir, düzeltilince kapatılır)
create table if not exists public.soru_hatalari (
  id uuid primary key default gen_random_uuid(),
  soru_id text not null,
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  aciklama text not null check (char_length(aciklama) between 5 and 500),
  durum text not null default 'acik' check (durum in ('acik', 'kapali')),
  olusturulma timestamptz not null default now(),
  unique (soru_id, kullanici_id)
);
create index if not exists soru_hatalari_durum on public.soru_hatalari(durum, olusturulma desc);
alter table public.soru_hatalari enable row level security;
revoke all on public.soru_hatalari from anon, authenticated;

-- "Çok yakında" sayfasındaki bekleme listesi (açılışta haber vermek ve hangi bölümün beklendiğini görmek için)
create table if not exists public.bekleme_listesi (
  eposta text primary key check (char_length(eposta) between 5 and 200),
  universite text not null check (char_length(universite) between 2 and 200),
  bolum text not null check (char_length(bolum) between 2 and 200),
  olusturulma timestamptz not null default now()
);
create index if not exists bekleme_listesi_bolum on public.bekleme_listesi(bolum);
alter table public.bekleme_listesi enable row level security;
revoke all on public.bekleme_listesi from anon, authenticated;

-- Otomatik içerik eşitleme: her ders klasörünün son yüklenen hâlinin özeti (değişmeyen ders yeniden yüklenmez)
create table if not exists public.icerik_eslesme (
  klasor text primary key,
  ozet text not null,
  guncelleme timestamptz not null default now()
);
alter table public.icerik_eslesme enable row level security;
revoke all on public.icerik_eslesme from anon, authenticated;
-- Açılış e-postası: listedeki kişiye haber verildiği zaman (ikinci gönderimde atlanır)
alter table public.bekleme_listesi add column if not exists haber_verildi timestamptz;
select 'tamam' as sonuc;
