import { NextResponse } from "next/server";
import { z } from "zod";
import { COK_DENEME, hizSinirlari, istemciIp } from "@/lib/hizSiniri";
import { supabaseSunucu } from "@/lib/supabase/sunucu";
import { belirtectenOturum, oturumOnayla, oturumSiniriUygula } from "@/lib/oturumlar";
import { DogrulamaHatasi, iptalEt, koduKontrolEt, koduKullan } from "@/lib/dogrulamaKodu";

const Istek = z.object({ eposta: z.string().trim().toLowerCase().email(), kod: z.string().trim().regex(/^\d{6}$/) });
const hata = (mesaj: string, status: number) => NextResponse.json({ hata: mesaj }, { status });

/** Giriş 2. adım: e-postaya gelen kod doğruysa bekletilen oturum tarayıcıya verilir */
export async function POST(req: Request) {
  const sonuc = Istek.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return hata("E-postana gelen 6 haneli kodu yaz.", 400);
  const { eposta, kod } = sonuc.data;
  if (!(await hizSinirlari([["kod-dogrula-ip", istemciIp(req), 40, 900]]))) return hata(COK_DENEME, 429);
  try {
    const k = await koduKontrolEt("giris", eposta, kod);
    if (!k.oturum || !k.kullaniciId) throw new DogrulamaHatasi("Giriş süresi doldu. E-posta ve şifrenle yeniden giriş yap.", 410);
    const supabase = await supabaseSunucu();
    const { data, error } = await supabase.auth.setSession(k.oturum);
    if (error || !data.session) {
      await iptalEt("giris", eposta);
      return hata("Giriş süresi doldu. E-posta ve şifrenle yeniden giriş yap.", 410);
    }
    await koduKullan("giris", eposta);
    const sid = belirtectenOturum(data.session.access_token);
    // Hesap paylaşımına karşı: aynı anda en fazla 2 cihaz; en eski oturumlar kapatılır
    const kapanan = await oturumSiniriUygula(k.kullaniciId, sid).catch((e) => { console.error("oturum sınırı:", e); return 0; });
    await oturumOnayla(k.kullaniciId, sid, req.headers.get("user-agent")).catch((e) => console.error("oturum onayı:", e));
    return NextResponse.json({ tamam: true, kapanan });
  } catch (e) {
    if (e instanceof DogrulamaHatasi) return hata(e.message, e.durum);
    console.error("giriş kodu doğrulama:", e);
    return hata("Giriş şu an tamamlanamadı, tekrar dene.", 500);
  }
}
