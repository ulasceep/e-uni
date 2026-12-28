import "server-only";
import planlar from "./okulMufredatlari.json";
import type { Ders } from "./tipler";
import { sql } from "./db";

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


/**
 * Okul planından önerilen dersler (öğrenci henüz kendi seçimini yapmadıysa varsayılan liste).
 * Okul planları her zaman güncel/doğru olmadığı için yalnızca öneridir; öğrenci "Derslerimi seç" ekranında düzeltir.
 * Öğrencinin sınıfına kadar olan dersler önerilir; yalnizSinif verilirse yalnızca kendi sınıfınınkiler (dönemlik paket).
 */
export function onerilenDersIdleri(profil: { universite: string; bolumId: string; sinif?: number }, bolumDersleri: Ders[], yalnizSinif = false): string[] {
  const uygun = (sinif: number) => !profil.sinif || (yalnizSinif ? sinif === profil.sinif : sinif <= profil.sinif);
  const p = okulPlani(profil.universite, profil.bolumId);
  if (p) {
    const okulda = new Set(p.dersler.filter((d) => uygun(Math.ceil(d.yy / 2))).map((d) => d.havuz).filter(Boolean));
    const l = bolumDersleri.filter((d) => okulda.has(d.id)).map((d) => d.id);
    if (l.length) return l;
  }
  return bolumDersleri.filter((d) => uygun(d.sinif)).map((d) => d.id);
}

/** Okul planı olan öğrencide katalog derslerinin okuldaki yarıyılı (ders kimliği → yarıyıl). Yalnızca sıralama/gruplama için. */
export function okulDonemleri(profil: { universite: string; bolumId: string }, bolumDersleri: Ders[]): Map<string, number> {
  const p = okulPlani(profil.universite, profil.bolumId);
  const katalog = new Set(bolumDersleri.map((d) => d.id));
  const m = new Map<string, number>();
  for (const d of p?.dersler ?? []) if (d.havuz && katalog.has(d.havuz) && !m.has(d.havuz)) m.set(d.havuz, d.yy);
  return m;
}

/** Öğrencinin kaydettiği ders seçimi (hiç seçim yapmadıysa null) */
export async function dersSecimi(kullaniciId: string): Promise<string[] | null> {
  const [r] = await sql()<{ dersler: string[] }[]>`select dersler from ders_secimleri where kullanici_id = ${kullaniciId}`.catch(() => []);
  return r ? r.dersler : null;
}

/**
 * Öğrencinin göreceği dersler: kendi seçtiği dersler; seçim yoksa okul planından önerilenler.
 * Kampüs kanalları, testler, takvim ve not asistanı bunu kullanır. Yönetici bölümün tüm derslerini görür.
 */
export async function ogrencininDersleri(profil: { universite: string; bolumId: string; sinif?: number; rol?: string; id?: string }, bolumDersleri: Ders[]): Promise<Ders[]> {
  if (profil.rol === "admin") return bolumDersleri;
  const secim = profil.id ? await dersSecimi(profil.id) : null;
  const idler = new Set(secim ?? onerilenDersIdleri(profil, bolumDersleri));
  return bolumDersleri.filter((d) => idler.has(d.id));
}
