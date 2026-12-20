import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { duyuruGonder, duyuruOlustur, hedefSayilari } from "@/lib/duyurular";

export const maxDuration = 60;

const Hedef = z.object({
  universite: z.string().trim().max(120).optional().transform((x) => x || undefined),
  bolumId: z.string().regex(/^[a-z0-9-]*$/).optional().transform((x) => x || undefined),
  uyelik: z.enum(["uye", "uyesiz", ""]).optional().transform((x) => (x ? x : undefined)),
});
const Istek = z.discriminatedUnion("islem", [
  z.object({ islem: z.literal("onizle"), hedef: Hedef }),
  z.object({
    islem: z.literal("gonder"),
    hedef: Hedef,
    baslik: z.string().trim().min(3).max(120),
    metin: z.string().trim().min(3).max(1000),
    // Site içi yol (/kampus) ya da https bağlantısı
    href: z.string().trim().max(300).refine((x) => !x || /^\/[^/\\]/.test(x) || /^https:\/\//.test(x), "href").optional(),
    kanallar: z.array(z.enum(["site", "push", "eposta"])).min(1),
  }),
  z.object({ islem: z.literal("devam"), id: z.string().uuid() }),
]);

export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: s.error.issues[0]?.path.includes("href") ? "Bağlantı / ile başlayan bir site sayfası ya da https:// adresi olmalı." : "Formu kontrol et." }, { status: 400 });
  const site = new URL(req.url).origin;
  const d = s.data;
  if (d.islem === "onizle") return NextResponse.json(await hedefSayilari(d.hedef));
  if (d.islem === "devam") return NextResponse.json({ sonuc: await duyuruGonder(d.id, 45_000, site) });
  const id = await duyuruOlustur(yonetici.kullaniciId, { baslik: d.baslik, metin: d.metin, href: d.href || null, hedef: d.hedef, kanallar: d.kanallar });
  await yonetimKaydi(yonetici, "duyuru", d.baslik, { id, kanallar: d.kanallar, hedef: d.hedef });
  const sonuc = await duyuruGonder(id, 45_000, site);
  return NextResponse.json({ id, sonuc });
}
