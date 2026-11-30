import "server-only";
import { createHmac } from "crypto";

/** T.C. Kimlik No algoritma kontrolü (11 hane, ilk hane 0 değil, 10. ve 11. hane kontrol basamakları) */
export function tcGecerliMi(tc: string): boolean {
  if (!/^[1-9][0-9]{10}$/.test(tc)) return false;
  const d = tc.split("").map(Number);
  const tek = d[0] + d[2] + d[4] + d[6] + d[8];
  const cift = d[1] + d[3] + d[5] + d[7];
  const h10 = (((tek * 7 - cift) % 10) + 10) % 10;
  const h11 = d.slice(0, 10).reduce((a, b) => a + b, 0) % 10;
  return d[9] === h10 && d[10] === h11;
}

/** TC'nin kendisi saklanmaz; tekillik kontrolü için gizli anahtarla HMAC özeti tutulur */
export function tcOzet(tc: string): string {
  const gizli = process.env.TC_GIZLI_ANAHTAR;
  if (!gizli || gizli.length < 32) throw new Error("TC_GIZLI_ANAHTAR tanımlı değil veya 32 karakterden kısa.");
  return createHmac("sha256", gizli).update(tc).digest("hex");
}

/**
 * NVİ yalnızca Türkiye'den gelen bağlantılara yanıt verir. Site yurt dışında (Vercel) çalıştığı için sorgu,
 * Türkiye'deki aracı sunucuya (scripts/nvi-araci) gönderilebilir: NVI_SERVIS_URL / NVI_YABANCI_SERVIS_URL o sunucuyu
 * gösterir, NVI_ARACI_ANAHTAR her istekte başlıkta gider (aracı, anahtarı bilmeyen isteği reddeder).
 */
const araciBasligi = (): Record<string, string> => (process.env.NVI_ARACI_ANAHTAR ? { "x-araci-anahtar": process.env.NVI_ARACI_ANAHTAR } : {});

const xmlKacis = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

/** NVİ servisine ulaşılamadı ya da servis beklenmeyen yanıt verdi. `ayrinti`: HTTP durumu ve yanıtın başı (teşhis için, kullanıcıya gösterilmez) */
export class NviHatasi extends Error {
  constructor(mesaj: string, public ayrinti = "") { super(mesaj); }
}
const ozetle = (durum: number, metin: string) => `HTTP ${durum} · ${metin.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 160)}`;

/**
 * Nüfus ve Vatandaşlık İşleri (NVİ) KPSPublic servisiyle kimlik doğrulama.
 * TC + ad + soyad + doğum yılı eşleşirse true döner.
 */
export async function nviDogrula(p: { tc: string; ad: string; soyad: string; dogumYili: number }): Promise<boolean> {
  const url = process.env.NVI_SERVIS_URL || "https://tckimlik.nvi.gov.tr/Service/KPSPublic.asmx";
  const govde =
    `<?xml version="1.0" encoding="utf-8"?>` +
    `<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">` +
    `<soap:Body><TCKimlikNoDogrula xmlns="http://tckimlik.nvi.gov.tr/WS">` +
    `<TCKimlikNo>${xmlKacis(p.tc)}</TCKimlikNo>` +
    `<Ad>${xmlKacis(p.ad.toLocaleUpperCase("tr-TR"))}</Ad>` +
    `<Soyad>${xmlKacis(p.soyad.toLocaleUpperCase("tr-TR"))}</Soyad>` +
    `<DogumYili>${p.dogumYili}</DogumYili>` +
    `</TCKimlikNoDogrula></soap:Body></soap:Envelope>`;

  let yanit: Response;
  try {
    yanit = await fetch(url, {
      method: "POST",
      headers: { ...araciBasligi(), "Content-Type": "text/xml; charset=utf-8", SOAPAction: '"http://tckimlik.nvi.gov.tr/WS/TCKimlikNoDogrula"' },
      body: govde,
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
  } catch (e) {
    throw new NviHatasi("Kimlik doğrulama servisine ulaşılamadı. Lütfen biraz sonra tekrar deneyin.", `bağlantı: ${(e as Error).message}`);
  }
  const metin = await yanit.text();
  const eslesme = metin.match(/<TCKimlikNoDogrulaResult>\s*(true|false)\s*<\/TCKimlikNoDogrulaResult>/i);
  if (!yanit.ok || !eslesme) throw new NviHatasi("Kimlik doğrulama servisi beklenmeyen bir yanıt verdi. Lütfen tekrar deneyin.", ozetle(yanit.status, metin));
  return eslesme[1].toLowerCase() === "true";
}

/** Yabancı kimlik numarası: 11 hane, 99 ile başlar (asıl doğrulamayı NVİ yapar) */
export const yabanciKimlikGecerliMi = (no: string) => /^99[0-9]{9}$/.test(no);

/** Servis tanımı beklenenden farklıysa (adres değişmiş, yanıt biçimi farklı) fırlatılır: kayıt elle incelemeye düşer */
export class NviServisUyumsuz extends Error {}

/**
 * NVİ yabancı kimlik doğrulama servisi (KPSPublicYabanciDogrula). Kimlik no + ad + soyad + tam doğum tarihi eşleşirse true.
 * NVİ_YABANCI_SERVIS_URL ile adres değiştirilebilir.
 */
export async function nviYabanciDogrula(p: { kimlikNo: string; ad: string; soyad: string; gun: number; ay: number; yil: number }): Promise<boolean> {
  const url = process.env.NVI_YABANCI_SERVIS_URL || "https://tckimlik.nvi.gov.tr/Service/KPSPublicYabanciDogrula.asmx";
  const govde =
    `<?xml version="1.0" encoding="utf-8"?>` +
    `<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">` +
    `<soap:Body><YabanciKimlikNoDogrula xmlns="http://tckimlik.nvi.gov.tr/WS">` +
    `<KimlikNo>${xmlKacis(p.kimlikNo)}</KimlikNo>` +
    `<Ad>${xmlKacis(p.ad.toLocaleUpperCase("tr-TR"))}</Ad>` +
    `<Soyad>${xmlKacis(p.soyad.toLocaleUpperCase("tr-TR"))}</Soyad>` +
    `<DogumGun>${p.gun}</DogumGun><DogumAy>${p.ay}</DogumAy><DogumYil>${p.yil}</DogumYil>` +
    `</YabanciKimlikNoDogrula></soap:Body></soap:Envelope>`;
  let yanit: Response;
  try {
    yanit = await fetch(url, {
      method: "POST",
      headers: { ...araciBasligi(), "Content-Type": "text/xml; charset=utf-8", SOAPAction: '"http://tckimlik.nvi.gov.tr/WS/YabanciKimlikNoDogrula"' },
      body: govde,
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
  } catch (e) {
    throw new NviHatasi("Kimlik doğrulama servisine ulaşılamadı. Lütfen biraz sonra tekrar deneyin.", `bağlantı: ${(e as Error).message}`);
  }
  const metin = await yanit.text();
  const eslesme = metin.match(/<YabanciKimlikNoDogrulaResult>\s*(true|false)\s*<\/YabanciKimlikNoDogrulaResult>/i);
  if (!eslesme) throw new NviServisUyumsuz(`NVİ yabancı kimlik servisi beklenmeyen yanıt (${yanit.status})`);
  return eslesme[1].toLowerCase() === "true";
}
