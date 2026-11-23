import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { sinavKaydet } from "@/lib/depo";
import { hizSiniriAsildi, istemciIp } from "@/lib/hizSiniri";
import { SinavHatasi, SORU_SAYILARI, SURELER, TIPLER, ZORLUKLAR, sinavOlustur } from "@/lib/sinav";

export const maxDuration = 300;

const Istek = z.object({
  dersId: z.string().min(1),
  haftalar: z.array(z.number().int().min(1).max(14)).min(1).max(14),
  zorluk: z.enum(ZORLUKLAR),
  sayi: z.number().int().refine((n) => (SORU_SAYILARI as readonly number[]).includes(n)),
  sureDk: z.number().int().refine((n) => (SURELER as readonly number[]).includes(n)),
  tipler: z.array(z.enum(TIPLER)).min(1),
});

export async function POST(req: Request) {
  const sonuc = Istek.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "Sınav ayarları geçersiz." }, { status: 400 });

  if (hizSiniriAsildi(`sinav:${istemciIp(req)}`, 8, 10 * 60_000)) {
    return NextResponse.json({ hata: "Çok fazla sınav oluşturdun, birkaç dakika sonra tekrar dene." }, { status: 429 });
  }

  try {
    const sinav = await sinavOlustur(sonuc.data);
    await sinavKaydet(sinav);
    return NextResponse.json({ id: sinav.id });
  } catch (e) {
    if (e instanceof SinavHatasi) return NextResponse.json({ hata: e.message }, { status: 422 });
    if (e instanceof Anthropic.APIError) return NextResponse.json({ hata: "AI servisi şu an yanıt vermiyor, tekrar deneyin." }, { status: 502 });
    console.error(e);
    return NextResponse.json({ hata: "Sınav oluşturulamadı." }, { status: 500 });
  }
}
