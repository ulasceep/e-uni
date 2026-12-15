import { NextResponse } from "next/server";
import { otomatikEsitle } from "@/lib/icerikYukle";
import { yayinlananIstekleriKapat } from "@/lib/icerikIstek";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

// Yeni içerik yayına girince (GitHub "yayın tamamlandı" adımı) ve her gece Vercel Cron tarafından çağrılır.
// Değişen dersleri yükler; yönetimde "İçeriği eşitle"ye basmaya gerek kalmaz. Yalnızca CRON_SECRET ile çalışır.
export async function GET(req: Request) {
  const gizli = process.env.CRON_SECRET;
  if (!gizli || req.headers.get("authorization") !== `Bearer ${gizli}`) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  try {
    const sonuc = await otomatikEsitle();
    if (sonuc.yuklenen.length && !sonuc.kalan) await yayinlananIstekleriKapat().catch((e) => console.error("İstek kapatma:", e));
    return NextResponse.json(sonuc);
  } catch (e) {
    console.error("Otomatik içerik eşitleme:", e);
    return NextResponse.json({ hata: "Eşitleme başarısız." }, { status: 500 });
  }
}
