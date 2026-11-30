-- e-üni GÜNCELLEME (paket fiyatları: dönemlik 1.200 ₺, yıllık 1.800 ₺).
-- Supabase > SQL Editor'da bir kez çalıştırın. Tekrar çalıştırmak sorun çıkarmaz.
-- Geçmiş ödemeler etkilenmez (ödeme anındaki fiyat ödeme kaydında saklıdır).
update public.paketler set fiyat_kurus = 120000 where id = 'donem';
update public.paketler set fiyat_kurus = 180000 where id = 'yil';
-- Yaz Okulu paketini satıştan kaldırmak isterseniz şu satırın başındaki -- işaretini silin:
-- update public.paketler set aktif = false where id = 'yaz-okulu';
select id, ad, fiyat_kurus / 100 as fiyat_tl, gun, aktif from public.paketler order by sira;
