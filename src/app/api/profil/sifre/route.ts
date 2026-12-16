import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseSunucu } from "@/lib/supabase/sunucu";
import { COK_DENEME, hizSinirlari, istemciIp } from "@/lib/hizSiniri";
import { oturumGetir } from "@/lib/uyelik";
import { belirtectenOturum, digerOturumlariKapat, oturumOnayla } from "@/lib/oturumlar";

const Istek = z.object({ eski: z.string().min(1).max(72), yeni: z.string().min(8).max(72) });

export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Yeni şifre en az 8 karakter olmalı." }, { status: 400 });
  if (s.data.eski === s.data.yeni) return NextResponse.json({ hata: "Yeni şifre eskisinden farklı olmalı." }, { status: 400 });
  if (!(await hizSinirlari([["sifre-dogrula", o.kullaniciId, 5, 900], ["sifre-dogrula-ip", istemciIp(req), 20, 900]]))) {
    return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
  }
  const supabase = await supabaseSunucu();
  // Mevcut şifreyi doğrula
  const { data: giris, error: girisHatasi } = await supabase.auth.signInWithPassword({ email: o.eposta, password: s.data.eski });
  if (girisHatasi) return NextResponse.json({ hata: girisHatasi.status === 429 ? "Çok fazla deneme, biraz bekle." : "Mevcut şifre hatalı." }, { status: 400 });
  const { error } = await supabase.auth.updateUser({ password: s.data.yeni });
  if (error) return NextResponse.json({ hata: error.code === "weak_password" ? "Şifre çok zayıf." : "Şifre güncellenemedi." }, { status: 400 });
  // Güvenlik: şifre değişince bu cihaz dışındaki tüm oturumlar kapanır
  // Şifre doğrulaması yeni bir oturum açtı (çerez ona geçti): onu bu cihaz olarak onayla, eskileri kapat
  const sid = belirtectenOturum(giris.session?.access_token);
  if (sid) {
    await oturumOnayla(o.kullaniciId, sid, req.headers.get("user-agent"));
    await digerOturumlariKapat(o.kullaniciId, sid).catch((e) => console.error("oturum kapatma:", e));
  }
  return NextResponse.json({ tamam: true });
}
