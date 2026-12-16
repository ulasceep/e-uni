-- e-üni GÜNCELLEME 21 (arkadaşını getir).
-- Supabase > SQL Editor'da bir kez çalıştırın. Tekrar çalıştırmak sorun çıkarmaz.

-- Arkadaşını getir: her öğrencinin davet kodu; davetle gelen arkadaş ilk bölüm üyeliğinde
-- %10 indirim alır (uygulama tarafında), arkadaş ödeyince davet edenin üyeliğine 30 gün eklenir.
alter table public.profiller add column if not exists davet_kodu text unique check (davet_kodu ~ '^[A-Z2-9]{6}$');
alter table public.profiller add column if not exists davet_eden uuid references auth.users(id) on delete set null;
-- Ödül anında aktif üyeliği olmayan davet edene, sonraki bölüm üyeliğine eklenecek gün
alter table public.profiller add column if not exists bekleyen_odul_gun integer not null default 0 check (bekleyen_odul_gun >= 0);
create index if not exists profiller_davet_eden on public.profiller (davet_eden) where davet_eden is not null;

-- Her davet edilen için en fazla bir ödül
create table if not exists public.davet_odulleri (
  davet_edilen uuid primary key references auth.users(id) on delete cascade,
  davet_eden uuid not null references auth.users(id) on delete cascade,
  odeme_oid text references public.odemeler(merchant_oid),
  gun integer not null,
  olusturulma timestamptz not null default now()
);
create index if not exists davet_odulleri_eden on public.davet_odulleri (davet_eden);
alter table public.davet_odulleri enable row level security;
revoke all on public.davet_odulleri from anon, authenticated;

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
