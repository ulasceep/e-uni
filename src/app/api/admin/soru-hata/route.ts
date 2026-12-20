import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { sql } from "@/lib/db";

const Istek = z.object({ soruId: z.string().min(1).max(200), durum: z.enum(["acik", "kapali"]) });

/** Yönetici bir sorunun bütün hata bildirimlerini kapatır (düzeltildi) ya da yeniden açar */
export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  await sql()`update soru_hatalari set durum = ${s.data.durum} where soru_id = ${s.data.soruId}`;
  await yonetimKaydi(yonetici, "soru-hata", s.data.soruId, { durum: s.data.durum });
  return NextResponse.json({ tamam: true });
}
