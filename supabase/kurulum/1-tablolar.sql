-- e-üni: tüm tablolar tek dosyada (YENİ kurulum için). Supabase > SQL Editor'a yapıştırıp Run'a basın (bir kez).
-- Daha önce kurulum yaptıysanız bunun yerine yalnızca eksik güncelleme dosyalarını (2-... 10-...) sırayla çalıştırın.

-- ===== 20261123000000_baslangic.sql =====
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

-- ===== 20261124000000_paketler_asistan.sql =====
-- ============ Paketler (admin panelinden yönetilir) ============
create table public.paketler (
  id text primary key check (id ~ '^[a-z0-9-]{2,40}$'),
  ad text not null,
  aciklama text not null default '',
  fiyat_kurus integer not null check (fiyat_kurus > 0),
  gun integer not null check (gun between 1 and 1000),
  aktif boolean not null default true,
  one_cikan boolean not null default false,
  sira integer not null default 0,
  olusturulma timestamptz not null default now()
);
insert into public.paketler (id, ad, aciklama, fiyat_kurus, gun, one_cikan, sira) values
  ('donem', '1 Dönem', 'Bir dönem (yaklaşık 6 ay) sınırsız erişim', 100000, 183, false, 1),
  ('yil', '1 Yıl', 'İki dönem (12 ay) sınırsız erişim', 160000, 365, true, 2);

-- Ödeme anındaki paket bilgisi kopyalanır; paket sonradan değişse de ödeme etkilenmez
alter table public.odemeler drop constraint if exists odemeler_plan_check;
alter table public.odemeler add column paket_ad text, add column gun integer check (gun > 0);
update public.odemeler o set paket_ad = p.ad, gun = p.gun from public.paketler p where p.id = o.plan;
alter table public.odemeler alter column paket_ad set not null, alter column gun set not null;
alter table public.odemeler add constraint odemeler_plan_fk foreign key (plan) references public.paketler(id);

alter table public.uyelikler drop constraint if exists uyelikler_plan_check;
alter table public.uyelikler add column paket_ad text;
update public.uyelikler u set paket_ad = p.ad from public.paketler p where p.id = u.plan;
alter table public.uyelikler alter column paket_ad set not null;

-- Hesap silinse de ödeme kayıtları (muhasebe/vergi) saklanır, kişiyle bağı kopar
alter table public.odemeler alter column kullanici_id drop not null;
alter table public.odemeler drop constraint odemeler_kullanici_id_fkey;
alter table public.odemeler add constraint odemeler_kullanici_id_fkey foreign key (kullanici_id) references auth.users(id) on delete set null;
alter table public.uyelikler drop constraint uyelikler_odeme_oid_fkey;
alter table public.uyelikler add constraint uyelikler_odeme_oid_fkey foreign key (odeme_oid) references public.odemeler(merchant_oid) on delete set null;

