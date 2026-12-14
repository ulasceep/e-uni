-- ALES (500 ₺, 6 ay) ve KPSS (1.200 ₺, 12 ay; Ön Lisans / Lisans / Ortaöğretim) paketleri.
-- Bu türler bölüm derslerini açmaz; her tür kendi süresini işletir (odeme_onayla aynı türün ardına ekler).
alter table public.paketler drop constraint if exists paketler_tur_check;
alter table public.paketler add constraint paketler_tur_check check (tur in ('bolum', 'ingilizce', 'ales', 'kpss'));
insert into public.paketler (id, ad, aciklama, fiyat_kurus, gun, aktif, one_cikan, sira, tur) values
  ('ales', 'ALES', 'ALES için 6 ay erişim', 50000, 183, true, false, 4, 'ales'),
  ('kpss-lisans', 'KPSS Lisans', 'KPSS Lisans için 12 ay erişim', 120000, 365, true, false, 5, 'kpss'),
  ('kpss-onlisans', 'KPSS Ön Lisans', 'KPSS Ön Lisans için 12 ay erişim', 120000, 365, true, false, 5, 'kpss'),
  ('kpss-ortaogretim', 'KPSS Ortaöğretim', 'KPSS Ortaöğretim için 12 ay erişim', 120000, 365, true, false, 5, 'kpss')
on conflict (id) do update set ad = excluded.ad, aciklama = excluded.aciklama, fiyat_kurus = excluded.fiyat_kurus, gun = excluded.gun,
  sira = excluded.sira, aktif = true, tur = excluded.tur;
