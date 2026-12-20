import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { AiHatasi, aiHazirMi, mufredatUret } from "@/lib/ai";
import { dersGetir, konuBasliklariniGuncelle, mufredatKaydet } from "@/lib/depo";

export const maxDuration = 300;

const Istek = z.object({ dersId: z.string().min(1), konuBasliklari: z.array(z.string().trim().min(1)).min(1).max(60) });

export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  if (!aiHazirMi()) return NextResponse.json({ hata: "ANTHROPIC_API_KEY tanımlı değil (.env.local)." }, { status: 503 });

  const sonuc = Istek.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "En az bir konu başlığı girin." }, { status: 400 });
  const ders = await dersGetir(sonuc.data.dersId);
  if (!ders) return NextResponse.json({ hata: "Ders bulunamadı." }, { status: 404 });

  try {
    const haftalar = await mufredatUret(ders, sonuc.data.konuBasliklari);
    await konuBasliklariniGuncelle(ders.id, sonuc.data.konuBasliklari);
    const mufredat = { dersId: ders.id, haftalar, olusturulma: new Date().toISOString(), kaynak: "ai" as const };
    await mufredatKaydet(mufredat);
    await yonetimKaydi(yonetici, "mufredat-uret", ders.id);
    return NextResponse.json({ tamam: true, mufredat });
  } catch (e) {
    if (e instanceof AiHatasi) return NextResponse.json({ hata: e.message }, { status: 502 });
    if (e instanceof Anthropic.AuthenticationError) return NextResponse.json({ hata: "API anahtarı geçersiz." }, { status: 502 });
    if (e instanceof Anthropic.RateLimitError) return NextResponse.json({ hata: "AI yoğun, biraz sonra tekrar deneyin." }, { status: 429 });
    if (e instanceof Anthropic.APIConnectionError) return NextResponse.json({ hata: "AI servisine bağlanılamadı." }, { status: 502 });
    if (e instanceof Anthropic.APIError) return NextResponse.json({ hata: `AI hatası (${e.status}).` }, { status: 502 });
    console.error(e);
    return NextResponse.json({ hata: "Beklenmeyen bir hata oluştu." }, { status: 500 });
  }
}
