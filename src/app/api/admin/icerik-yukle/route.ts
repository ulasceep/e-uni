import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { dersKlasorunuYukle, hazirDersleriListele } from "@/lib/icerikYukle";

export const maxDuration = 60;

// Yüklenebilecek dersleri listeler; istemci bunları tek tek POST eder (her istek kısa sürer).
export async function GET() {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const liste = await hazirDersleriListele();
  if (!liste.hazir.length) return NextResponse.json({ hata: "Yüklenecek tamamlanmış ders bulunamadı.", ...liste }, { status: 404 });
  return NextResponse.json(liste);
}

const Istek = z.object({ klasor: z.string().regex(/^[a-z0-9-]+$/) });

export async function POST(req: Request) {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const istek = Istek.safeParse(await req.json().catch(() => null));
  if (!istek.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  try {
    const yuklenen = await dersKlasorunuYukle(istek.data.klasor);
    return NextResponse.json({ tamam: true, yuklenen });
  } catch (e) {
    console.error(e);
    const mesaj = e instanceof Error ? e.message : String(e);
    return NextResponse.json({ hata: `${istek.data.klasor} yüklenemedi: ${mesaj.slice(0, 200)}` }, { status: 500 });
  }
}
