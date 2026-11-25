import { NextResponse } from "next/server";
import { digerOturumlariKapat } from "@/lib/oturumlar";
import { oturumDurumu } from "@/lib/uyelik";

// Hesabım > Açık oturumlar: bu cihaz dışındaki tüm cihazlardan çıkış
export async function DELETE() {
  const { oturum, oturumId } = await oturumDurumu();
  if (!oturum || !oturumId) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const kapanan = await digerOturumlariKapat(oturum.kullaniciId, oturumId);
  return NextResponse.json({ tamam: true, kapanan });
}
