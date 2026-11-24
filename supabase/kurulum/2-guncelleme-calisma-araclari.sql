-- e-üni GÜNCELLEME (yanlış defteri, sınav takvimi, çalışma planı, telefon bildirimleri).
-- Mevcut kuruluma Supabase > SQL Editor'da bir kez çalıştırın. Yanlışlıkla iki kez çalıştırmak sorun çıkarmaz.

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
