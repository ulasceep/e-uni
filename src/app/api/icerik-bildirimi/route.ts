import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { COK_DENEME, hizSiniri, istemciIp } from "@/lib/hizSiniri";

const Istek = z.object({
  tur: z.enum(["hata", "telif"]),
  adres: z.string().trim().max(300).default(""),
  aciklama: z.string().trim().min(10, "Sorunu birkaç cümleyle anlat.").max(2000, "En fazla 2000 karakter."),
  ad: z.string().trim().max(120).default(""),
  eposta: z.union([z.literal(""), z.string().trim().email("Geçerli bir e-posta yaz.").max(200)]).default(""),
}).refine((v) => v.tur === "hata" || (v.ad && v.eposta), "Telif bildiriminde ad ve e-posta gerekli; sonucu sana yazacağız.");

/** Ders notu hatası ya da telif bildirimi (giriş gerekmez) */
export async function POST(req: Request) {
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: s.error.issues[0]?.message ?? "Geçersiz istek." }, { status: 400 });
  if (!(await hizSiniri("icerik-bildirimi", istemciIp(req), 5, 3600))) return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
  try {
    const v = s.data;
    await sql()`insert into icerik_bildirimleri (tur, adres, aciklama, ad, eposta) values (${v.tur}, ${v.adres}, ${v.aciklama}, ${v.ad}, ${v.eposta})`;
  } catch (e) {
    console.error("İçerik bildirimi:", e);
    return NextResponse.json({ hata: "Şu an kaydedilemedi, biraz sonra tekrar dene." }, { status: 500 });
  }
  return NextResponse.json({ tamam: true });
}
