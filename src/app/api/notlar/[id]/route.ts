import { NextResponse } from "next/server";
import { notGetir, notSil } from "@/lib/notAsistani";
import { oturumGetir } from "@/lib/uyelik";

// İşlem durumunu yoklamak için (hafif yanıt)
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const n = await notGetir(o.kullaniciId, (await params).id);
  if (!n) return NextResponse.json({ hata: "Not bulunamadı." }, { status: 404 });
  return NextResponse.json({ durum: n.durum, hata: n.hata });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const ok = await notSil(o.kullaniciId, (await params).id);
  return ok ? NextResponse.json({ tamam: true }) : NextResponse.json({ hata: "Not bulunamadı." }, { status: 404 });
}
