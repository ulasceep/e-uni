import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { sql } from "./db";
import { supabaseSunucu } from "./supabase/sunucu";

export const tlYaz = (kurus: number) => (kurus / 100).toLocaleString("tr-TR", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + " ₺";

export type Profil = {
  id: string; ad: string; soyad: string; dogumYili: number; universite: string; bolumId: string; sinif: number; rol: "ogrenci" | "admin";
};
export type Uyelik = { aktif: boolean; paketAd: string | null; bitis: string | null };
export type Oturum = { kullaniciId: string; eposta: string; profil: Profil | null; uyelik: Uyelik };

/** Kullanıcı kimliğinden oturum bilgisi (profil + üyelik); çerez gerektirmez (ör. zamanlanmış görevler) */
export async function kullaniciOturumu(id: string, eposta = ""): Promise<Oturum> {
  const db = sql();
  const [[p], [u]] = await Promise.all([
    db<{ ad: string; soyad: string; dogum_yili: number; universite: string; bolum_id: string; sinif: number; rol: Profil["rol"] }[]>`
      select ad, soyad, dogum_yili, universite, bolum_id, sinif, rol from profiller where id = ${id}`,
    db<{ paket_ad: string | null; bitis: Date | null; aktif: boolean }[]>`
      select
        (select paket_ad from uyelikler where kullanici_id = ${id} and baslangic <= now() and bitis > now() order by bitis desc limit 1) as paket_ad,
        (select max(bitis) from uyelikler where kullanici_id = ${id}) as bitis,
        exists (select 1 from uyelikler where kullanici_id = ${id} and baslangic <= now() and bitis > now()) as aktif`,
  ]);
  return {
    kullaniciId: id,
    eposta,
    profil: p ? { id, ad: p.ad, soyad: p.soyad, dogumYili: p.dogum_yili, universite: p.universite, bolumId: p.bolum_id, sinif: p.sinif, rol: p.rol } : null,
    uyelik: { aktif: u.aktif, paketAd: u.paket_ad, bitis: u.aktif && u.bitis ? u.bitis.toISOString() : null },
  };
}

/** Mevcut isteğin oturumu (istek başına bir kez hesaplanır) */
export const oturumGetir = cache(async (): Promise<Oturum | null> => {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return null;
  const supabase = await supabaseSunucu();
  // İmza yerel doğrulanır (bkz. middleware); kullanıcı kimliği ve e-posta token içinden okunur
  const { data } = await supabase.auth.getClaims();
  const id = data?.claims?.sub;
  if (!id) return null;
  return kullaniciOturumu(id, typeof data.claims.email === "string" ? data.claims.email : "");
});

export const adminMi = (o: Oturum | null) => o?.profil?.rol === "admin";
/** Admin her şeye erişir; öğrenci aktif üyelik ister */
export const erisimVarMi = (o: Oturum | null) => Boolean(o?.profil && (o.uyelik.aktif || adminMi(o)));

/** Sayfa korumaları (Server Component) */
export async function girisGerekli(sonra = "/panel"): Promise<Oturum> {
  const o = await oturumGetir();
  if (!o) redirect(`/giris?sonra=${encodeURIComponent(sonra)}`);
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
