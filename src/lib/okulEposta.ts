import "server-only";
import { createHmac, randomInt, timingSafeEqual } from "crypto";
import { sql } from "./db";
import { epostaGonder, epostaHazirMi, sablon } from "./eposta";

/** Türkiye ve KKTC üniversiteleri .edu.tr alan adını kullanır (öğrenci adresleri: ogr.xxx.edu.tr, std.xxx.edu.tr …) */
export const okulAdresiMi = (eposta: string) => /^[^\s@]+@([a-z0-9-]+\.)+edu\.tr$/i.test(eposta.trim());
const alanAdi = (eposta: string) => eposta.trim().toLowerCase().split("@")[1];
const ozet = (s: string) => createHmac("sha256", process.env.TC_GIZLI_ANAHTAR ?? "").update(s).digest("hex");

export class OkulEpostaHatasi extends Error {}

/** 6 haneli kod gönderir (15 dakika geçerli). Adres başka bir hesapta doğrulanmışsa reddeder. */
export async function kodGonder(kullaniciId: string, eposta: string): Promise<void> {
  if (!epostaHazirMi()) throw new OkulEpostaHatasi("Okul e-postası doğrulaması şu an kapalı.");
  const adres = eposta.trim().toLowerCase();
  if (!okulAdresiMi(adres)) throw new OkulEpostaHatasi("Üniversitenin verdiği .edu.tr uzantılı e-posta adresini yaz.");
  const eOzet = ozet(`okul-eposta:${adres}`);
  const [baska] = await sql()`select 1 from profiller where okul_eposta_ozet = ${eOzet} and id <> ${kullaniciId}`;
  if (baska) throw new OkulEpostaHatasi("Bu okul e-postası başka bir hesapta doğrulanmış.");
  const kod = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await sql()`
    insert into eposta_kodlari (kullanici_id, eposta_ozet, alan_adi, kod_ozet, deneme, son_gecerlilik)
    values (${kullaniciId}, ${eOzet}, ${alanAdi(adres)}, ${ozet(`kod:${kullaniciId}:${kod}`)}, 0, now() + interval '15 minutes')
    on conflict (kullanici_id) do update set eposta_ozet = excluded.eposta_ozet, alan_adi = excluded.alan_adi,
      kod_ozet = excluded.kod_ozet, deneme = 0, son_gecerlilik = excluded.son_gecerlilik`;
  const icerik = sablon({
    baslik: `Doğrulama kodun: ${kod}`,
    metin: `e-üni hesabında okul e-postanı doğrulamak için bu kodu gir:\n\n${kod}\n\nKod 15 dakika geçerlidir. Bu isteği sen yapmadıysan bu e-postayı yok sayabilirsin.`,
  });
  await epostaGonder({ kime: adres, konu: `e-üni doğrulama kodu: ${kod}`, ...icerik });
}

/** Kodu doğrular (en fazla 5 deneme); başarılıysa profile "doğrulanmış öğrenci" bilgisi yazılır */
export async function koduDogrula(kullaniciId: string, kod: string): Promise<string> {
  const db = sql();
  const [k] = await db<{ eposta_ozet: string; alan_adi: string; kod_ozet: string; deneme: number; gecerli: boolean }[]>`
    select eposta_ozet, alan_adi, kod_ozet, deneme, son_gecerlilik > now() as gecerli from eposta_kodlari where kullanici_id = ${kullaniciId}`;
  if (!k || !k.gecerli) throw new OkulEpostaHatasi("Kodun süresi doldu. Yeni kod iste.");
  if (k.deneme >= 5) throw new OkulEpostaHatasi("Çok fazla hatalı deneme. Yeni kod iste.");
  const beklenen = Buffer.from(k.kod_ozet), gelen = Buffer.from(ozet(`kod:${kullaniciId}:${kod.trim()}`));
  if (beklenen.length !== gelen.length || !timingSafeEqual(beklenen, gelen)) {
    await db`update eposta_kodlari set deneme = deneme + 1 where kullanici_id = ${kullaniciId}`;
    throw new OkulEpostaHatasi(`Kod hatalı. ${4 - k.deneme} deneme hakkın kaldı.`);
  }
  try {
    await db.begin(async (tx) => {
      await tx`update profiller set okul_alan_adi = ${k.alan_adi}, okul_eposta_ozet = ${k.eposta_ozet}, okul_dogrulama = now() where id = ${kullaniciId}`;
      await tx`delete from eposta_kodlari where kullanici_id = ${kullaniciId}`;
    });
  } catch (e) {
    if ((e as { code?: string }).code === "23505") throw new OkulEpostaHatasi("Bu okul e-postası başka bir hesapta doğrulanmış.");
    throw e;
  }
  return k.alan_adi;
}

export async function dogrulamayiKaldir(kullaniciId: string): Promise<void> {
  await sql()`update profiller set okul_alan_adi = null, okul_eposta_ozet = null, okul_dogrulama = null where id = ${kullaniciId}`;
}
