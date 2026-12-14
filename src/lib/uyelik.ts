import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { sql } from "./db";
import { supabaseSunucu } from "./supabase/sunucu";
import { oturumGecerliMi } from "./oturumlar";

export const tlYaz = (kurus: number) => (kurus / 100).toLocaleString("tr-TR", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + " ₺";

export type Profil = {
  id: string; ad: string; soyad: string; dogumYili: number | null; universite: string; bolumId: string; sinif: number; rol: "ogrenci" | "admin";
};
/**
 * kapsam: "tum" = bölümün tüm dersleri (yıllık, 300+ gün), "secili" = dönemlik/yaz okulu: yalnızca onaylanan en fazla `dersSiniri` ders
 * aktifId: şu an geçerli üyelik kaydı (dönemlik ders kilidi bu kayda bağlanır)
 * dersSiniri: paketin ders sınırı (paketler.ders_siniri; boşsa DONEMLIK_DERS_SINIRI), "tum" kapsamda null
 * Bu alanların hepsi bölüm üyeliğine aittir; İngilizce/ALES/KPSS üyelikleri ayrı tutulur (ekBitis, türe göre) ve bölüm derslerini açmaz.
 */
export type Uyelik = {
  aktif: boolean; paketAd: string | null; bitis: string | null; kapsam: "tum" | "secili" | null; aktifId: string | null; dersSiniri: number | null;
  ekBitis: Partial<Record<string, string>>;
};
/** Bu süreden uzun üyelik "yıllık" sayılır ve bölümün tüm derslerini açar */
export const YILLIK_GUN = 300;
export const DONEMLIK_DERS_SINIRI = 8;
export type Oturum = { kullaniciId: string; eposta: string; profil: Profil | null; uyelik: Uyelik };

/** Kullanıcı kimliğinden oturum bilgisi (profil + üyelik); çerez gerektirmez (ör. zamanlanmış görevler) */
export async function kullaniciOturumu(id: string, eposta = ""): Promise<Oturum> {
  const db = sql();
  // İngilizce/ALES/KPSS paketiyle alınan üyelikler bölüm üyeliği sayılmaz (to_jsonb: tur sütunu yoksa da çalışır)
  const bolumde = (alan: string) => db.unsafe(`not exists (select 1 from paketler pk where pk.id = ${alan} and coalesce(to_jsonb(pk) ->> 'tur', 'bolum') <> 'bolum')`);
  const [[p], [u], ek] = await Promise.all([
    db<{ ad: string; soyad: string; dogum_yili: number | null; universite: string; bolum_id: string; sinif: number; rol: Profil["rol"] }[]>`
      select ad, soyad, dogum_yili, universite, bolum_id, sinif, rol from profiller where id = ${id}`,
    db<{ paket_ad: string | null; bitis: Date | null; aktif: boolean; aktif_id: string | null; tum: boolean; ders_siniri: number | null; }[]>`
      select
        (select paket_ad from uyelikler u where kullanici_id = ${id} and baslangic <= now() and bitis > now() and ${bolumde("u.plan")} order by bitis desc limit 1) as paket_ad,
        (select id from uyelikler u where kullanici_id = ${id} and baslangic <= now() and bitis > now() and ${bolumde("u.plan")} order by bitis desc limit 1) as aktif_id,
        -- to_jsonb: ders_siniri sütunu henüz eklenmemiş veritabanında da hata vermez
        (select (to_jsonb(pk) ->> 'ders_siniri')::int from uyelikler u join paketler pk on pk.id = u.plan
          where u.kullanici_id = ${id} and u.baslangic <= now() and u.bitis > now() and ${bolumde("u.plan")} order by u.bitis desc limit 1) as ders_siniri,
        exists (select 1 from uyelikler u where kullanici_id = ${id} and baslangic <= now() and bitis > now() and ${bolumde("u.plan")}
                and bitis - baslangic >= make_interval(days => ${YILLIK_GUN})) as tum,
        (select max(bitis) from uyelikler u where kullanici_id = ${id} and ${bolumde("u.plan")}) as bitis,
        exists (select 1 from uyelikler u where kullanici_id = ${id} and baslangic <= now() and bitis > now() and ${bolumde("u.plan")}) as aktif`,
    db<{ tur: string; bitis: Date }[]>`
      select to_jsonb(pk) ->> 'tur' as tur, max(u.bitis) as bitis from uyelikler u join paketler pk on pk.id = u.plan
      where u.kullanici_id = ${id} and u.bitis > now() and coalesce(to_jsonb(pk) ->> 'tur', 'bolum') <> 'bolum' group by 1`,
  ]);
  return {
    kullaniciId: id,
    eposta,
    profil: p ? { id, ad: p.ad, soyad: p.soyad, dogumYili: p.dogum_yili, universite: p.universite, bolumId: p.bolum_id, sinif: p.sinif, rol: p.rol } : null,
    uyelik: {
      aktif: u.aktif, paketAd: u.paket_ad, bitis: u.aktif && u.bitis ? u.bitis.toISOString() : null,
      kapsam: u.aktif ? (u.tum ? "tum" : "secili") : null, aktifId: u.aktif_id,
      dersSiniri: u.aktif && !u.tum ? (u.ders_siniri ?? DONEMLIK_DERS_SINIRI) : null,
      ekBitis: Object.fromEntries(ek.map((e) => [e.tur, e.bitis.toISOString()])),
    },
  };
}

/**
 * Mevcut isteğin oturumu (istek başına bir kez hesaplanır).
 * sonlandi: belirteç geçerli ama oturum başka bir cihazdan girişle kapatılmış (en fazla 2 cihaz kuralı).
 */
export const oturumDurumu = cache(async (): Promise<{ oturum: Oturum | null; sonlandi: boolean; oturumId: string | null }> => {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return { oturum: null, sonlandi: false, oturumId: null };
  const supabase = await supabaseSunucu();
  // İmza yerel doğrulanır (bkz. middleware); kullanıcı kimliği ve e-posta token içinden okunur
  const { data } = await supabase.auth.getClaims();
  const id = data?.claims?.sub;
  if (!id) return { oturum: null, sonlandi: false, oturumId: null };
  const oturumId = typeof data.claims.session_id === "string" ? data.claims.session_id : null;
  const [oturum, gecerli] = await Promise.all([
    kullaniciOturumu(id, typeof data.claims.email === "string" ? data.claims.email : ""),
    // Oturum tablosuna erişilemezse (beklenmedik durum) kullanıcı dışarıda bırakılmaz
    oturumId ? oturumGecerliMi(oturumId).catch(() => ({ var: true, onayli: true })) : Promise.resolve({ var: false, onayli: false }),
  ]);
  // Oturum kimliği olmayan belirteç tanınmaz
  if (!oturumId) return { oturum: null, sonlandi: false, oturumId };
  // Başka cihazdan girişle ya da "diğer cihazlardan çık" ile kapatılmış oturum
  if (!gecerli.var) return { oturum: null, sonlandi: true, oturumId };
  // Sitenin giriş akışından geçmemiş (doğrudan Supabase'den alınmış) oturum: e-posta kodunu ve cihaz sınırını atlatmasın
  if (!gecerli.onayli) return { oturum: null, sonlandi: false, oturumId };
  return { oturum, sonlandi: false, oturumId };
});

export const oturumGetir = cache(async (): Promise<Oturum | null> => (await oturumDurumu()).oturum);

export const adminMi = (o: Oturum | null) => o?.profil?.rol === "admin";
/** Admin her şeye erişir; öğrenci aktif üyelik ister */
export const erisimVarMi = (o: Oturum | null) => Boolean(o?.profil && (o.uyelik.aktif || adminMi(o)));

/** Ücretsiz deneme: üyeliği olmayan kayıtlı öğrenciler her dersin bu haftasının konu anlatımını ve testlerini kullanabilir */
export const UCRETSIZ_HAFTA = 1;
/** Üyeliği olmayan öğrencinin günde oluşturabileceği ücretsiz deneme sınavı */
export const GUNLUK_UCRETSIZ_SINAV = 3;
export const haftaErisimi = (o: Oturum | null, hafta: number) => erisimVarMi(o) || (Boolean(o?.profil) && hafta === UCRETSIZ_HAFTA);

/** Profili olan (kayıtlı) öğrenci ister; üyelik şartı aramaz (ücretsiz deneme sayfaları) */
export async function profilGerekli(sonra = "/panel"): Promise<Oturum & { profil: Profil }> {
  const o = await girisGerekli(sonra);
  if (!o.profil) redirect("/giris?hata=profil");
  return o as Oturum & { profil: Profil };
}

/** Sayfa korumaları (Server Component) */
export async function girisGerekli(sonra = "/panel"): Promise<Oturum> {
  const { oturum: o, sonlandi } = await oturumDurumu();
  if (!o) redirect(`/giris?${sonlandi ? "neden=cihaz&" : ""}sonra=${encodeURIComponent(sonra)}`);
  return o;
}

export async function uyelikGerekli(sonra = "/panel"): Promise<Oturum & { profil: Profil }> {
  const o = await girisGerekli(sonra);
  if (!o.profil) redirect("/giris?hata=profil");
  if (!erisimVarMi(o)) redirect("/uyelik?gerekli=1");
  return o as Oturum & { profil: Profil };
}

export async function adminGerekli(): Promise<Oturum & { profil: Profil }> {
  const o = await girisGerekli("/admin");
  if (!adminMi(o)) redirect("/panel");
  return o as Oturum & { profil: Profil };
}

/** Öğrenci sadece kendi bölümünün derslerine erişir */
export const bolumErisimi = (o: Oturum & { profil: Profil }, bolumId: string) => adminMi(o) || o.profil.bolumId === bolumId;
