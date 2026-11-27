import { NextResponse } from "next/server";
import { z } from "zod";
import { oturumGetir } from "@/lib/uyelik";
import { dersGetir, mufredatGetir } from "@/lib/depo";
import { istekBirak } from "@/lib/icerikIstek";
import { ozelAdGecerliMi } from "@/lib/katalogIstek";
import { COK_DENEME, hizSinirlari } from "@/lib/hizSiniri";

const Istek = z.discriminatedUnion("tur", [
  // Listedeki bir ders (dersId) ya da ders listesi olmayan bölümde öğrencinin yazdığı ders adı
  z.object({ tur: z.literal("ders"), dersId: z.string().min(1).max(120).optional(), dersAdi: z.string().trim().min(3).max(120).optional() }),
  z.object({ tur: z.literal("video"), dersId: z.string().min(1).max(120), hafta: z.number().int().min(1).max(14) }),
]);
const hata = (mesaj: string, status = 400) => NextResponse.json({ hata: mesaj }, { status });

/** Öğrenci, içeriği olmayan bir dersi ya da videosu olmayan bir konuyu ister. Yalnızca kendi bölümü için. */
export async function POST(req: Request) {
  const oturum = await oturumGetir();
  if (!oturum?.profil) return hata("Giriş yapmalısın.", 401);
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return hata("Geçersiz istek.");
  if (!(await hizSinirlari([["icerik-istek", oturum.kullaniciId, 30, 3600]]))) return hata(COK_DENEME, 429);
  const v = s.data;
  const bolumId = oturum.profil.bolumId;
  const admin = oturum.profil.rol === "admin";

  try {
    if (v.tur === "ders" && !v.dersId) {
      if (!v.dersAdi || !ozelAdGecerliMi(v.dersAdi)) return hata("Dersin adını yaz (ör. “Arap Dili Grameri I”).");
      return NextResponse.json(await istekBirak(oturum.kullaniciId, { tur: "ders", bolumId, dersAdi: v.dersAdi }));
    }
    const ders = await dersGetir(v.dersId!);
    if (!ders || (!admin && ders.bolumId !== bolumId)) return hata("Ders bulunamadı.", 404);
    const mufredat = await mufredatGetir(ders.id);
    if (v.tur === "ders") {
      if (mufredat) return hata("Bu dersin içerikleri zaten yayında.", 409);
      return NextResponse.json(await istekBirak(oturum.kullaniciId, { tur: "ders", bolumId: ders.bolumId, dersId: ders.id, dersAdi: ders.ad }));
    }
    const hafta = mufredat?.haftalar.find((h) => h.hafta === v.hafta);
    if (!hafta) return hata("Bu hafta bulunamadı.", 404);
    if (hafta.videolar?.length) return hata("Bu konunun videosu zaten var.", 409);
    return NextResponse.json(await istekBirak(oturum.kullaniciId, { tur: "video", bolumId: ders.bolumId, dersId: ders.id, dersAdi: ders.ad, hafta: v.hafta }));
  } catch (e) {
    console.error("içerik isteği:", e);
    return hata("İsteğin şu an kaydedilemedi, biraz sonra tekrar dene.", 500);
  }
}
