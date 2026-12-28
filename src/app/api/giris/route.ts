import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";
import { COK_DENEME, hizSinirlari, istemciIp } from "@/lib/hizSiniri";
import { supabaseSunucu } from "@/lib/supabase/sunucu";
import { supabaseAyar } from "@/lib/supabase/ayar";
import { belirtectenOturum, cihazKaydet, oturumOnayla, oturumSiniriUygula } from "@/lib/oturumlar";
import { DogrulamaHatasi, ikiAdimAcikMi, kodGonder, maskele } from "@/lib/dogrulamaKodu";

const Giris = z.object({ eposta: z.string().trim().toLowerCase().email(), sifre: z.string().min(1).max(72) });
const hata = (mesaj: string, status: number) => NextResponse.json({ hata: mesaj }, { status });

/**
 * Giriş 1. adım: e-posta + şifre.
 * E-posta doğrulaması açıksa şifre doğrulanır, oturum bekletilir ve e-postaya kod gider ({ durum: "kod" });
 * oturum tarayıcıya ancak /api/giris/dogrula'da kod doğru girilince verilir.
 */
export async function POST(req: Request) {
  const sonuc = Giris.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return hata("E-posta ve şifreni gir.", 400);
  const { eposta, sifre } = sonuc.data;
  // Şifre tahmin saldırılarına karşı kişi (IP) ve hesap başına deneme sınırı
  if (!(await hizSinirlari([["giris-ip", istemciIp(req), 200, 900], ["giris-eposta", eposta, 10, 900]]))) return hata(COK_DENEME, 429);

  // E-posta kodu zorunlu: e-posta servisi (Resend) kurulmadıysa kod gönderilemez, giriş/kayıt yapılmaz (kod atlanmaz)
  // EPOSTA_KODU_GECICI_KAPALI=1: e-posta servisi kurulana kadar kodsuz giriş/kayıt (yalnızca Vercel'den bilerek açılır)
  const geciciKapali = process.env.EPOSTA_KODU_GECICI_KAPALI === "1";
  if (!ikiAdimAcikMi() && !geciciKapali) return hata("E-posta doğrulama servisi şu an kullanılamıyor. Biraz sonra tekrar dene.", 503);
  const ikiAdim = ikiAdimAcikMi() && !geciciKapali;
  // İki adımlı girişte oturum çerezlere yazılmaz: bellekteki geçici istemciyle açılıp şifreli bekletilir
  const supabase = ikiAdim
    ? createClient(supabaseAyar().url, supabaseAyar().anahtar, { auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false } })
    : await supabaseSunucu();
  const { data, error } = await supabase.auth.signInWithPassword({ email: eposta, password: sifre });
  if (error || !data.user || !data.session) {
    if (error?.code === "email_not_confirmed") return hata("Önce e-postana gelen bağlantıyla hesabını doğrula.", 403);
    if (error?.status === 429) return hata("Çok fazla deneme yapıldı, biraz sonra tekrar dene.", 429);
    return hata("E-posta veya şifre hatalı.", 401);
  }
  const sid = belirtectenOturum(data.session.access_token);

  if (ikiAdim) {
    if (!(await hizSinirlari([["kod-eposta", eposta, 6, 900], ["kod-ip", istemciIp(req), 200, 900]]))) {
      await supabase.auth.signOut({ scope: "local" }).catch(() => undefined);
      return hata(COK_DENEME, 429);
    }
    try {
      const { bekleme } = await kodGonder({
        amac: "giris", eposta, kullaniciId: data.user.id,
        oturum: { access_token: data.session.access_token, refresh_token: data.session.refresh_token, id: sid },
      });
      // Cihaz bilgisi şimdiden eşleştirilir (kod girilince Hesabım > Açık oturumlar'da doğru görünsün)
      await cihazKaydet(data.user.id, sid, req.headers.get("user-agent")).catch(() => undefined);
      return NextResponse.json({ durum: "kod", eposta: maskele(eposta), bekleme });
    } catch (e) {
      await supabase.auth.signOut({ scope: "local" }).catch(() => undefined);
      if (e instanceof DogrulamaHatasi) return hata(e.message, e.durum);
      console.error("giriş kodu:", e);
      return hata("Giriş şu an tamamlanamadı, tekrar dene.", 500);
    }
  }

  // Hesap paylaşımına karşı: aynı anda en fazla 2 cihaz; en eski oturumlar kapatılır
  const kapanan = await oturumSiniriUygula(data.user.id, sid).catch((e) => { console.error("oturum sınırı:", e); return 0; });
  await oturumOnayla(data.user.id, sid, req.headers.get("user-agent")).catch((e) => console.error("oturum onayı:", e));
  return NextResponse.json({ tamam: true, kapanan });
}
