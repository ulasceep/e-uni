import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { istegiKapat } from "@/lib/katalogIstek";

const Istek = z.object({ tur: z.enum(["universite", "bolum"]), ad: z.string().min(1).max(120) });

// Yönetici, öğrencilerin listede bulamayıp yazdığı üniversite/bölümü kataloğa ekleyince isteği kapatır
export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  await istegiKapat(s.data.tur, s.data.ad);
  await yonetimKaydi(yonetici, "katalog-istek-kapat", s.data.ad, { tur: s.data.tur });
  return NextResponse.json({ tamam: true });
}
