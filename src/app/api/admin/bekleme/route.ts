import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { beklemeyeGonder } from "@/lib/bekleme";

export const maxDuration = 60;

const Istek = z.object({ baslik: z.string().trim().min(3).max(120), metin: z.string().trim().min(10).max(2000) });

/** Yönetici açılış e-postasını bekleme listesine gönderir (haber verilenler atlanır; tekrar basınca kalanlardan sürer) */
export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Başlık ve metni kontrol et." }, { status: 400 });
  try {
    const sonuc = await beklemeyeGonder({ ...s.data, siteAdresi: new URL(req.url).origin });
    await yonetimKaydi(yonetici, "bekleme-epostasi", s.data.baslik, { sonuc });
    return NextResponse.json(sonuc);
  } catch (e) {
    return NextResponse.json({ hata: (e as Error).message.slice(0, 200) }, { status: 500 });
  }
}
