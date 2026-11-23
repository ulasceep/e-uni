-- e-üni veritabanı şeması
-- Not: Tüm tablolarda RLS açık ve politika YOK. Yani tarayıcıdaki anon/authenticated
-- anahtarlarla hiçbir tabloya erişilemez; tüm okuma/yazma sunucuda service_role ile yapılır.

-- ============ Üyelik ============
create table public.profiller (
  id uuid primary key references auth.users(id) on delete cascade,
  ad text not null,
  soyad text not null,
  tc_ozet text not null unique,            -- HMAC-SHA256(TC); TC'nin kendisi saklanmaz
  dogum_yili smallint not null,
  universite text not null,
  bolum_id text not null,                  -- kayıtta bir kez seçilir, değiştirilemez
  sinif smallint not null check (sinif between 1 and 6),
  rol text not null default 'ogrenci' check (rol in ('ogrenci', 'admin')),
  kvkk_onay timestamptz not null,
  olusturulma timestamptz not null default now()
);

-- TC ve bölüm sonradan değiştirilemez
create function public.profil_sabit_alanlar() returns trigger language plpgsql as $$
begin
  if new.tc_ozet <> old.tc_ozet then raise exception 'TC değiştirilemez'; end if;
  if new.bolum_id <> old.bolum_id then raise exception 'Bölüm değiştirilemez'; end if;
  return new;
end $$;
create trigger profil_sabit before update on public.profiller
  for each row execute function public.profil_sabit_alanlar();

create table public.odemeler (
  merchant_oid text primary key,
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  plan text not null check (plan in ('donem', 'yil')),
  tutar_kurus integer not null check (tutar_kurus > 0),
  durum text not null default 'bekliyor' check (durum in ('bekliyor', 'basarili', 'basarisiz')),
  saglayici text not null default 'paytr' check (saglayici in ('paytr', 'manuel')),
  ham_bildirim jsonb,
  olusturulma timestamptz not null default now(),
  tamamlanma timestamptz
);
create index odemeler_kullanici on public.odemeler(kullanici_id);

create table public.uyelikler (
  id uuid primary key default gen_random_uuid(),
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  plan text not null check (plan in ('donem', 'yil')),
  baslangic timestamptz not null,
  bitis timestamptz not null check (bitis > baslangic),
  odeme_oid text unique references public.odemeler(merchant_oid),
  olusturulma timestamptz not null default now()
);
create index uyelikler_kullanici on public.uyelikler(kullanici_id, bitis desc);

-- Ödeme onayını atomik yapar: bekleyen ödemeyi başarılıya çevirir ve üyeliği
-- (varsa mevcut üyeliğin bitişinden itibaren) uzatır. Aynı bildirim iki kez gelirse
-- ikinci çağrı hiçbir şey yapmaz.
create function public.odeme_onayla(p_oid text, p_ham jsonb, p_gun integer)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  o public.odemeler;
  bas timestamptz;
begin
  select * into o from public.odemeler where merchant_oid = p_oid for update;
  if not found or o.durum <> 'bekliyor' then return false; end if;
  update public.odemeler set durum = 'basarili', ham_bildirim = p_ham, tamamlanma = now() where merchant_oid = p_oid;
  select greatest(now(), coalesce(max(bitis), now())) into bas from public.uyelikler where kullanici_id = o.kullanici_id;
  insert into public.uyelikler (kullanici_id, plan, baslangic, bitis, odeme_oid)
    values (o.kullanici_id, o.plan, bas, bas + make_interval(days => p_gun), p_oid);
  return true;
end $$;
revoke all on function public.odeme_onayla(text, jsonb, integer) from public, anon, authenticated;

-- ============ İçerik ============
create table public.ek_dersler (
  id text primary key,
  bolum_id text not null,
  kod text not null,
  ad text not null,
  sinif smallint not null check (sinif between 1 and 4),
  donem text not null check (donem in ('Güz', 'Bahar')),
  konu_basliklari text[] not null default '{}',
  olusturulma timestamptz not null default now()
);

-- Hazır (koddaki) derslerin konu başlıkları yönetim panelinden değiştirilirse burada tutulur
create table public.ders_basliklari (
  ders_id text primary key,
  konu_basliklari text[] not null
);

create table public.mufredatlar (
  ders_id text primary key,
  haftalar jsonb not null,
  kaynak text not null check (kaynak in ('ai', 'ornek')),
  olusturulma timestamptz not null default now()
);

create table public.sorular (
  id text primary key,
  ders_id text not null,
  hafta smallint not null,
  zorluk text not null check (zorluk in ('kolay', 'orta', 'zor')),
  tip text not null check (tip in ('coktan', 'dy', 'klasik')),
  metin text not null,
  siklar text[] not null default '{}',
  dogru smallint not null,
  ornek_cevap text not null default '',
  aciklama text not null,
  kaynak text not null check (kaynak in ('ai', 'ornek')),
  olusturulma timestamptz not null default now()
);
create index sorular_ders_hafta on public.sorular(ders_id, hafta);

create table public.sinavlar (
  id uuid primary key,
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  ders_id text not null,
  haftalar smallint[] not null,
  zorluk text not null,
  sure_dk smallint not null,
  soru_idleri text[] not null,
  baslangic timestamptz not null,
  bitis timestamptz not null,
  durum text not null check (durum in ('devam', 'bitti')),
  cevaplar jsonb,
  sonuclar jsonb,
  teslim timestamptz,
  gec_teslim boolean,
  notlar text
);
create index sinavlar_kullanici on public.sinavlar(kullanici_id, baslangic desc);

-- ============ Güvenlik ============
alter table public.profiller enable row level security;
alter table public.odemeler enable row level security;
alter table public.uyelikler enable row level security;
alter table public.ek_dersler enable row level security;
alter table public.ders_basliklari enable row level security;
alter table public.mufredatlar enable row level security;
alter table public.sorular enable row level security;
alter table public.sinavlar enable row level security;
revoke all on all tables in schema public from anon, authenticated;
