import { NextResponse } from "next/server";
import { z } from "zod";
import { supabaseSunucu } from "@/lib/supabase/sunucu";
import { digerOturumlariKapat } from "@/lib/oturumlar";
import { cookies } from "next/headers";
import { oturumGetir } from "@/lib/uyelik";
import { SIFIRLAMA_CEREZI, sifirlamaIzniGecerli } from "@/lib/sifirlamaIzni";

export async function POST(req: Request) {
  const sonuc = z.object({ sifre: z.string().min(8).max(72) }).safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "Şifre en az 8 karakter olmalı." }, { status: 400 });
  // Yalnızca şifre sıfırlama bağlantısıyla gelen oturum (15 dk geçerli izin çerezi) eski şifresiz değiştirebilir;
  // giriş yapmış kullanıcı Hesabım'daki eski şifreli formu kullanır
  const oturum = await oturumGetir();
  const cerezler = await cookies();
  if (!oturum || !sifirlamaIzniGecerli(cerezler.get(SIFIRLAMA_CEREZI)?.value, oturum.kullaniciId)) {
    return NextResponse.json({ hata: "Bağlantının süresi dolmuş. Şifre sıfırlamayı yeniden iste." }, { status: 401 });
  }
  const supabase = await supabaseSunucu();
  const { data: c } = await supabase.auth.getClaims();
  const { error } = await supabase.auth.updateUser({ password: sonuc.data.sifre });
  if (error) {
    if (error.code === "same_password") return NextResponse.json({ hata: "Yeni şifre eskisinden farklı olmalı." }, { status: 400 });
    if (error.code === "weak_password") return NextResponse.json({ hata: "Şifre çok zayıf." }, { status: 400 });
    return NextResponse.json({ hata: "Şifre güncellenemedi. Bağlantının süresi dolmuş olabilir." }, { status: 400 });
  }
  // Güvenlik: şifre sıfırlanınca bu cihaz dışındaki tüm oturumlar kapanır
  const sid = c?.claims?.session_id, uid = c?.claims?.sub;
  if (typeof sid === "string" && typeof uid === "string") await digerOturumlariKapat(uid, sid).catch((e) => console.error("oturum kapatma:", e));
  cerezler.delete(SIFIRLAMA_CEREZI);
  return NextResponse.json({ tamam: true });
}
