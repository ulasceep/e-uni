import "server-only";
import { createHmac } from "crypto";
import { sql } from "./db";
import { epostaHazirMi, sablon, topluGonder } from "./eposta";
import { siteAyarlari } from "./siteAyarlari";

/** Listeden çıkma bağlantısı için e-postaya özel imza (tahmin edilemez) */
export const beklemeImzasi = (eposta: string) =>
  createHmac("sha256", process.env.TC_GIZLI_ANAHTAR ?? "").update(`bekleme-iptal:${eposta}`).digest("base64url").slice(0, 32);

/**
 * Açılış e-postası: bekleme listesinde henüz haber verilmemiş herkese gönderir, gönderilenleri işaretler.
 * Süre sınırı içinde bitmezse kalan sayısı döner; yönetici "Kalanları gönder" ile sürdürür.
 */
export async function beklemeyeGonder(p: { baslik: string; metin: string; siteAdresi: string; sureMs?: number }): Promise<{ gonderilen: number; kalan: number }> {
  if (!epostaHazirMi()) throw new Error("E-posta servisi tanımlı değil (RESEND_API_KEY).");
  const bas = Date.now();
  const db = sql();
  const ayar = await siteAyarlari();
  const kunye = [ayar.unvan, ayar.adres].filter(Boolean).join(" · ");
  let gonderilen = 0;
  while (Date.now() - bas < (p.sureMs ?? 45_000)) {
    const parti = await db<{ eposta: string }[]>`select eposta from bekleme_listesi where haber_verildi is null order by eposta limit 100`;
    if (!parti.length) break;
    const liste = parti.map(({ eposta }) => {
      const iptal = `${p.siteAdresi}/api/bekleme-iptal?e=${encodeURIComponent(eposta)}&t=${beklemeImzasi(eposta)}`;
      const icerik = sablon({ baslik: p.baslik, metin: p.metin, dugme: { ad: "e-üni'ye git", href: p.siteAdresi }, kunye });
      return {
        kime: eposta, konu: p.baslik,
        html: icerik.html.replace("</body>", `<p style="text-align:center;font-size:12px;color:#64748b;margin:0 0 24px">Bu e-postayı, e-üni açılış listesine katıldığın için aldın. <a href="${iptal}" style="color:#2580dc">Listeden çık</a></p></body>`),
        metin: `${icerik.metin}\n\nListeden çık: ${iptal}`,
        basliklar: { "List-Unsubscribe": `<${iptal}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      };
    });
    gonderilen += await topluGonder(liste);
    await db`update bekleme_listesi set haber_verildi = now() where eposta = any(${parti.map((x) => x.eposta)}::text[])`;
  }
  const [{ kalan }] = await db<{ kalan: number }[]>`select count(*)::int as kalan from bekleme_listesi where haber_verildi is null`;
  return { gonderilen, kalan };
}
