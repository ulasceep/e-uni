import { NextResponse } from "next/server";
import { gorselGetir } from "@/lib/kampus";
import { oturumGetir } from "@/lib/uyelik";

// Fotoğraf yalnızca aynı üniversitedeki üyelere sunulur (herkese açık bağlantı yoktur)
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const o = await oturumGetir();
  if (!o?.profil) return new NextResponse("Yetkisiz", { status: 401 });
  const g = await gorselGetir((await params).id, o.kullaniciId, o.profil);
  if (!g) return new NextResponse("Bulunamadı", { status: 404 });
  return new NextResponse(new Uint8Array(g.veri), {
    headers: {
      "content-type": g.mime,
      "cache-control": "private, max-age=86400, immutable",
      "content-disposition": "inline",
      "x-content-type-options": "nosniff",
      "content-security-policy": "default-src 'none'; sandbox",
    },
  });
}
