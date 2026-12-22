import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { soruKarari } from "@/lib/soruKalitesi";

const Istek = z.object({ soruId: z.string().min(1).max(200), karar: z.enum(["dogru", "kaldirildi"]) });

/** Yönetici ölçümde şüpheli çıkan soruyu havuza geri koyar ya da kalıcı kaldırır */
export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  if (!(await soruKarari(s.data.soruId, s.data.karar))) return NextResponse.json({ hata: "Soru bulunamadı." }, { status: 404 });
  await yonetimKaydi(yonetici, "soru-karari", s.data.soruId, { karar: s.data.karar });
  return NextResponse.json({ tamam: true });
}
