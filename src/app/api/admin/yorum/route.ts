import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { sql } from "@/lib/db";
import { YORUM_ETIKETI } from "@/lib/yorumlar";

const Istek = z.object({ id: z.string().uuid(), durum: z.enum(["onayli", "reddedildi"]) });

/** Yönetici öğrenci yorumunu onaylar (ana sayfada yayımlanır) ya da reddeder. Yorum metni değiştirilemez. */
export async function POST(req: Request) {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  const r = await sql()`update ogrenci_yorumlari set durum = ${s.data.durum}, guncelleme = now() where kullanici_id = ${s.data.id}`;
  if (!r.count) return NextResponse.json({ hata: "Yorum bulunamadı." }, { status: 404 });
  revalidateTag(YORUM_ETIKETI);
  return NextResponse.json({ tamam: true });
}
