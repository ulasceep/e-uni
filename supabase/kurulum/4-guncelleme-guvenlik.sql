-- e-üni GÜNCELLEME (güvenlik: deneme sınırları, dışarıdan doğrudan veritabanı erişimini kapatma).
-- Mevcut kuruluma Supabase > SQL Editor'da bir kez çalıştırın. Yanlışlıkla iki kez çalıştırmak sorun çıkarmaz.

-- Güvenlik sıkılaştırması. Tekrar çalıştırılabilir.

-- ============ Deneme sınırı (giriş, kayıt, şifre sıfırlama) ============
-- Anahtarlar özetlenerek saklanır (IP ve e-posta açık hâlde tutulmaz).
create table if not exists public.hiz_sayaclari (
  anahtar text primary key,
  pencere_bas timestamptz not null default now(),
  sayi integer not null default 1
);
alter table public.hiz_sayaclari enable row level security;

-- ============ Dışarıdan doğrudan erişimi tamamen kapat ============
-- Site veritabanına yalnızca sunucudan bağlanır; Supabase'in herkese açık anahtarıyla (anon/authenticated)
-- hiçbir tabloya, fonksiyona ya da sıraya erişilemez. RLS'e ek ikinci kilit.
revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
revoke all on all functions in schema public from public, anon, authenticated;
-- Bundan sonra oluşturulacak nesneler de varsayılan olarak kapalı olsun
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke all on sequences from anon, authenticated;
alter default privileges in schema public revoke all on functions from public, anon, authenticated;
