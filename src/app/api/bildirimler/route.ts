import { NextResponse } from "next/server";
import { oturumBildirimleri } from "@/lib/bildirimler";

export const dynamic = "force-dynamic";

// Zil menüsü için güncel bildirimler
export async function GET() {
  try {
    const liste = await oturumBildirimleri();
    if (!liste) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
    return NextResponse.json({ bildirimler: liste }, { headers: { "cache-control": "private, no-store" } });
  } catch (e) {
    console.error("Bildirimler hesaplanamadı:", e);
    return NextResponse.json({ bildirimler: [] });
  }
}
