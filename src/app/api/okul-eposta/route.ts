import { NextResponse } from "next/server";
import { z } from "zod";
import { COK_DENEME, hizSiniri } from "@/lib/hizSiniri";
import { dogrulamayiKaldir, kodGonder, koduDogrula, OkulEpostaHatasi } from "@/lib/okulEposta";
import { oturumGetir } from "@/lib/uyelik";

const Istek = z.discriminatedUnion("islem", [
  z.object({ islem: z.literal("kod"), eposta: z.string().trim().toLowerCase().email().max(254) }),
  z.object({ islem: z.literal("dogrula"), kod: z.string().trim().regex(/^\d{6}$/) }),
  z.object({ islem: z.literal("kaldir") }),
]);

// Hesabım > Okul e-postası: .edu.tr adresine kod gönder, doğrula, kaldır
export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçerli bir e-posta ya da 6 haneli kod gir." }, { status: 400 });
  try {
    if (s.data.islem === "kod") {
      if (!(await hizSiniri("okul-kod", o.kullaniciId, 3, 3600))) return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
      await kodGonder(o.kullaniciId, s.data.eposta);
      return NextResponse.json({ tamam: true });
    }
    if (s.data.islem === "dogrula") {
      if (!(await hizSiniri("okul-dogrula", o.kullaniciId, 15, 3600))) return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
      return NextResponse.json({ alanAdi: await koduDogrula(o.kullaniciId, s.data.kod) });
    }
    await dogrulamayiKaldir(o.kullaniciId);
    return NextResponse.json({ tamam: true });
  } catch (e) {
    if (e instanceof OkulEpostaHatasi) return NextResponse.json({ hata: e.message }, { status: 400 });
    console.error("Okul e-postası:", e);
    return NextResponse.json({ hata: "E-posta gönderilemedi, biraz sonra tekrar dene." }, { status: 502 });
  }
}
