import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { icerikSil, sikayetleriTemizle } from "@/lib/kampus";

const Istek = z.object({ islem: z.enum(["yayinla", "sil"]), hedefId: z.string().regex(/^[0-9a-f-]{36}$/) });

export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  if (s.data.islem === "yayinla") await sikayetleriTemizle(s.data.hedefId);
  else {
    const r = await icerikSil(yonetici.kullaniciId, s.data.hedefId, true);
    if (r) return NextResponse.json({ hata: r }, { status: 404 });
  }
  await yonetimKaydi(yonetici, `kampus-${s.data.islem}`, s.data.hedefId);
  return NextResponse.json({ tamam: true });
}
