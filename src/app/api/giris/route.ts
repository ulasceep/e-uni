import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseSunucu } from "@/lib/supabase/sunucu";

const Giris = z.object({ eposta: z.string().trim().toLowerCase().email(), sifre: z.string().min(1).max(72) });

export async function POST(req: Request) {
  const sonuc = Giris.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "E-posta ve şifreni gir." }, { status: 400 });
  const supabase = await supabaseSunucu();
  const { error } = await supabase.auth.signInWithPassword({ email: sonuc.data.eposta, password: sonuc.data.sifre });
  if (error) {
    if (error.code === "email_not_confirmed") return NextResponse.json({ hata: "Önce e-postana gelen bağlantıyla hesabını doğrula." }, { status: 403 });
    if (error.status === 429) return NextResponse.json({ hata: "Çok fazla deneme yapıldı, biraz sonra tekrar dene." }, { status: 429 });
    return NextResponse.json({ hata: "E-posta veya şifre hatalı." }, { status: 401 });
  }
  return NextResponse.json({ tamam: true });
}
