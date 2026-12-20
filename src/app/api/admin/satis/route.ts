import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { bolumGetir } from "@/lib/depo";
import { satisAyarla } from "@/lib/satis";

const Istek = z.object({ bolumId: z.string().regex(/^[a-z0-9-]+$/), ayar: z.enum(["otomatik", "acik", "kapali"]) });

export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  if (!(await bolumGetir(s.data.bolumId))) return NextResponse.json({ hata: "Bölüm bulunamadı." }, { status: 404 });
  await satisAyarla(s.data.bolumId, s.data.ayar);
  await yonetimKaydi(yonetici, "satis-ayar", s.data.bolumId, { ayar: s.data.ayar });
  return NextResponse.json({ tamam: true });
}
