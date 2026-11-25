import { NextResponse } from "next/server";
import { z } from "zod";
import { COK_DENEME, hizSinirlari, istemciIp } from "@/lib/hizSiniri";
import { supabaseSunucu } from "@/lib/supabase/sunucu";
import { belirtectenOturum, cihazKaydet, oturumSiniriUygula } from "@/lib/oturumlar";

const Giris = z.object({ eposta: z.string().trim().toLowerCase().email(), sifre: z.string().min(1).max(72) });

export async function POST(req: Request) {
  const sonuc = Giris.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "E-posta ve şifreni gir." }, { status: 400 });
  // Şifre tahmin saldırılarına karşı kişi (IP) ve hesap başına deneme sınırı
  if (!(await hizSinirlari([["giris-ip", istemciIp(req), 30, 900], ["giris-eposta", sonuc.data.eposta, 10, 900]]))) {
    return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
  }
  const supabase = await supabaseSunucu();
  const { data, error } = await supabase.auth.signInWithPassword({ email: sonuc.data.eposta, password: sonuc.data.sifre });
  if (error) {
    if (error.code === "email_not_confirmed") return NextResponse.json({ hata: "Önce e-postana gelen bağlantıyla hesabını doğrula." }, { status: 403 });
    if (error.status === 429) return NextResponse.json({ hata: "Çok fazla deneme yapıldı, biraz sonra tekrar dene." }, { status: 429 });
    return NextResponse.json({ hata: "E-posta veya şifre hatalı." }, { status: 401 });
  }
  // Hesap paylaşımına karşı: aynı anda en fazla 2 cihaz; en eski oturumlar kapatılır
  const sid = belirtectenOturum(data.session?.access_token);
  const kapanan = data.user ? await oturumSiniriUygula(data.user.id, sid).catch((e) => { console.error("oturum sınırı:", e); return 0; }) : 0;
  if (data.user) await cihazKaydet(data.user.id, sid, req.headers.get("user-agent")).catch(() => undefined);
  return NextResponse.json({ tamam: true, kapanan });
}
