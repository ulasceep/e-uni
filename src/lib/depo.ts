import "server-only";
import { promises as fs } from "fs";
import path from "path";
import type { Bolum, Ders, Fakulte, Mufredat, Sinav, Soru } from "./tipler";
import { bolumler, dersler, fakulteler, ornekMufredatlar } from "./tohum";
import { ornekSorular } from "./tohumSorular";

/**
 * Geçici yerel depo: tohum veri + .veri/depo.json içindeki eklemeler.
 * Üyelik bölümünde Supabase'e taşınacak (şema: supabase/sema.sql).
 */
type DepoDosyasi = {
  ekDersler: Ders[];
  dersGuncellemeleri: Record<string, string[]>;
  mufredatlar: Mufredat[];
  sorular: Soru[];
  sinavlar: Sinav[];
};

const DOSYA = path.join(process.cwd(), ".veri", "depo.json");

async function oku(): Promise<DepoDosyasi> {
  try {
    const ham = await fs.readFile(DOSYA, "utf8");
    const veri = JSON.parse(ham) as Partial<DepoDosyasi>;
    return {
      ekDersler: veri.ekDersler ?? [],
      dersGuncellemeleri: veri.dersGuncellemeleri ?? {},
      mufredatlar: veri.mufredatlar ?? [],
      sorular: veri.sorular ?? [],
      sinavlar: veri.sinavlar ?? [],
    };
  } catch {
    return { ekDersler: [], dersGuncellemeleri: {}, mufredatlar: [], sorular: [], sinavlar: [] };
  }
}

// Eşzamanlı yazmalar birbirini ezmesin diye tüm değişiklikler sırayla yapılır
let kuyruk: Promise<unknown> = Promise.resolve();
function degistir<T>(fn: (v: DepoDosyasi) => T | Promise<T>): Promise<T> {
  const is = kuyruk.then(async () => {
    const v = await oku();
    const sonuc = await fn(v);
    await yaz(v);
    return sonuc;
  });
  kuyruk = is.catch(() => undefined);
  return is;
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
  await degistir((v) => {
    if ([...dersler, ...v.ekDersler].some((d) => d.id === ders.id)) throw new Error("Bu kimlikle bir ders zaten var.");
    v.ekDersler.push(ders);
  });
}

export async function konuBasliklariniGuncelle(dersId: string, basliklar: string[]): Promise<void> {
  await degistir((v) => {
    const ek = v.ekDersler.find((d) => d.id === dersId);
    if (ek) ek.konuBasliklari = basliklar;
    else v.dersGuncellemeleri[dersId] = basliklar;
  });
}

export async function mufredatGetir(dersId: string): Promise<Mufredat | undefined> {
  const v = await oku();
  return v.mufredatlar.find((m) => m.dersId === dersId) ?? ornekMufredatlar.find((m) => m.dersId === dersId);
}

export async function mufredatKaydet(m: Mufredat): Promise<void> {
  await degistir((v) => {
    v.mufredatlar = [...v.mufredatlar.filter((x) => x.dersId !== m.dersId), m];
  });
}

// ---- Soru havuzu ----
export async function dersSorulari(dersId: string): Promise<Soru[]> {
  const v = await oku();
  return [...ornekSorular, ...v.sorular].filter((s) => s.dersId === dersId);
}

export async function sorulariGetir(idler: string[]): Promise<Soru[]> {
  const v = await oku();
  const harita = new Map([...ornekSorular, ...v.sorular].map((s) => [s.id, s]));
  return idler.map((id) => harita.get(id)).filter((s): s is Soru => Boolean(s));
}

export async function sorulariEkle(yeni: Soru[]): Promise<void> {
  if (!yeni.length) return;
  await degistir((v) => {
    v.sorular.push(...yeni);
  });
}

// ---- Sınavlar ----
export async function sinavGetir(id: string): Promise<Sinav | undefined> {
  return (await oku()).sinavlar.find((s) => s.id === id);
}

export async function sinavKaydet(sinav: Sinav): Promise<void> {
  await degistir((v) => {
    v.sinavlar = [...v.sinavlar.filter((s) => s.id !== sinav.id), sinav];
  });
}

/** Sınavı atomik olarak "bitti" durumuna geçirir; zaten bitmişse null döner */
export async function sinavBitir(id: string, guncelle: (s: Sinav) => Sinav): Promise<Sinav | null> {
  return degistir((v) => {
    const i = v.sinavlar.findIndex((s) => s.id === id);
    if (i < 0 || v.sinavlar[i].durum === "bitti") return null;
    v.sinavlar[i] = guncelle(v.sinavlar[i]);
    return v.sinavlar[i];
  });
}
