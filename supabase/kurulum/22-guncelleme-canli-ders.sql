-- e-üni GÜNCELLEME 22 (canlı dersler).
-- Supabase > SQL Editor'da bir kez çalıştırın. Tekrar çalıştırmak sorun çıkarmaz.

-- Canlı dersler: yalnızca akademisyenler (yönetim onaylı) ders açar; paketi olan öğrenci
-- tek fiyatla (Yönetim > Canlı dersler'de belirlenir) derse kaydolur. Gelirin %70'i hocaya ayrılır.

-- Hoca başvurusu ve onayı (YÖK Akademik profili ile doğrulanır)
create table if not exists public.hocalar (
  kullanici_id uuid primary key references auth.users(id) on delete cascade,
  unvan text not null check (unvan in ('Prof. Dr.', 'Doç. Dr.', 'Dr. Öğr. Üyesi', 'Öğr. Gör. Dr.', 'Öğr. Gör.', 'Arş. Gör. Dr.', 'Arş. Gör.')),
  kurum text not null check (char_length(kurum) between 2 and 160),
  bolum_id text not null,
  kurum_eposta text not null check (kurum_eposta ~* '^[^\s@]+@([a-z0-9-]+\.)+edu\.tr$'),
  yok_profil text not null check (yok_profil ~ '^https://akademik\.yok\.gov\.tr/'),
  ozgecmis text not null check (char_length(ozgecmis) between 20 and 2000),
  durum text not null default 'bekliyor' check (durum in ('bekliyor', 'onayli', 'reddedildi', 'durduruldu')),
  yonetim_notu text,
  basvuru timestamptz not null default now(),
  karar timestamptz
);

create table if not exists public.canli_dersler (
  id uuid primary key default gen_random_uuid(),
  hoca_id uuid not null references public.hocalar(kullanici_id) on delete cascade,
  bolum_id text not null,
  ders_id text not null,
  baslik text not null check (char_length(baslik) between 3 and 120),
  aciklama text not null default '' check (char_length(aciklama) <= 1000),
  baslangic timestamptz not null,
  sure_dk integer not null check (sure_dk between 30 and 240),
  kapasite integer not null check (kapasite between 1 and 500),
  baglanti text not null check (baglanti ~ '^https://'),
  durum text not null default 'yayinda' check (durum in ('yayinda', 'iptal')),
  olusturulma timestamptz not null default now()
);
create index if not exists canli_dersler_bolum on public.canli_dersler (bolum_id, baslangic);
create index if not exists canli_dersler_hoca on public.canli_dersler (hoca_id, baslangic);

-- Canlı ders ödemesi de odemeler tablosuna yazılır (paket yerine canli_ders_id dolu, gün 0)
alter table public.odemeler alter column plan drop not null;
alter table public.odemeler drop constraint if exists odemeler_gun_check;
alter table public.odemeler add constraint odemeler_gun_check check (gun >= 0);
alter table public.odemeler add column if not exists canli_ders_id uuid references public.canli_dersler(id) on delete set null;

-- Katılım: ödeme onaylanınca eklenir; hocanın payı o anki tutardan hesaplanıp saklanır
create table if not exists public.canli_katilimlar (
  canli_ders_id uuid not null references public.canli_dersler(id) on delete cascade,
  kullanici_id uuid not null references auth.users(id) on delete cascade,
  odeme_oid text references public.odemeler(merchant_oid) on delete set null,
  tutar_kurus integer not null default 0,
  hoca_pay_kurus integer not null default 0,
  olusturulma timestamptz not null default now(),
  primary key (canli_ders_id, kullanici_id)
);
create index if not exists canli_katilimlar_kullanici on public.canli_katilimlar (kullanici_id);

alter table public.hocalar enable row level security;
alter table public.canli_dersler enable row level security;
alter table public.canli_katilimlar enable row level security;
revoke all on public.hocalar, public.canli_dersler, public.canli_katilimlar from anon, authenticated;

create or replace function public.odeme_onayla(p_oid text, p_ham jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  o public.odemeler;
  bas timestamptz;
  tur_ text;
  bekleyen int;
  eden uuid;
  eden_uyelik uuid;
begin
  select * into o from public.odemeler where merchant_oid = p_oid for update;
  if not found or o.durum <> 'bekliyor' or o.kullanici_id is null then return false; end if;
  update public.odemeler set durum = 'basarili', ham_bildirim = p_ham, tamamlanma = now() where merchant_oid = p_oid;

  -- Canlı ders ödemesi: üyelik değil, derse katılım açılır (hocanın payı %70)
  if o.canli_ders_id is not null then
    insert into public.canli_katilimlar (canli_ders_id, kullanici_id, odeme_oid, tutar_kurus, hoca_pay_kurus)
      values (o.canli_ders_id, o.kullanici_id, p_oid, o.tutar_kurus, (o.tutar_kurus * 70) / 100)
      on conflict (canli_ders_id, kullanici_id) do nothing;
    return true;
  end if;

  -- Aynı kullanıcı için eşzamanlı onaylar sırayla işlensin
  perform pg_advisory_xact_lock(hashtext(o.kullanici_id::text));
  tur_ := coalesce((select tur from public.paketler where id = o.plan), 'bolum');
  select greatest(now(), coalesce(max(u.bitis), now())) into bas from public.uyelikler u
    where u.kullanici_id = o.kullanici_id and coalesce((select tur from public.paketler where id = u.plan), 'bolum') = tur_;
  -- Bölüm üyeliğine, davet ödülünden bekleyen günler de eklenir
  bekleyen := 0;
  if tur_ = 'bolum' then
    select bekleyen_odul_gun into bekleyen from public.profiller where id = o.kullanici_id for update;
    if bekleyen > 0 then update public.profiller set bekleyen_odul_gun = 0 where id = o.kullanici_id; end if;
  end if;
  insert into public.uyelikler (kullanici_id, plan, paket_ad, baslangic, bitis, odeme_oid)
    values (o.kullanici_id, o.plan, o.paket_ad, bas, bas + make_interval(days => o.gun + coalesce(bekleyen, 0)), p_oid);

  -- Davetle gelen öğrencinin ilk bölüm üyeliği: davet edene 30 gün
  if tur_ = 'bolum' then
    select davet_eden into eden from public.profiller where id = o.kullanici_id;
    if eden is not null and eden <> o.kullanici_id then
      insert into public.davet_odulleri (davet_edilen, davet_eden, odeme_oid, gun) values (o.kullanici_id, eden, p_oid, 30)
        on conflict (davet_edilen) do nothing;
      if found then
        perform pg_advisory_xact_lock(hashtext(eden::text));
        select u.id into eden_uyelik from public.uyelikler u
          where u.kullanici_id = eden and u.bitis > now() and coalesce((select tur from public.paketler where id = u.plan), 'bolum') = 'bolum'
          order by u.bitis desc limit 1;
        if eden_uyelik is not null then
          update public.uyelikler set bitis = bitis + interval '30 days' where id = eden_uyelik;
        else
          update public.profiller set bekleyen_odul_gun = bekleyen_odul_gun + 30 where id = eden;
        end if;
      end if;
    end if;
  end if;
  return true;
end $$;
revoke all on function public.odeme_onayla(text, jsonb) from public, anon, authenticated;
