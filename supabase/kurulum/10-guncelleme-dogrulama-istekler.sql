-- e-üni GÜNCELLEME (e-posta kodlu kayıt/giriş ve ders/video istekleri).
-- Supabase > SQL Editor'da bir kez çalıştırın. Yanlışlıkla iki kez çalıştırmak sorun çıkarmaz.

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
