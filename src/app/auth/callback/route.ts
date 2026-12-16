import { NextResponse } from "next/server";
import { supabaseSunucu } from "@/lib/supabase/sunucu";
import { guvenliYol } from "@/lib/guvenliYol";
import { belirtectenOturum, oturumOnayla, oturumSiniriUygula } from "@/lib/oturumlar";
import { SIFIRLAMA_CEREZI, sifirlamaIzniUret } from "@/lib/sifirlamaIzni";

// E-posta doğrulama ve şifre sıfırlama bağlantıları buraya döner
export async function GET(req: Request) {
  const url = new URL(req.url);
  const kod = url.searchParams.get("code");
  const sonra = guvenliYol(url.searchParams.get("sonra"));
  if (kod) {
    const supabase = await supabaseSunucu();
    const { data, error } = await supabase.auth.exchangeCodeForSession(kod);
    if (!error) {
      if (data.user) {
        const sid = belirtectenOturum(data.session?.access_token);
        await oturumSiniriUygula(data.user.id, sid).catch(() => 0);
        await oturumOnayla(data.user.id, sid, req.headers.get("user-agent")).catch((e) => console.error("oturum onayı:", e));
      }
      const yanit = NextResponse.redirect(new URL(sonra, url.origin));
      // Şifre sıfırlama bağlantısından gelindi: yeni şifre belirleme izni (eski şifre sorulmaz)
      if (data.user && sonra === "/sifre-yenile") {
        const izin = sifirlamaIzniUret(data.user.id);
        yanit.cookies.set(SIFIRLAMA_CEREZI, izin.deger, { httpOnly: true, secure: url.protocol === "https:", sameSite: "lax", path: "/", maxAge: izin.sure });
      }
      return yanit;
    }
  }
  return NextResponse.redirect(new URL("/giris?hata=baglanti", url.origin));
}
