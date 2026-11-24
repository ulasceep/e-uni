import { NextResponse } from "next/server";
import { z } from "zod";
import { gorevIsaretle } from "@/lib/calismaPlani";
import { oturumGetir } from "@/lib/uyelik";

const Istek = z.object({ anahtar: z.string().min(3).max(200).regex(/^[\w:.,-]+$/), tamam: z.boolean() });

// Çalışma planındaki bir görevi elle tamamlandı / tamamlanmadı işaretler
export async function POST(req: Request) {
  const oturum = await oturumGetir();
  if (!oturum) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const istek = Istek.safeParse(await req.json().catch(() => null));
  if (!istek.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  await gorevIsaretle(oturum.kullaniciId, istek.data.anahtar, istek.data.tamam);
  return NextResponse.json({ tamam: true });
}
