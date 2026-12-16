import "server-only";
import { createHmac, timingSafeEqual } from "crypto";

/**
 * Şifre sıfırlama izni: yalnızca e-postadaki sıfırlama bağlantısından (/auth/callback) gelen oturum
 * 15 dakika boyunca eski şifresiz yeni şifre belirleyebilir. Normal girişle açılmış oturum bunu kullanamaz.
 */
export const SIFIRLAMA_CEREZI = "sifirlama";
const SURE_SN = 15 * 60;
const imza = (veri: string) => createHmac("sha256", process.env.TC_GIZLI_ANAHTAR ?? "").update(`sifirlama:${veri}`).digest("base64url");

export function sifirlamaIzniUret(kullaniciId: string): { deger: string; sure: number } {
  const bitis = Math.floor(Date.now() / 1000) + SURE_SN;
  return { deger: `${bitis}.${imza(`${kullaniciId}:${bitis}`)}`, sure: SURE_SN };
}

export function sifirlamaIzniGecerli(deger: string | undefined, kullaniciId: string): boolean {
  const [bitisYazi, gelen] = (deger ?? "").split(".");
  const bitis = Number(bitisYazi);
  if (!gelen || !Number.isInteger(bitis) || bitis < Date.now() / 1000) return false;
  const a = Buffer.from(imza(`${kullaniciId}:${bitis}`)), b = Buffer.from(gelen);
  return a.length === b.length && timingSafeEqual(a, b);
}
