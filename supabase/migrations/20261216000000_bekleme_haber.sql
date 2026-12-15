-- Açılış e-postası: bekleme listesindeki kişiye haber verildiği zaman (ikinci gönderimde atlanır)
alter table public.bekleme_listesi add column if not exists haber_verildi timestamptz;
