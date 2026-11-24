import { NextResponse } from "next/server";
import { SINIRLAR, parcaKaydet } from "@/lib/notAsistani";
import { erisimVarMi, oturumGetir } from "@/lib/uyelik";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const o = await oturumGetir();
  if (!o?.profil || !erisimVarMi(o)) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const { id } = await params;
  const u = new URL(req.url);
  const dosya = Number(u.searchParams.get("dosya")), sira = Number(u.searchParams.get("sira"));
  if (!/^[0-9a-f-]{36}$/.test(id) || !Number.isInteger(dosya) || !Number.isInteger(sira)) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  const veri = Buffer.from(await req.arrayBuffer());
  if (!veri.length || veri.length > SINIRLAR.parcaBayt) return NextResponse.json({ hata: "Parça boyutu geçersiz." }, { status: 413 });
  const hata = await parcaKaydet(o.kullaniciId, id, dosya, sira, veri);
  return hata ? NextResponse.json({ hata }, { status: 400 }) : NextResponse.json({ tamam: true });
}
