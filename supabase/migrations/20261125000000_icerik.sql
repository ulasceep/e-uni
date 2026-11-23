-- Elle/editörle hazırlanan içerik (icerik/ klasöründen yüklenir) için kaynak türü
alter table public.mufredatlar drop constraint if exists mufredatlar_kaynak_check;
alter table public.mufredatlar add constraint mufredatlar_kaynak_check check (kaynak in ('ai', 'ornek', 'editor'));
alter table public.sorular drop constraint if exists sorular_kaynak_check;
alter table public.sorular add constraint sorular_kaynak_check check (kaynak in ('ai', 'ornek', 'editor'));

-- İçerikten çıkarılan ama geçmiş sınavlarda kullanılmış sorular silinmez, pasifleşir
alter table public.sorular add column aktif boolean not null default true;
create index sorular_aktif on public.sorular(ders_id, hafta) where aktif;
