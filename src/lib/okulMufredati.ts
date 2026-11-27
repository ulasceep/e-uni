import "server-only";
import planlar from "./okulMufredatlari.json";
import { tumDersler } from "./depo";
import type { Ders } from "./tipler";

/**
 * Üniversiteye özel ders planları.
 *
 * Her üniversitenin bölüm ders planı (okulun kendi ders kodu/adı, yarıyılı, zorunlu/seçmeli) resmi kaynağından
 * araştırılıp icerik/okul-mufredatlari/ altında tutulur; scripts/mufredat/derle.mjs doğrulayıp okulMufredatlari.json'a derler.
 * Okulun dersi sitedeki ortak ders havuzundan bir derse "havuz" ile bağlanır: içerik (konu anlatımı, sorular, video)
 * havuzdaki dersten gelir, öğrenci kendi okulunun kodunu ve adını görür.
 * Planı henüz eklenmemiş okulun öğrencisi bölümün genel ders listesini görür.
 */
export type PlanDersi = { yy: number; kod: string; ad: string; tur: "Z" | "S"; havuz: string | null };
export type OkulPlani = {
  universite: string; bolum: string; program: string; kaynak: string; plan: string | null; erisim: string; dersler: PlanDersi[];
};

const PLANLAR = planlar as unknown as Record<string, OkulPlani>;

export function okulPlani(universite: string, bolumId: string): OkulPlani | null {
  return PLANLAR[`${bolumId}|${universite}`] ?? null;
}

/** Bir bölümün planı eklenmiş üniversiteleri (yönetim ekranı için) */
export function planliUniversiteler(bolumId: string): string[] {
  return Object.values(PLANLAR).filter((p) => p.bolum === bolumId).map((p) => p.universite).sort((a, b) => a.localeCompare(b, "tr"));
}

export const yariyilSinif = (yy: number) => Math.ceil(yy / 2);
export const yariyilDonem = (yy: number): "Güz" | "Bahar" => (yy % 2 === 1 ? "Güz" : "Bahar");

export type OkulDersi = PlanDersi & { ders: Ders | null };

/** Öğrencinin okul planı, havuzdaki derslerle birlikte (plan yoksa null) */
export async function ogrencininPlani(profil: { universite: string; bolumId: string }): Promise<{ plan: OkulPlani; dersler: OkulDersi[] } | null> {
  const plan = okulPlani(profil.universite, profil.bolumId);
  if (!plan) return null;
  const havuz = new Map((await tumDersler()).map((d) => [d.id, d]));
  return { plan, dersler: plan.dersler.map((d) => ({ ...d, ders: d.havuz ? havuz.get(d.havuz) ?? null : null })) };
}

/**
 * Öğrencinin göreceği havuz dersleri: okul planı varsa yalnızca plandaki derslere bağlı olanlar
 * (okulun kendi kodu ve adıyla), yoksa bölümün tüm dersleri. Kampüs kanalları, testler ve takvim bunu kullanır.
 */
export async function ogrencininDersleri(profil: { universite: string; bolumId: string; rol?: string }, bolumDersleri: Ders[]): Promise<Ders[]> {
  if (profil.rol === "admin") return bolumDersleri;
  const p = okulPlani(profil.universite, profil.bolumId);
  if (!p) return bolumDersleri;
  const okulda = new Map<string, PlanDersi>();
  for (const d of p.dersler) if (d.havuz && !okulda.has(d.havuz)) okulda.set(d.havuz, d);
  return bolumDersleri
    .filter((d) => okulda.has(d.id))
    .map((d) => { const o = okulda.get(d.id)!; return { ...d, kod: o.kod, ad: o.ad, sinif: yariyilSinif(o.yy), donem: yariyilDonem(o.yy) }; })
    .sort((a, b) => a.sinif - b.sinif || (a.donem === b.donem ? 0 : a.donem === "Güz" ? -1 : 1) || a.kod.localeCompare(b.kod));
}

/** Havuzdaki ders, öğrencinin okulunda hangi kod/adla okutuluyor? (ders sayfası başlığı için) */
export function okuldakiAdi(profil: { universite: string; bolumId: string }, dersId: string): PlanDersi | null {
  return okulPlani(profil.universite, profil.bolumId)?.dersler.find((d) => d.havuz === dersId) ?? null;
}
