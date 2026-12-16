import { NextResponse } from "next/server";
import { z } from "zod";
import { oturumGetir } from "@/lib/uyelik";
import { bolumGetir } from "@/lib/depo";
import { hocaBasvur, UNVANLAR } from "@/lib/canliDers";
import { okulAdresiMi } from "@/lib/okulEposta";
import { COK_DENEME, hizSiniri } from "@/lib/hizSiniri";

const Istek = z.object({
  unvan: z.enum(UNVANLAR),
  kurum: z.string().trim().min(2).max(160),
  bolumId: z.string().min(1).max(80),
  kurumEposta: z.string().trim().max(160).refine(okulAdresiMi, "eposta"),
  yokProfil: z.string().trim().max(300).regex(/^https:\/\/akademik\.yok\.gov\.tr\/\S+$/, "yok"),
  ozgecmis: z.string().trim().min(20).max(2000),
});

/** Akademisyen canlı ders vermek için başvurur; yönetim onaylayınca ders açabilir */
export async function POST(req: Request) {
  const oturum = await oturumGetir();
  if (!oturum?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) {
    const alan = s.error.issues[0]?.path[0];
    const mesaj = alan === "kurumEposta" ? "Kurumunun verdiği .edu.tr uzantılı e-posta adresini yaz."
      : alan === "yokProfil" ? "YÖK Akademik profil bağlantını yapıştır (https://akademik.yok.gov.tr/ ile başlar)."
      : alan === "ozgecmis" ? "Kısa özgeçmişin en az 20 karakter olmalı."
      : "Formu kontrol et.";
    return NextResponse.json({ hata: mesaj }, { status: 400 });
  }
  if (!(await bolumGetir(s.data.bolumId))) return NextResponse.json({ hata: "Bölüm bulunamadı." }, { status: 400 });
  if (!(await hizSiniri("hoca-basvuru", oturum.kullaniciId, 5, 3600))) return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
  if (!(await hocaBasvur(oturum.kullaniciId, s.data))) return NextResponse.json({ hata: "Başvurun zaten onaylanmış ya da hoca hesabın durdurulmuş. Bilgi için bize yaz." }, { status: 409 });
  return NextResponse.json({ tamam: true });
}
