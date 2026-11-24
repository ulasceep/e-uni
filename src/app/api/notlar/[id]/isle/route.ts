import { after, NextResponse } from "next/server";
import { islemeBaslat, notuArkaPlandaIsle } from "@/lib/notAsistani";
import { aiHazirMi } from "@/lib/ai";
import { erisimVarMi, oturumGetir } from "@/lib/uyelik";

// Yapay zeka işlemi yanıt döndükten sonra arka planda sürer; istemci durumu yoklar.
export const maxDuration = 300;

export async function POST(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const o = await oturumGetir();
  if (!o?.profil || !erisimVarMi(o)) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  if (!aiHazirMi()) return NextResponse.json({ hata: "Not asistanı şu an kapalı." }, { status: 503 });
  const { id } = await params;
  const hata = await islemeBaslat(o.kullaniciId, id);
  if (hata) return NextResponse.json({ hata }, { status: 409 });
  after(() => notuArkaPlandaIsle(id));
  return NextResponse.json({ tamam: true });
}
