import { NextResponse } from "next/server";
import { supabaseSunucu } from "@/lib/supabase/sunucu";
import { guvenliYol } from "@/lib/guvenliYol";

// E-posta doğrulama ve şifre sıfırlama bağlantıları buraya döner
export async function GET(req: Request) {
  const url = new URL(req.url);
  const kod = url.searchParams.get("code");
  const sonra = guvenliYol(url.searchParams.get("sonra"));
  if (kod) {
    const supabase = await supabaseSunucu();
    const { error } = await supabase.auth.exchangeCodeForSession(kod);
    if (!error) return NextResponse.redirect(new URL(sonra, url.origin));
  }
  return NextResponse.redirect(new URL("/giris?hata=baglanti", url.origin));
}
