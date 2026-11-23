-- e-üni veritabanı şeması (Üyelik bölümünde Supabase'e geçişte uygulanacak)
create table fakulteler (id text primary key, ad text not null, aciklama text not null default '');
create table bolumler (id text primary key, fakulte_id text not null references fakulteler(id), ad text not null, ikon text not null default '');
create table dersler (
  id text primary key,
  bolum_id text not null references bolumler(id),
  kod text not null,
  ad text not null,
  sinif smallint not null check (sinif between 1 and 4),
  donem text not null check (donem in ('Güz','Bahar')),
  konu_basliklari text[] not null default '{}'
);
create table mufredatlar (
  ders_id text primary key references dersler(id) on delete cascade,
  haftalar jsonb not null,          -- [{hafta, baslik, altKonular[], ogrenmeHedefleri[]}]
  kaynak text not null check (kaynak in ('ai','ornek')),
  olusturulma timestamptz not null default now()
);
