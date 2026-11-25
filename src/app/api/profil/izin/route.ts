import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { oturumGetir } from "@/lib/uyelik";

// Hesabım: duyuru/kampanya e-postası izni (ticari elektronik ileti onayı) aç/kapat
export async function PATCH(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = z.object({ izin: z.boolean() }).safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  await sql()`update profiller set eposta_izni = ${s.data.izin ? new Date() : null} where id = ${o.kullaniciId}`;
  return NextResponse.json({ tamam: true });
}
