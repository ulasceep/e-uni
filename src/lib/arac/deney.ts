/**
 * Deney masası: sürgülerle değişen bir çizim ve hedefli görevler. Hesaplar burada (deneyler/*.ts), çizimler components/arac/deney/*.tsx.
 * Görevlerin çözülebildiğini scripts/test/arac.mjs denetler.
 */
export type D = Record<string, number>;
export type Ayar = { ad: string; etiket: string; ilk: number } & (
  | { enAz: number; enCok: number; adim: number; birim?: string; oynat?: boolean; secenekler?: undefined }
  | { secenekler: string[] });
export type Okuma = [etiket: string, deger: number | string, birim?: string];
export type DeneyGorevi = {
  metin: string;
  /** Görev açılırken verilen değerler; `sabit` olanlar değiştirilemez */
  ayar?: D;
  sabit?: string[];
  tamam: (d: D) => boolean;
  /** Görevi çözen örnek değerler */
  hedef: D;
  /** Tahtaya yazılan çözüm: "açıklama :: formül" */
  cozum: string[];
  /** Ölçümler kontrole kadar gizli kalır: önce hesapla, sonra ayarla */
  gizli?: boolean;
  /** Hedef şekil kesikli çizilir */
  kesikli?: boolean;
};
/** `cizimde`: ayarlar sürgüyle değil çizimin içinden değişir */
export type Deney = { cizimde?: boolean; ayarlar: Ayar[]; oku: (d: D) => Okuma[]; gorevler: DeneyGorevi[] };
