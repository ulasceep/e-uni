-- e-üni GÜNCELLEME (dönemlik paket: 8 ders, değiştirilemez). 13 numaralı dosyadan SONRA çalıştırın.
-- Supabase > SQL Editor'da bir kez çalıştırın. Yanlışlıkla iki kez çalıştırmak sorun çıkarmaz.

-- Dönemlik paket ders kilidi. Tekrar çalıştırılabilir.
-- Dönemlik (300 günden kısa) üyelik yalnızca öğrencinin onayladığı en fazla 8 dersi açar; seçim onaylanınca o üyelik
-- bitene kadar değiştirilemez (kilit_uyelik = onaylandığı üyelik kaydı). Yıllık üyelik bölümün tüm derslerini açar.
alter table public.ders_secimleri add column if not exists kilit_uyelik uuid references public.uyelikler(id) on delete set null;
