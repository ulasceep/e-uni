import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseSunucu } from "@/lib/supabase/sunucu";

export async function POST(req: Request) {
  const sonuc = z.object({ sifre: z.string().min(8).max(72) }).safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "Şifre en az 8 karakter olmalı." }, { status: 400 });
  const supabase = await supabaseSunucu();
  const { error } = await supabase.auth.updateUser({ password: sonuc.data.sifre });
  if (error) {
    if (error.code === "same_password") return NextResponse.json({ hata: "Yeni şifre eskisinden farklı olmalı." }, { status: 400 });
    if (error.code === "weak_password") return NextResponse.json({ hata: "Şifre çok zayıf." }, { status: 400 });
    return NextResponse.json({ hata: "Şifre güncellenemedi. Bağlantının süresi dolmuş olabilir." }, { status: 400 });
  }
  return NextResponse.json({ tamam: true });
}
