import { NextResponse } from "next/server";
import { adminDogrula } from "@/lib/admin";
import { hazirIcerigiYukle } from "@/lib/icerikYukle";

export const maxDuration = 60;

export async function POST() {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  try {
    const sonuc = await hazirIcerigiYukle();
    if (!sonuc.yuklenen.length) return NextResponse.json({ hata: "Yüklenecek tamamlanmış ders bulunamadı.", ...sonuc }, { status: 404 });
    return NextResponse.json({ tamam: true, ...sonuc });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ hata: "İçerik yüklenemedi. Tablolar kurulmuş mu (supabase/kurulum/1-tablolar.sql)?" }, { status: 500 });
  }
}
