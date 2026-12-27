/** Kod izleyicinin iki yorumlayıcısının (c.ts, python.ts) ortak çıktısı: her satırdan önceki durum. */
/** `y`: tek değer. `h`: hücreler ([0], .ad gibi ek ve değer); `sutun` varsa tablo. `kimlik`: aynı nesneyi gösteren adlar aynı numarayı taşır. */
export type Goster = { y?: string; h?: [ek: string, deger: string][]; sutun?: number; kimlik?: number };
export type Cerceve = { no: number; ad: string; d: [ad: string, deger: Goster][]; donus?: string };
/** `satir` birazdan çalışacak satırdır; 0 ise program bitti. `dal`: satır koşula bakıyor. */
export type Adim = { satir: number; dal?: boolean; cerceveler: Cerceve[]; cikti: string };
export type Iz = { adimlar: Adim[]; hata?: string };

export class KodHatasi extends Error {
  satir: number;
  constructor(mesaj: string, satir: number) { super(mesaj); this.satir = satir; }
}
export const EN_COK_ADIM = 1500;

/** Ondalık yuvarlama C ve Python gibi: tam ortada kalan çift basamağa gider (JS'in toFixed'i büyüğe gider) */
export function sabitle(v: number, d: number): string {
  let y: string;
  if (Math.abs(v) >= 1e21) y = BigInt(v) + (d ? `.${"0".repeat(d)}` : "");
  else {
    y = v.toFixed(d);
    const uzun = Math.abs(v).toFixed(Math.min(100, d + 40)), k = uzun.length - Math.min(100 - d, 40);
    if (/^50*$/.test(uzun.slice(k)) && "02468".includes(uzun.slice(0, k).replace(".", "").at(-1)!)) y = (v < 0 ? "-" : "") + uzun.slice(0, k).replace(/\.$/, "");
  }
  return Object.is(v, -0) && !y.startsWith("-") ? `-${y}` : y;
}
