import "server-only";
import { sql } from "./db";

/**
 * dersSiniri: paketin açtığı en fazla ders sayısı (boş: süreye göre, 300+ gün tüm dersler, daha kısası 8 ders)
 * satisAylari: yalnızca bu aylarda (1-12, Türkiye saati) satılır (boş: her zaman), ör. Yaz Okulu [6, 7, 8]
 * tur: "bolum" = bölüm dersleri üyeliği · "ingilizce" / "ales" / "kpss" = sınav hazırlık (bölüm derslerini açmaz, her biri ayrı süre işler)
 */
export type PaketTuru = "bolum" | "ingilizce" | "ales" | "kpss";
const TURLER: PaketTuru[] = ["bolum", "ingilizce", "ales", "kpss"];
/** Bölüm dışı paket türlerinin görünen adı */
export const TUR_ADI: Record<Exclude<PaketTuru, "bolum">, string> = { ingilizce: "İngilizce Hazırlık", ales: "ALES", kpss: "KPSS" };
export type Paket = {
  id: string; ad: string; aciklama: string; fiyatKurus: number; gun: number; aktif: boolean; oneCikan: boolean; sira: number;
  dersSiniri: number | null; satisAylari: number[] | null; tur: PaketTuru;
};
type Satir = { id: string; ad: string; aciklama: string; fiyat_kurus: number; gun: number; aktif: boolean; one_cikan: boolean; sira: number; ders_siniri?: number | null; satis_aylari?: number[] | null; tur?: string | null };
const cevir = (p: Satir): Paket => ({
  id: p.id, ad: p.ad, aciklama: p.aciklama, fiyatKurus: p.fiyat_kurus, gun: p.gun, aktif: p.aktif, oneCikan: p.one_cikan, sira: p.sira,
  dersSiniri: p.ders_siniri ?? null, satisAylari: p.satis_aylari?.length ? p.satis_aylari : null,
  tur: TURLER.includes(p.tur as PaketTuru) ? (p.tur as PaketTuru) : "bolum",
});

/** Paket şu an satın alınabilir mi (aktif ve satış ayı içinde) */
export function satista(p: Paket, an = new Date()): boolean {
  if (!p.aktif) return false;
  if (!p.satisAylari) return true;
  const ay = Number(new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Istanbul", month: "numeric" }).format(an));
  return p.satisAylari.includes(ay);
}

export async function tumPaketler(): Promise<Paket[]> {
  return (await sql()<Satir[]>`select * from paketler order by sira, fiyat_kurus`).map(cevir);
}

/** Şu an satışta olan paketler (Yaz Okulu yalnızca yaz aylarında) */
export async function aktifPaketler(): Promise<Paket[]> {
  return (await sql()<Satir[]>`select * from paketler where aktif order by sira, fiyat_kurus`).map(cevir).filter((p) => satista(p));
}

export async function paketGetir(id: string): Promise<Paket | undefined> {
  const [p] = await sql()<Satir[]>`select * from paketler where id = ${id}`;
  return p ? cevir(p) : undefined;
}

export async function paketKaydet(p: Omit<Paket, "dersSiniri" | "satisAylari" | "tur">, yeni: boolean): Promise<void> {
  const db = sql();
  if (yeni) {
    const r = await db`
      insert into paketler (id, ad, aciklama, fiyat_kurus, gun, aktif, one_cikan, sira)
      values (${p.id}, ${p.ad}, ${p.aciklama}, ${p.fiyatKurus}, ${p.gun}, ${p.aktif}, ${p.oneCikan}, ${p.sira})
      on conflict (id) do nothing`;
    if (r.count === 0) throw new Error("Bu kimlikle bir paket zaten var.");
  } else {
    const r = await db`
      update paketler set ad = ${p.ad}, aciklama = ${p.aciklama}, fiyat_kurus = ${p.fiyatKurus}, gun = ${p.gun},
        aktif = ${p.aktif}, one_cikan = ${p.oneCikan}, sira = ${p.sira}
      where id = ${p.id}`;
    if (r.count === 0) throw new Error("Paket bulunamadı.");
  }
}

/**
 * "Tasarruf": aynı süreyi en kısa (mevsimlik olmayan) paketi art arda alarak karşılamaya göre fark.
 * Ör. yıllık 1.800 ₺, dönemlik 1.200 ₺ → 2 dönem 2.400 ₺ → 600 ₺ tasarruf. Yalnızca en az iki katı süreli paketlerde gösterilir.
 */
export function tasarrufHesapla(paketler: Paket[], p: Paket): number {
  const enKisa = paketler.filter((x) => !x.satisAylari && x.tur === "bolum").sort((a, b) => a.gun - b.gun)[0];
  if (!enKisa || enKisa.id === p.id || p.satisAylari || p.tur !== "bolum") return 0;
  const kat = Math.round(p.gun / enKisa.gun);
  if (kat < 2) return 0;
  return Math.max(0, kat * enKisa.fiyatKurus - p.fiyatKurus);
}
