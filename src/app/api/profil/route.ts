import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { oturumGetir } from "@/lib/uyelik";

const Istek = z.object({ universite: z.string().trim().min(2).max(120), sinif: z.number().int().min(1).max(4) });

export async function PATCH(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Üniversite ve sınıfı kontrol et." }, { status: 400 });
  await sql()`update profiller set universite = ${s.data.universite}, sinif = ${s.data.sinif} where id = ${o.kullaniciId}`;
  return NextResponse.json({ tamam: true });
}
