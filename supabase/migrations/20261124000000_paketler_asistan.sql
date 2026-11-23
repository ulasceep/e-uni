-- ============ Paketler (admin panelinden yönetilir) ============
create table public.paketler (
  id text primary key check (id ~ '^[a-z0-9-]{2,40}$'),
  ad text not null,
  aciklama text not null default '',
  fiyat_kurus integer not null check (fiyat_kurus > 0),
  gun integer not null check (gun between 1 and 1000),
  aktif boolean not null default true,
  one_cikan boolean not null default false,
  sira integer not null default 0,
  olusturulma timestamptz not null default now()
);
insert into public.paketler (id, ad, aciklama, fiyat_kurus, gun, one_cikan, sira) values
  ('donem', '1 Dönem', 'Bir dönem (yaklaşık 6 ay) sınırsız erişim', 100000, 183, false, 1),
  ('yil', '1 Yıl', 'İki dönem (12 ay) sınırsız erişim', 160000, 365, true, 2);

-- Ödeme anındaki paket bilgisi kopyalanır; paket sonradan değişse de ödeme etkilenmez
alter table public.odemeler drop constraint if exists odemeler_plan_check;
alter table public.odemeler add column paket_ad text, add column gun integer check (gun > 0);
update public.odemeler o set paket_ad = p.ad, gun = p.gun from public.paketler p where p.id = o.plan;
alter table public.odemeler alter column paket_ad set not null, alter column gun set not null;
alter table public.odemeler add constraint odemeler_plan_fk foreign key (plan) references public.paketler(id);

alter table public.uyelikler drop constraint if exists uyelikler_plan_check;
alter table public.uyelikler add column paket_ad text;
update public.uyelikler u set paket_ad = p.ad from public.paketler p where p.id = u.plan;
alter table public.uyelikler alter column paket_ad set not null;

-- Hesap silinse de ödeme kayıtları (muhasebe/vergi) saklanır, kişiyle bağı kopar
alter table public.odemeler alter column kullanici_id drop not null;
alter table public.odemeler drop constraint odemeler_kullanici_id_fkey;
alter table public.odemeler add constraint odemeler_kullanici_id_fkey foreign key (kullanici_id) references auth.users(id) on delete set null;
alter table public.uyelikler drop constraint uyelikler_odeme_oid_fkey;
alter table public.uyelikler add constraint uyelikler_odeme_oid_fkey foreign key (odeme_oid) references public.odemeler(merchant_oid) on delete set null;

-- Gün sayısını ödeme kaydından alan sürüm
drop function public.odeme_onayla(text, jsonb, integer);
create function public.odeme_onayla(p_oid text, p_ham jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  o public.odemeler;
  bas timestamptz;
begin
  select * into o from public.odemeler where merchant_oid = p_oid for update;
  if not found or o.durum <> 'bekliyor' or o.kullanici_id is null then return false; end if;
  update public.odemeler set durum = 'basarili', ham_bildirim = p_ham, tamamlanma = now() where merchant_oid = p_oid;
  -- Aynı kullanıcı için eşzamanlı onaylar sırayla işlensin
  perform pg_advisory_xact_lock(hashtext(o.kullanici_id::text));
  select greatest(now(), coalesce(max(bitis), now())) into bas from public.uyelikler where kullanici_id = o.kullanici_id;
  insert into public.uyelikler (kullanici_id, plan, paket_ad, baslangic, bitis, odeme_oid)
    values (o.kullanici_id, o.plan, o.paket_ad, bas, bas + make_interval(days => o.gun), p_oid);
  return true;
end $$;
revoke all on function public.odeme_onayla(text, jsonb) from public, anon, authenticated;

-- ============ Asistan ============
-- Öğrencinin hangi haftanın konusuna ne kadar baktığı
create table public.konu_goruntulemeler (
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  ders_id text not null,
  hafta smallint not null,
  tur text not null check (tur in ('mufredat', 'not')),
  sayi integer not null default 1,
  ilk timestamptz not null default now(),
  son timestamptz not null default now(),
  primary key (kullanici_id, ders_id, hafta, tur)
);

-- AI sohbet kullanım sınırı (günlük)
create table public.asistan_kullanim (
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  gun date not null default current_date,
  sayi integer not null default 0,
  primary key (kullanici_id, gun)
);

alter table public.paketler enable row level security;
alter table public.konu_goruntulemeler enable row level security;
alter table public.asistan_kullanim enable row level security;
revoke all on all tables in schema public from anon, authenticated;
