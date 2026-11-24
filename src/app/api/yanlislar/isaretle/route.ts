import { NextResponse } from "next/server";
import { z } from "zod";
import { oturumGetir } from "@/lib/uyelik";
import { ogrenildiIsaretle } from "@/lib/yanlisDefteri";

const Istek = z.object({ soruId: z.string().min(1).max(200), ogrenildi: z.boolean() });

// Öğrenci bir soruyu "öğrendim" diye defterden çıkarır veya deftere geri koyar
export async function POST(req: Request) {
  const oturum = await oturumGetir();
  if (!oturum) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const istek = Istek.safeParse(await req.json().catch(() => null));
  if (!istek.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  const ok = await ogrenildiIsaretle(oturum.kullaniciId, istek.data.soruId, istek.data.ogrenildi);
  return ok ? NextResponse.json({ tamam: true }) : NextResponse.json({ hata: "Soru defterde bulunamadı." }, { status: 404 });
}
