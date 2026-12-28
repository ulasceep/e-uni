import { NextResponse } from "next/server";
import { z } from "zod";
import { COK_DENEME, hizSinirlari, istemciIp } from "@/lib/hizSiniri";
import { DogrulamaHatasi, girisKodunuYenile, maskele } from "@/lib/dogrulamaKodu";

const Istek = z.object({ eposta: z.string().trim().toLowerCase().email() });

/** Girişte "Kodu tekrar gönder" (şifre yeniden sorulmaz; en erken 60 sn sonra) */
export async function POST(req: Request) {
  const sonuc = Istek.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "E-posta adresi eksik." }, { status: 400 });
  const { eposta } = sonuc.data;
  if (!(await hizSinirlari([["kod-eposta", eposta, 6, 900], ["kod-ip", istemciIp(req), 200, 900]]))) {
    return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
  }
  try {
    const { bekleme } = await girisKodunuYenile(eposta);
    return NextResponse.json({ durum: "kod", eposta: maskele(eposta), bekleme });
  } catch (e) {
    if (e instanceof DogrulamaHatasi) return NextResponse.json({ hata: e.message }, { status: e.durum });
    console.error("giriş kodu yenileme:", e);
    return NextResponse.json({ hata: "Kod şu an gönderilemedi, tekrar dene." }, { status: 500 });
  }
}
