-- e-üni GÜNCELLEME 17 (İngilizce Hazırlık paketi: 500 ₺, 10 ay; bölüm derslerinden ayrı).
-- Supabase > SQL Editor'da bir kez çalıştırın. Tekrar çalıştırmak sorun çıkarmaz.
-- İngilizce Hazırlık paketi (500 ₺, 10 ay). Paket türü: 'bolum' (bölüm dersleri) / 'ingilizce' (bölüm derslerini açmaz).
alter table public.paketler add column if not exists tur text not null default 'bolum' check (tur in ('bolum', 'ingilizce'));
insert into public.paketler (id, ad, aciklama, fiyat_kurus, gun, aktif, one_cikan, sira, tur)
values ('ingilizce-hazirlik', 'İngilizce Hazırlık', 'Hazırlık okulu için 10 ay erişim', 50000, 304, true, false, 3, 'ingilizce')
on conflict (id) do update set ad = excluded.ad, aciklama = excluded.aciklama, fiyat_kurus = excluded.fiyat_kurus, gun = excluded.gun,
  aktif = true, tur = 'ingilizce';

-- Ödeme onayı: yeni üyelik yalnızca AYNI türdeki mevcut üyeliğin ardına eklenir
-- (İngilizce Hazırlık alan dönemlik üyenin İngilizce süresi hemen başlar).
create or replace function public.odeme_onayla(p_oid text, p_ham jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  o public.odemeler;
  bas timestamptz;
  tur_ text;
begin
  select * into o from public.odemeler where merchant_oid = p_oid for update;
  if not found or o.durum <> 'bekliyor' or o.kullanici_id is null then return false; end if;
  update public.odemeler set durum = 'basarili', ham_bildirim = p_ham, tamamlanma = now() where merchant_oid = p_oid;
  -- Aynı kullanıcı için eşzamanlı onaylar sırayla işlensin
  perform pg_advisory_xact_lock(hashtext(o.kullanici_id::text));
  tur_ := coalesce((select tur from public.paketler where id = o.plan), 'bolum');
  select greatest(now(), coalesce(max(u.bitis), now())) into bas from public.uyelikler u
    where u.kullanici_id = o.kullanici_id and coalesce((select tur from public.paketler where id = u.plan), 'bolum') = tur_;
  insert into public.uyelikler (kullanici_id, plan, paket_ad, baslangic, bitis, odeme_oid)
    values (o.kullanici_id, o.plan, o.paket_ad, bas, bas + make_interval(days => o.gun), p_oid);
  return true;
end $$;
revoke all on function public.odeme_onayla(text, jsonb) from public, anon, authenticated;
select id, ad, fiyat_kurus / 100 as fiyat_tl, gun, tur, aktif from public.paketler order by sira;
