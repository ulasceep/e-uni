import { createHmac } from "node:crypto";
import { z } from "zod";
import { sql } from "@/lib/db";
import { hizSiniri, istemciIp } from "@/lib/hizSiniri";
import { ONIZLEME_CEREZI, onizlemeCerezi, onizlemeSifresi } from "@/lib/onizleme";

const Istek = z.object({
  yol: z.string().startsWith("/").max(200),
  yonlendiren: z.string().max(500).optional(),
  kaynak: z.string().max(100).optional(),
});
const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|whatsapp|telegram/i;
const bos = () => new Response(null, { status: 204 });

/**
 * Sayfa görüntüleme kaydı (yönetim > Ziyaretçiler). IP ve tarayıcı bilgisi saklanmaz: gizli anahtar ve günün
 * tarihiyle özetlenir; özet her gün değişir, böylece ziyaretçi günler arasında izlenemez.
 */
export async function POST(req: Request) {
  const ua = req.headers.get("user-agent") ?? "";
  if (!ua || BOT.test(ua)) return bos();
  // Vercel'in deneme (preview) adresleri aynı veritabanını kullanır; oradaki gezinmeler sayılmaz
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return bos();
  // Açılış öncesi modda önizleme çerezi olan ekip üyeleri gerçek ziyaretçi değildir
  const sifre = onizlemeSifresi();
  if (sifre && req.headers.get("cookie")?.includes(`${ONIZLEME_CEREZI}=${await onizlemeCerezi(sifre)}`)) return bos();
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return bos();
  const ip = istemciIp(req);
  if (!(await hizSiniri("ziyaret", ip, 300, 3600))) return bos();

  const gun = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Istanbul" }).format(new Date());
  const ziyaretci = createHmac("sha256", process.env.TC_GIZLI_ANAHTAR ?? "e-uni").update(`ziyaret:${gun}:${ip}:${ua}`).digest("base64url").slice(0, 22);
  const cihaz = /ipad|tablet/i.test(ua) ? "tablet" : /mobi|android|iphone/i.test(ua) ? "mobil" : "masaüstü";
  let kaynak = s.data.kaynak?.trim().toLowerCase() || null;
  if (!kaynak && s.data.yonlendiren) {
    try {
      const h = new URL(s.data.yonlendiren).hostname.replace(/^www\./, "");
      if (h && h !== new URL(req.url).hostname.replace(/^www\./, "")) kaynak = h;
    } catch { /* geçersiz adres */ }
  }
  // Ziyaretçi tablosu henüz kurulmadıysa (güncelleme 16) sessizce geçilir
  await sql()`insert into ziyaretler (gun, ziyaretci, yol, kaynak, cihaz) values (${gun}, ${ziyaretci}, ${s.data.yol}, ${kaynak}, ${cihaz})`
    .catch((e) => console.error("ziyaret kaydı:", (e as Error).message));
  return bos();
}
