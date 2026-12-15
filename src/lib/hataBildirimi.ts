import "server-only";
import { sql } from "./db";
import { epostaGonder, epostaHazirMi, sablon } from "./eposta";
import { hizSiniri } from "./hizSiniri";

/**
 * Sunucu hatası olduğunda yöneticilere e-posta (instrumentation.ts → onRequestError).
 * Aynı hata için saatte en fazla 1, toplamda saatte en fazla 20 e-posta gider.
 * Alıcılar: HATA_EPOSTA (virgülle ayrılmış) tanımlıysa o adresler, değilse yönetici hesapları.
 * İstek başlıkları, çerezler ve kullanıcı bilgisi e-postaya yazılmaz.
 */
export async function hataBildir(hata: unknown, yol: string, yontem: string, tur: string): Promise<void> {
  if (!epostaHazirMi()) return;
  const h = hata instanceof Error ? hata : new Error(String(hata));
  const ozet = h.message.slice(0, 200) || h.name;
  if (!(await hizSiniri("hata-eposta", `${yol.split("?")[0]}|${ozet}`, 1, 3600))) return;
  if (!(await hizSiniri("hata-eposta-toplam", "hepsi", 20, 3600))) return;
  const env = (process.env.HATA_EPOSTA ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  const alicilar = env.length ? env : (await sql()<{ email: string }[]>`select u.email from profiller p join auth.users u on u.id = p.id where p.rol = 'admin'`).map((r) => r.email);
  if (!alicilar.length) return;
  const zaman = new Date().toLocaleString("tr-TR", { timeZone: "Europe/Istanbul" });
  const yigin = (h.stack ?? "").split("\n").slice(0, 12).join("\n");
  const digest = (h as Error & { digest?: string }).digest;
  const icerik = sablon({
    baslik: "Sitede bir hata oluştu",
    metin: `Sayfa: ${yontem} ${yol.split("?")[0]}\nTür: ${tur}\nZaman: ${zaman}${digest ? `\nKod: ${digest}` : ""}\n\nHata: ${ozet}\n\n${yigin}\n\nAynı hata bir saat içinde tekrar olursa yeni e-posta gönderilmez. Ayrıntılar Vercel > Logs bölümünde.`,
  });
  await Promise.all(alicilar.map((kime) => epostaGonder({ kime, konu: `e-üni hata: ${ozet.slice(0, 80)}`, ...icerik }).catch((e) => console.error("hata e-postası:", e))));
}
