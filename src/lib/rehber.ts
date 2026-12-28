import "server-only";
import { bolumGetir, dersSorulari, mufredatGetir, mufredatliDersIdleri, tumBolumler, tumDersler } from "./depo";
import { alanlar } from "./katalog";
import type { Bolum, Ders } from "./tipler";

export const siteAdresi = () =>
  (process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")).replace(/\/$/, "");

/** Rehberde yalnızca ders listesi olan bölümler yer alır (boş sayfa arama motorunda kötü görünür) */
export async function rehberBolumleri(): Promise<{ alan: { id: string; ad: string }; bolumler: (Bolum & { dersSayisi: number })[] }[]> {
  const [bolumler, dersler] = await Promise.all([tumBolumler(), tumDersler()]);
  const sayi = new Map<string, number>();
  for (const d of dersler) sayi.set(d.bolumId, (sayi.get(d.bolumId) ?? 0) + 1);
  return alanlar
    .map((a) => ({
      alan: { id: a.id, ad: a.ad },
      bolumler: bolumler.filter((b) => b.fakulteId === a.id && sayi.has(b.id)).map((b) => ({ ...b, dersSayisi: sayi.get(b.id)! }))
        .sort((x, y) => x.ad.localeCompare(y.ad, "tr")),
    }))
    .filter((g) => g.bolumler.length);
}

export async function rehberBolum(bolumId: string): Promise<{ bolum: Bolum; dersler: Ders[] } | null> {
  const bolum = await bolumGetir(bolumId);
  if (!bolum) return null;
  const dersler = (await tumDersler()).filter((d) => d.bolumId === bolum.id).sort((a, b) => a.sinif - b.sinif || a.donem.localeCompare(b.donem) || a.ad.localeCompare(b.ad, "tr"));
  return dersler.length ? { bolum, dersler } : null;
}

/** Ders sayfası: müfredat (varsa) ve ücretsiz deneme haftasından en fazla 3 örnek soru (yalnızca editör onaylı) */
export async function rehberDers(bolumId: string, dersId: string) {
  const b = await rehberBolum(bolumId);
  const ders = b?.dersler.find((d) => d.id === dersId);
  if (!b || !ders) return null;
  const [mufredat, sorular] = await Promise.all([mufredatGetir(ders.id), dersSorulari(ders.id, [1]).catch(() => [])]);
  const ornekler = sorular.filter((s) => s.kaynak === "editor" && (s.tip === "coktan" || s.tip === "dy")).slice(0, 3);
  return { bolum: b.bolum, ders, mufredat: mufredat ?? null, ornekler };
}

export async function rehberAdresleri(): Promise<string[]> {
  const [gruplar, dersler, hazir] = await Promise.all([rehberBolumleri(), tumDersler(), mufredatliDersIdleri()]);
  const bolumler = new Set(gruplar.flatMap((g) => g.bolumler.map((b) => b.id)));
  return [
    "/rehber",
    ...[...bolumler].map((b) => `/rehber/${b}`),
    ...dersler.filter((d) => bolumler.has(d.bolumId) && hazir.has(d.id)).map((d) => `/rehber/${d.bolumId}/${d.id}`),
  ];
}
