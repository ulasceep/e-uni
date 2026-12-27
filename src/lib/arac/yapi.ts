/**
 * Yapı masası: liste, yığın, ağaç, graf… Öğrenci sıradaki hamleye dokunur; doğruysa şekil ilerler ve adımın nedeni tahtaya yazılır.
 * Kareler burada (yapilar/*.ts) hesaplanır, çizim components/arac/YapiMasasi.tsx içindedir. Denetim: scripts/test/arac.mjs.
 */
export type Renk = "etkin" | "bitti" | "soluk" | "yeni";
/** Konumlar birim karedir; çizim kutuya göre ölçekler. `yazi` biçimi yalnızca etikettir, dokunulmaz. */
export type Dugum = { id: string; x: number; y: number; yazi: string; bicim?: "daire" | "kutu" | "bos" | "yazi"; renk?: Renk; ust?: string; alt?: string; en?: number; /** Aynı yeri gösteren düğüm: dokunuş ona sayılır */ es?: string };
export type Kenar = { a: string; b: string; yon?: boolean; renk?: Renk };
export type Sahne = { dugumler: Dugum[]; kenarlar?: Kenar[] };
export type Hamle = {
  hedef: string;
  /** Tahtaya yazılan satır: neden ve işlem */
  neden: string;
  islem: string;
  /** Yanlış dokunuşta söylenecek kısa neden (kimliğe göre; "*" hepsi) */
  ipucu?: Record<string, string>;
  /** Varsa hamle şekilden değil bu düğmelerden seçilir: [kimlik, yazı] */
  secenekler?: [string, string][];
};
/** Son karede hamle yoktur */
export type Kare = { sahne: Sahne; hamle?: Hamle };
export type YapiGorevi = { metin: string; kareler: () => Kare[] };
export type Alan = { ad: string; etiket: string; ilk: string; secenekler?: string[] };
export type Yapi = { gorevler: YapiGorevi[]; serbest?: { alanlar: Alan[]; kur: (a: Record<string, string>) => YapiGorevi } };

/** "5, 3 8" → [5, 3, 8]; sınır dışında anlaşılır hata verir */
export function sayilar(metin: string, enAz: number, enCok: number, farkli = false): number[] {
  const l = metin.split(/[\s,;]+/).filter(Boolean).map(Number);
  if (l.some((n) => !Number.isInteger(n) || Math.abs(n) > 999)) throw new Error("Yalnızca tam sayı yaz (en çok 3 basamak).");
  if (l.length < enAz || l.length > enCok) throw new Error(`${enAz} ile ${enCok} arası sayı yaz.`);
  if (farkli && new Set(l).size !== l.length) throw new Error("Sayılar birbirinden farklı olsun.");
  return l;
}
