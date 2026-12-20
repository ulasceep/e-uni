import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { sql } from "@/lib/db";

// NVİ yabancı kimlik servisi yanıt veremediği için incelemeye düşen kaydı yönetici kontrol edince kapatır
export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = z.object({ id: z.string().uuid() }).safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  await sql()`update profiller set kimlik_inceleme = false where id = ${s.data.id}`;
  await yonetimKaydi(yonetici, "kimlik-incelendi", s.data.id);
  return NextResponse.json({ tamam: true });
}
