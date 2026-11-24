import { NextResponse } from "next/server";
import { z } from "zod";
import { dersGetir, sinavKaydet, sonSinavSayisi } from "@/lib/depo";
import { adminMi, bolumErisimi, erisimVarMi, oturumGetir } from "@/lib/uyelik";
import { TekrarHatasi, tekrarSinaviOlustur } from "@/lib/yanlisDefteri";

const Istek = z.object({ dersId: z.string().min(1).max(120) });

// Yanlış defterinden tekrar sınavı oluşturur
export async function POST(req: Request) {
  const oturum = await oturumGetir();
  if (!oturum?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  if (!erisimVarMi(oturum)) return NextResponse.json({ hata: "Tekrar sınavı için aktif üyelik gerekiyor." }, { status: 402 });
  const istek = Istek.safeParse(await req.json().catch(() => null));
  if (!istek.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  const ders = await dersGetir(istek.data.dersId);
  if (!ders || !bolumErisimi({ ...oturum, profil: oturum.profil }, ders.bolumId)) return NextResponse.json({ hata: "Bu derse erişimin yok." }, { status: 403 });
  if (!adminMi(oturum) && (await sonSinavSayisi(oturum.kullaniciId, 10)) >= 8) {
    return NextResponse.json({ hata: "Çok fazla sınav oluşturdun, birkaç dakika sonra tekrar dene." }, { status: 429 });
  }
  try {
    const sinav = await tekrarSinaviOlustur(oturum.kullaniciId, ders.id);
    await sinavKaydet(sinav);
    return NextResponse.json({ id: sinav.id });
  } catch (e) {
    if (e instanceof TekrarHatasi) return NextResponse.json({ hata: e.message }, { status: 422 });
    console.error(e);
    return NextResponse.json({ hata: "Tekrar sınavı oluşturulamadı." }, { status: 500 });
  }
}
