import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { icerikSil, sikayetleriTemizle } from "@/lib/kampus";
import { oturumGetir } from "@/lib/uyelik";

const Istek = z.object({ islem: z.enum(["yayinla", "sil"]), hedefId: z.string().regex(/^[0-9a-f-]{36}$/) });

export async function POST(req: Request) {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  if (s.data.islem === "yayinla") await sikayetleriTemizle(s.data.hedefId);
  else {
    const o = await oturumGetir();
    const r = await icerikSil(o!.kullaniciId, s.data.hedefId, true);
    if (r) return NextResponse.json({ hata: r }, { status: 404 });
  }
  return NextResponse.json({ tamam: true });
}
