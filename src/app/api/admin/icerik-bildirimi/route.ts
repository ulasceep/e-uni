import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { sql } from "@/lib/db";

const Istek = z.object({ id: z.string().uuid(), durum: z.enum(["acik", "kapali"]) });

/** Yönetici ders notu / telif bildirimini kapatır ya da yeniden açar */
export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  await sql()`update icerik_bildirimleri set durum = ${s.data.durum}, kapanma = ${s.data.durum === "kapali" ? sql()`now()` : null} where id = ${s.data.id}`;
  await yonetimKaydi(yonetici, "icerik-bildirimi", s.data.id, { durum: s.data.durum });
  return NextResponse.json({ tamam: true });
}
