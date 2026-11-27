import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { durumDegistir } from "@/lib/icerikIstek";

const Istek = z.object({ id: z.string().uuid(), durum: z.enum(["bekliyor", "hazirlaniyor", "yayinda", "reddedildi"]) });

/** Yönetici ders/video isteğinin durumunu değiştirir ("yayında" → isteyen öğrencilere haber gider) */
export async function POST(req: Request) {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  if (!(await durumDegistir(s.data.id, s.data.durum))) return NextResponse.json({ hata: "İstek bulunamadı." }, { status: 404 });
  return NextResponse.json({ tamam: true });
}
