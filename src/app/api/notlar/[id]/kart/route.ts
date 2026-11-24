import { NextResponse } from "next/server";
import { z } from "zod";
import { kartIsaretle } from "@/lib/notAsistani";
import { oturumGetir } from "@/lib/uyelik";

const Istek = z.object({ kart: z.number().int().min(0).max(200), bildim: z.boolean() });

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  const ok = await kartIsaretle(o.kullaniciId, (await params).id, s.data.kart, s.data.bildim);
  return ok ? NextResponse.json({ tamam: true }) : NextResponse.json({ hata: "Not bulunamadı." }, { status: 404 });
}
