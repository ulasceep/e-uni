import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { sql } from "@/lib/db";
import { oturumGetir } from "@/lib/uyelik";

// Öğrencinin rolünü değiştirir veya üyeliğini sonlandırır
const Istek = z.discriminatedUnion("islem", [
  z.object({ islem: z.literal("rol"), kullaniciId: z.string().uuid(), rol: z.enum(["ogrenci", "admin"]) }),
  z.object({ islem: z.literal("uyelik-bitir"), kullaniciId: z.string().uuid() }),
]);

export async function POST(req: Request) {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 403 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  const db = sql();
  if (s.data.islem === "rol") {
    const ben = await oturumGetir();
    if (ben?.kullaniciId === s.data.kullaniciId && s.data.rol !== "admin") {
      return NextResponse.json({ hata: "Kendi yönetici yetkini kaldıramazsın." }, { status: 400 });
    }
    await db`update profiller set rol = ${s.data.rol} where id = ${s.data.kullaniciId}`;
  } else {
    // Aktif ve ileri tarihli üyelikleri şimdi bitir (iade vb. durumlar için)
    await db`update uyelikler set bitis = greatest(baslangic + interval '1 second', now())
             where kullanici_id = ${s.data.kullaniciId} and bitis > now()`;
  }
  return NextResponse.json({ tamam: true });
}
