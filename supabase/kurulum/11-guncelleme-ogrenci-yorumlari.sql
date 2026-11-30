-- e-üni GÜNCELLEME (ana sayfa öğrenci yorumları).
-- Supabase > SQL Editor'da bir kez çalıştırın. Yanlışlıkla iki kez çalıştırmak sorun çıkarmaz.

-- Öğrenci yorumları (ana sayfadaki referans alanı). Tekrar çalıştırılabilir.
-- Yalnızca kimliği doğrulanmış ve en az bir sınav bitirmiş öğrenci yorum bırakabilir; yayımlanması için
-- öğrencinin açık izni ve yönetici onayı gerekir. Hiçbir yorum elle (öğrenci olmadan) eklenmez.
create table if not exists public.ogrenci_yorumlari (
  kullanici_id uuid primary key references auth.users(id) on delete cascade,  -- öğrenci başına tek yorum
  metin text not null check (char_length(metin) between 20 and 400),
  puan smallint not null check (puan between 1 and 5),
  gorunen_ad text not null,            -- "Ayşe Y." (öğrencinin seçtiği gösterim)
  universite text not null,            -- yorum anındaki okul ve bölüm (kayıttan, değiştirilemez)
  bolum text not null,
  sinif smallint,
  yayin_izni boolean not null,         -- öğrencinin "ana sayfada yayımlanabilir" onayı
  durum text not null default 'bekliyor' check (durum in ('bekliyor', 'onayli', 'reddedildi')),
  olusturulma timestamptz not null default now(),
  guncelleme timestamptz not null default now()
);
create index if not exists ogrenci_yorumlari_yayin on public.ogrenci_yorumlari(durum, guncelleme desc);

alter table public.ogrenci_yorumlari enable row level security;
revoke all on public.ogrenci_yorumlari from anon, authenticated;
