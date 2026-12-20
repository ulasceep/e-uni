import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { dersKlasorunuYukle, eskiIcerigiKaldir, hazirDersleriListele } from "@/lib/icerikYukle";
import { yayinlananIstekleriKapat } from "@/lib/icerikIstek";

export const maxDuration = 60;

// Yüklenebilecek dersleri listeler; istemci bunları tek tek POST eder (her istek kısa sürer).
export async function GET() {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const liste = await hazirDersleriListele();
  return NextResponse.json(liste);
}

const Istek = z.union([z.object({ klasor: z.string().regex(/^[a-z0-9-]+$/), bas: z.number().int().min(0).max(10_000).optional() }), z.object({ islem: z.literal("eslestir") })]);

export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const istek = Istek.safeParse(await req.json().catch(() => null));
  if (!istek.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  if ("islem" in istek.data) {
    try {
      const kaldirilan = await eskiIcerigiKaldir();
      await yonetimKaydi(yonetici, "eski-icerik-kaldir", null, { kaldirilan });
      return NextResponse.json({ tamam: true, kaldirilan });
    } catch (e) {
      console.error(e);
      return NextResponse.json({ hata: "Eski içerik kaldırılamadı." }, { status: 500 });
    }
  }
  const klasor = istek.data.klasor;
  try {
    const { yuklenen, sonraki, toplam } = await dersKlasorunuYukle(klasor, istek.data.bas ?? 0);
    // Klasörün son dilimi yazılınca, yayına giren ders/video istekleri kapanır ve isteyen öğrencilere haber gider
    const istekKapanan = sonraki === null ? await yayinlananIstekleriKapat() : 0;
    if (sonraki === null) await yonetimKaydi(yonetici, "icerik-yukle", klasor, { toplam });
    return NextResponse.json({ tamam: true, yuklenen, sonraki, toplam, istekKapanan });
  } catch (e) {
    console.error(e);
    const mesaj = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ hata: `${klasor} yüklenemedi: ${mesaj.slice(0, 200)}` }, { status: 500 });
  }
}
