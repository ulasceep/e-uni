-- e-üni GÜNCELLEME 15 (Yaz Okulu paketi: 4 ders, 450 ₺, yalnızca yaz aylarında satılır).
-- Supabase > SQL Editor'da bir kez çalıştırın. Tekrar çalıştırmak sorun çıkarmaz.
alter table public.paketler add column if not exists ders_siniri int check (ders_siniri is null or ders_siniri > 0);
alter table public.paketler add column if not exists satis_aylari int[];
update public.paketler set ders_siniri = 8 where id = 'donem';
insert into public.paketler (id, ad, aciklama, fiyat_kurus, gun, aktif, one_cikan, sira, ders_siniri, satis_aylari)
values ('yaz-okulu', 'Yaz Okulu', 'Yaz okulunda aldığın 4 ders, 2 ay erişim', 45000, 60, true, false, 0, 4, '{6,7,8}')
on conflict (id) do update set ad = excluded.ad, aciklama = excluded.aciklama, fiyat_kurus = excluded.fiyat_kurus, gun = excluded.gun,
  aktif = true, ders_siniri = 4, satis_aylari = '{6,7,8}';
select id, ad, fiyat_kurus / 100 as fiyat_tl, gun, ders_siniri, satis_aylari, aktif from public.paketler order by sira;