-- Gün sayısını ödeme kaydından alan sürüm
drop function public.odeme_onayla(text, jsonb, integer);
create function public.odeme_onayla(p_oid text, p_ham jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  o public.odemeler;
  bas timestamptz;
begin
  select * into o from public.odemeler where merchant_oid = p_oid for update;
  if not found or o.durum <> 'bekliyor' or o.kullanici_id is null then return false; end if;
  update public.odemeler set durum = 'basarili', ham_bildirim = p_ham, tamamlanma = now() where merchant_oid = p_oid;
  -- Aynı kullanıcı için eşzamanlı onaylar sırayla işlensin
  perform pg_advisory_xact_lock(hashtext(o.kullanici_id::text));
  select greatest(now(), coalesce(max(bitis), now())) into bas from public.uyelikler where kullanici_id = o.kullanici_id;
  insert into public.uyelikler (kullanici_id, plan, paket_ad, baslangic, bitis, odeme_oid)
    values (o.kullanici_id, o.plan, o.paket_ad, bas, bas + make_interval(days => o.gun), p_oid);
  return true;
end $$;
revoke all on function public.odeme_onayla(text, jsonb) from public, anon, authenticated;

-- ============ Asistan ============
-- Öğrencinin hangi haftanın konusuna ne kadar baktığı
create table public.konu_goruntulemeler (
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  ders_id text not null,
  hafta smallint not null,
  tur text not null check (tur in ('mufredat', 'not')),
  sayi integer not null default 1,
  ilk timestamptz not null default now(),
  son timestamptz not null default now(),
  primary key (kullanici_id, ders_id, hafta, tur)
);

-- AI sohbet kullanım sınırı (günlük)
create table public.asistan_kullanim (
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  gun date not null default current_date,
  sayi integer not null default 0,
  primary key (kullanici_id, gun)
);

alter table public.paketler enable row level security;
alter table public.konu_goruntulemeler enable row level security;
alter table public.asistan_kullanim enable row level security;
revoke all on all tables in schema public from anon, authenticated;

-- ===== 20261125000000_icerik.sql =====
-- Elle/editörle hazırlanan içerik (icerik/ klasöründen yüklenir) için kaynak türü
alter table public.mufredatlar drop constraint if exists mufredatlar_kaynak_check;
alter table public.mufredatlar add constraint mufredatlar_kaynak_check check (kaynak in ('ai', 'ornek', 'editor'));
alter table public.sorular drop constraint if exists sorular_kaynak_check;
alter table public.sorular add constraint sorular_kaynak_check check (kaynak in ('ai', 'ornek', 'editor'));

-- İçerikten çıkarılan ama geçmiş sınavlarda kullanılmış sorular silinmez, pasifleşir
alter table public.sorular add column aktif boolean not null default true;
create index sorular_aktif on public.sorular(ders_id, hafta) where aktif;

-- ===== 20261126000000_calisma_araclari.sql =====
-- Çalışma araçları: yanlış defteri, sınav takvimi + çalışma planı, telefon bildirimleri.
-- Tekrar çalıştırılabilir (if not exists): mevcut bir kuruluma güvenle uygulanır.

-- ============ Sınav türü (normal / yanlış defteri tekrarı) ============
alter table public.sinavlar add column if not exists tur text not null default 'normal';
do $$ begin
  alter table public.sinavlar add constraint sinavlar_tur_check check (tur in ('normal', 'tekrar'));
exception when duplicate_object then null; end $$;

-- ============ Yanlış defteri ============
-- Yanlış/boş bırakılan sorular buraya düşer; art arda 2 kez doğru cevaplanınca "öğrenildi" olur.
create table if not exists public.yanlis_defteri (
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  soru_id text not null references public.sorular(id) on delete cascade,
  ders_id text not null,
  hafta smallint not null,
  yanlis_sayisi integer not null default 1,
  dogru_seri smallint not null default 0,
  ilk_yanlis timestamptz not null default now(),
  son_cevap timestamptz not null default now(),
  sonraki_tekrar timestamptz not null default now(),
  ogrenildi timestamptz,
  primary key (kullanici_id, soru_id)
);
create index if not exists yanlis_defteri_acik on public.yanlis_defteri(kullanici_id, sonraki_tekrar) where ogrenildi is null;

-- Daha önce çözülmüş sınavlardaki yanlışlar deftere aktarılır (bir kez; sonrakiler yok sayılır)
insert into public.yanlis_defteri (kullanici_id, soru_id, ders_id, hafta, yanlis_sayisi, ilk_yanlis, son_cevap, sonraki_tekrar)
select s.kullanici_id, q.id, q.ders_id, q.hafta, count(*)::int, min(s.teslim), max(s.teslim), now()
from public.sinavlar s
cross join lateral jsonb_array_elements(coalesce(s.sonuclar, '[]'::jsonb)) r
join public.sorular q on q.id = r->>'soruId'
where s.durum = 'bitti' and s.teslim is not null and r->>'dogruMu' = 'false'
group by s.kullanici_id, q.id, q.ders_id, q.hafta
on conflict (kullanici_id, soru_id) do nothing;

-- ============ Sınav takvimi ============
create table if not exists public.sinav_takvimi (
  id uuid primary key default gen_random_uuid(),
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  ders_id text not null,
  tur text not null check (tur in ('vize', 'final', 'butunleme', 'quiz', 'diger')),
  tarih timestamptz not null,
  haftalar smallint[] not null,
  olusturulma timestamptz not null default now()
);
create index if not exists sinav_takvimi_kullanici on public.sinav_takvimi(kullanici_id, tarih);

-- Çalışma planında elle "tamamladım" işaretlenen görevler
create table if not exists public.plan_ilerleme (
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  anahtar text not null,
  tamamlanma timestamptz not null default now(),
  primary key (kullanici_id, anahtar)
);

-- ============ Telefon / tarayıcı bildirimleri (Web Push) ============
create table if not exists public.push_abonelikleri (
  endpoint text primary key,
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  p256dh text not null,
  auth text not null,
  olusturulma timestamptz not null default now(),
  son_gonderim date
);
create index if not exists push_abonelikleri_kullanici on public.push_abonelikleri(kullanici_id);

-- ============ Güvenlik ============
alter table public.yanlis_defteri enable row level security;
alter table public.sinav_takvimi enable row level security;
alter table public.plan_ilerleme enable row level security;
alter table public.push_abonelikleri enable row level security;
revoke all on all tables in schema public from anon, authenticated;

-- ===== 20261127000000_not_asistani.sql =====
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

-- ===== 20261128000000_guvenlik.sql =====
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

-- ===== 20261129000000_kampus.sql =====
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

-- ===== 20261130000000_kampus_puan.sql =====
-- Kampüs: "faydalı" oyu yerine 5 yıldızlı puanlama; çalışma grubu türü kaldırıldı; paylaşımlar yalnızca aynı üniversiteye açık.
-- Tekrar çalıştırılabilir.

alter table public.kampus_gonderiler add column if not exists puan_toplam integer not null default 0;
alter table public.kampus_gonderiler add column if not exists puan_sayisi integer not null default 0;
alter table public.kampus_cevaplar add column if not exists puan_toplam integer not null default 0;
alter table public.kampus_cevaplar add column if not exists puan_sayisi integer not null default 0;

-- Kişi başına içerik başına bir puan (1-5); sonradan değiştirilebilir
create table if not exists public.kampus_puanlar (
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  hedef_id uuid not null,
  puan smallint not null check (puan between 1 and 5),
  olusturulma timestamptz not null default now(),
  primary key (kullanici_id, hedef_id)
);
alter table public.kampus_puanlar enable row level security;
revoke all on public.kampus_puanlar from anon, authenticated;

drop table if exists public.kampus_oylar;
alter table public.kampus_gonderiler drop column if exists oy;
alter table public.kampus_cevaplar drop column if exists oy;

-- Çalışma grubu paylaşımları not olarak kalır
update public.kampus_gonderiler set tur = 'not' where tur = 'grup';
alter table public.kampus_gonderiler drop constraint if exists kampus_gonderiler_tur_check;
alter table public.kampus_gonderiler add constraint kampus_gonderiler_tur_check check (tur in ('soru', 'sinav', 'not'));

-- ===== 20261201000000_katalog_istekleri.sql =====
-- Listede bulamadığı üniversiteyi / bölümü kendisi yazan öğrenciler: kimse kayıt dışında kalmasın,
-- yönetici bu istekleri görüp kataloğa ekler. Tekrar çalıştırılabilir.

alter table public.profiller add column if not exists bolum_ozel_ad text;

create table if not exists public.katalog_istekleri (
  id uuid primary key default gen_random_uuid(),
  kullanici_id uuid references auth.users(id) on delete set null,
  tur text not null check (tur in ('universite', 'bolum')),
  ad text not null check (char_length(ad) between 2 and 120),
  duzey text check (duzey in ('lisans', 'onlisans')),
  universite text,
  cozuldu boolean not null default false,
  olusturulma timestamptz not null default now()
);
create index if not exists katalog_istekleri_acik on public.katalog_istekleri(cozuldu, olusturulma desc);
alter table public.katalog_istekleri enable row level security;
revoke all on public.katalog_istekleri from anon, authenticated;

-- ===== 20261202000000_lansman.sql =====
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

-- ===== 20261203000000_okul_kilidi.sql =====
-- Okul bilgileri kayıttan sonra kilitlenir: TC, bölüm ve üniversite değiştirilemez; sınıf yalnızca ileri alınabilir.
-- Yalnızca yönetici düzeltmesi (aynı işlemde "set local e_uni.yonetim_duzeltmesi = 'evet'") bu kuralı aşabilir.
-- Tekrar çalıştırılabilir.
create or replace function public.profil_sabit_alanlar() returns trigger language plpgsql as $$
declare
  yonetici boolean := coalesce(current_setting('e_uni.yonetim_duzeltmesi', true), '') = 'evet';
begin
  if new.tc_ozet <> old.tc_ozet then raise exception 'TC değiştirilemez'; end if;
  if new.bolum_id <> old.bolum_id and not yonetici then raise exception 'Bölüm değiştirilemez'; end if;
  if new.universite <> old.universite and not yonetici then raise exception 'Üniversite değiştirilemez'; end if;
  if new.sinif < old.sinif and not yonetici then raise exception 'Sınıf geri alınamaz'; end if;
  return new;
end $$;


-- ===== 20261204000000_dogrulama_istekler.sql =====
-- E-posta kodlu iki adımlı kayıt/giriş ve öğrencilerin ders/video istekleri. Tekrar çalıştırılabilir.

-- ============ E-posta doğrulama kodları (kayıt ve giriş) ============
-- Kod ve e-posta açık saklanmaz (HMAC özeti). Giriş için şifre doğrulandıktan sonra açılan oturum,
-- kod girilene kadar şifreli bekletilir; kod doğruysa tarayıcıya verilir, süresi dolarsa kapatılır.
create table if not exists public.dogrulama_kodlari (
  amac text not null check (amac in ('kayit', 'giris')),
  eposta_ozet text not null,
  kod_ozet text not null,
  deneme smallint not null default 0,
  son_gecerlilik timestamptz not null,
  son_gonderim timestamptz not null default now(),
  veri_ozet text,                       -- kayıt: doğrulanan form bilgilerinin özeti (kod adımında aynı bilgiler beklenir)
  kimlik_inceleme boolean not null default false,
  kullanici_id uuid references auth.users(id) on delete cascade,
  oturum_id uuid,
  oturum_sifreli text,
  primary key (amac, eposta_ozet)
);
create index if not exists dogrulama_kodlari_sure on public.dogrulama_kodlari(son_gecerlilik);

-- ============ Ders ve video istekleri ============
-- Öğrenci, içeriği olmayan bir ders (ya da ders listesi olmayan bölümde ders adı) veya videosu olmayan
-- bir konu için istek bırakır. Aynı istek tek satırdır; her öğrencinin desteği ayrı satırda tutulur.
create table if not exists public.icerik_istekleri (
  id uuid primary key default gen_random_uuid(),
  tur text not null check (tur in ('ders', 'video')),
  bolum_id text not null,
  ders_id text,
  ders_adi text not null,
  hafta smallint check (hafta between 1 and 14),
  anahtar text not null unique,
  durum text not null default 'bekliyor' check (durum in ('bekliyor', 'hazirlaniyor', 'yayinda', 'reddedildi')),
  olusturulma timestamptz not null default now(),
  guncelleme timestamptz not null default now()
);
create index if not exists icerik_istekleri_durum on public.icerik_istekleri(durum, guncelleme desc);

create table if not exists public.icerik_istek_destekleri (
  istek_id uuid not null references public.icerik_istekleri(id) on delete cascade,
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  olusturulma timestamptz not null default now(),
  primary key (istek_id, kullanici_id)
);
create index if not exists icerik_istek_destekleri_kullanici on public.icerik_istek_destekleri(kullanici_id);

-- ============ Güvenlik ============
alter table public.dogrulama_kodlari enable row level security;
alter table public.icerik_istekleri enable row level security;
alter table public.icerik_istek_destekleri enable row level security;
revoke all on public.dogrulama_kodlari, public.icerik_istekleri, public.icerik_istek_destekleri from anon, authenticated;

-- ============ Onaylı oturumlar ============
-- Yalnızca sitenin kendi giriş akışından (şifre + e-posta kodu, kayıt, e-posta bağlantısı) açılan oturumlar geçerlidir.
-- Supabase'in giriş adresine doğrudan gidilerek alınan oturumlar onaysız kalır (kod ve cihaz sınırı atlanamaz).
alter table public.oturum_cihazlari add column if not exists onayli boolean not null default false;
-- Bu güncellemeden önce açılmış oturumlar sitenin giriş akışından geçti: onaylı sayılır (kimse çıkışa zorlanmaz)
update public.oturum_cihazlari set onayli = true
where not onayli and not exists (select 1 from public.dogrulama_kodlari k where k.oturum_id = oturum_cihazlari.oturum_id);
