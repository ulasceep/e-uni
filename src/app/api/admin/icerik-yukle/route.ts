import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { dersKlasorunuYukle, eskiIcerigiKaldir, hazirDersleriListele } from "@/lib/icerikYukle";
import { yayinlananIstekleriKapat } from "@/lib/icerikIstek";

export const maxDuration = 60;

// Yüklenebilecek dersleri listeler; istemci bunları tek tek POST eder (her istek kısa sürer).
export async function GET() {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const liste = await hazirDersleriListele();
  return NextResponse.json(liste);
}

const Istek = z.union([z.object({ klasor: z.string().regex(/^[a-z0-9-]+$/) }), z.object({ islem: z.literal("eslestir") })]);

export async function POST(req: Request) {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const istek = Istek.safeParse(await req.json().catch(() => null));
  if (!istek.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  if ("islem" in istek.data) {
    try {
      return NextResponse.json({ tamam: true, kaldirilan: await eskiIcerigiKaldir() });
    } catch (e) {
      console.error(e);
      return NextResponse.json({ hata: "Eski içerik kaldırılamadı." }, { status: 500 });
    }
  }
  const klasor = istek.data.klasor;
  try {
    const yuklenen = await dersKlasorunuYukle(klasor);
    // Bu yüklemeyle yayına giren ders/video istekleri kapanır, isteyen öğrencilere haber gider
    const istekKapanan = await yayinlananIstekleriKapat();
    return NextResponse.json({ tamam: true, yuklenen, istekKapanan });
  } catch (e) {
    console.error(e);
    const mesaj = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ hata: `${klasor} yüklenemedi: ${mesaj.slice(0, 200)}` }, { status: 500 });
  }
}
