import "server-only";
import { promises as fs } from "fs";
import path from "path";
import type { Bolum, Ders, Fakulte, Mufredat } from "./tipler";
import { bolumler, dersler, fakulteler, ornekMufredatlar } from "./tohum";

/**
 * Geçici yerel depo: tohum veri + .veri/depo.json içindeki eklemeler.
 * Üyelik bölümünde Supabase'e taşınacak (şema: supabase/sema.sql).
 */
type DepoDosyasi = { ekDersler: Ders[]; dersGuncellemeleri: Record<string, string[]>; mufredatlar: Mufredat[] };

const DOSYA = path.join(process.cwd(), ".veri", "depo.json");

async function oku(): Promise<DepoDosyasi> {
  try {
    const ham = await fs.readFile(DOSYA, "utf8");
    const veri = JSON.parse(ham) as Partial<DepoDosyasi>;
    return { ekDersler: veri.ekDersler ?? [], dersGuncellemeleri: veri.dersGuncellemeleri ?? {}, mufredatlar: veri.mufredatlar ?? [] };
  } catch {
    return { ekDersler: [], dersGuncellemeleri: {}, mufredatlar: [] };
  }
}

async function yaz(veri: DepoDosyasi) {
  await fs.mkdir(path.dirname(DOSYA), { recursive: true });
  const gecici = `${DOSYA}.tmp`;
  await fs.writeFile(gecici, JSON.stringify(veri, null, 2), "utf8");
  await fs.rename(gecici, DOSYA);
}

export async function tumFakulteler(): Promise<Fakulte[]> {
  return fakulteler;
}

export async function fakulteBolumleri(fakulteId: string): Promise<Bolum[]> {
  return bolumler.filter((b) => b.fakulteId === fakulteId);
}

export async function tumBolumler(): Promise<Bolum[]> {
  return bolumler;
}

export async function bolumGetir(id: string): Promise<Bolum | undefined> {
  return bolumler.find((b) => b.id === id);
}

export async function tumDersler(): Promise<Ders[]> {
  const v = await oku();
  return [...dersler, ...v.ekDersler].map((d) =>
    v.dersGuncellemeleri[d.id] ? { ...d, konuBasliklari: v.dersGuncellemeleri[d.id] } : d,
  );
}

export async function bolumDersleri(bolumId: string): Promise<Ders[]> {
  return (await tumDersler())
    .filter((d) => d.bolumId === bolumId)
    .sort((a, b) => a.sinif - b.sinif || a.donem.localeCompare(b.donem, "tr") * -1 || a.kod.localeCompare(b.kod));
}

export async function dersGetir(id: string): Promise<Ders | undefined> {
  return (await tumDersler()).find((d) => d.id === id);
}

export async function dersEkle(ders: Ders): Promise<void> {
  const v = await oku();
  if ((await tumDersler()).some((d) => d.id === ders.id)) throw new Error("Bu kimlikle bir ders zaten var.");
  v.ekDersler.push(ders);
  await yaz(v);
}

export async function konuBasliklariniGuncelle(dersId: string, basliklar: string[]): Promise<void> {
  const v = await oku();
  const ek = v.ekDersler.find((d) => d.id === dersId);
  if (ek) ek.konuBasliklari = basliklar;
  else v.dersGuncellemeleri[dersId] = basliklar;
  await yaz(v);
}

export async function mufredatGetir(dersId: string): Promise<Mufredat | undefined> {
  const v = await oku();
  return v.mufredatlar.find((m) => m.dersId === dersId) ?? ornekMufredatlar.find((m) => m.dersId === dersId);
}

export async function mufredatKaydet(m: Mufredat): Promise<void> {
  const v = await oku();
  v.mufredatlar = [...v.mufredatlar.filter((x) => x.dersId !== m.dersId), m];
  await yaz(v);
}
