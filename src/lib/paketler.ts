import "server-only";
import { sql } from "./db";

export type Paket = {
  id: string; ad: string; aciklama: string; fiyatKurus: number; gun: number; aktif: boolean; oneCikan: boolean; sira: number;
};
type Satir = { id: string; ad: string; aciklama: string; fiyat_kurus: number; gun: number; aktif: boolean; one_cikan: boolean; sira: number };
const cevir = (p: Satir): Paket => ({ id: p.id, ad: p.ad, aciklama: p.aciklama, fiyatKurus: p.fiyat_kurus, gun: p.gun, aktif: p.aktif, oneCikan: p.one_cikan, sira: p.sira });

export async function tumPaketler(): Promise<Paket[]> {
  return (await sql()<Satir[]>`select * from paketler order by sira, fiyat_kurus`).map(cevir);
}

export async function aktifPaketler(): Promise<Paket[]> {
  return (await sql()<Satir[]>`select * from paketler where aktif order by sira, fiyat_kurus`).map(cevir);
}

export async function paketGetir(id: string): Promise<Paket | undefined> {
  const [p] = await sql()<Satir[]>`select * from paketler where id = ${id}`;
  return p ? cevir(p) : undefined;
}

export async function paketKaydet(p: Paket, yeni: boolean): Promise<void> {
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

/** Fiyatı en düşük günlük maliyete göre "tasarruf" hesabı için referans paket */
export function tasarrufHesapla(paketler: Paket[], p: Paket): number {
  const enKisa = [...paketler].sort((a, b) => a.gun - b.gun)[0];
  if (!enKisa || enKisa.id === p.id || p.gun <= enKisa.gun) return 0;
  const esdeger = Math.round((enKisa.fiyatKurus / enKisa.gun) * p.gun);
  return Math.max(0, esdeger - p.fiyatKurus);
}
