import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { dersGetir, sinavKaydet, sonSinavSayisi } from "@/lib/depo";
import { SinavHatasi, SORU_SAYILARI, SURELER, TIPLER, ZORLUKLAR, sinavOlustur } from "@/lib/sinav";
import { adminMi, bolumErisimi, erisimVarMi, oturumGetir } from "@/lib/uyelik";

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
  const oturum = await oturumGetir();
  if (!oturum?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  if (!erisimVarMi(oturum)) return NextResponse.json({ hata: "Sınav oluşturmak için aktif üyelik gerekiyor." }, { status: 402 });

  const sonuc = Istek.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "Sınav ayarları geçersiz." }, { status: 400 });

  const ders = await dersGetir(sonuc.data.dersId);
  if (!ders || !bolumErisimi({ ...oturum, profil: oturum.profil }, ders.bolumId)) {
    return NextResponse.json({ hata: "Bu derse erişimin yok." }, { status: 403 });
  }
  if (!adminMi(oturum) && (await sonSinavSayisi(oturum.kullaniciId, 10)) >= 8) {
    return NextResponse.json({ hata: "Çok fazla sınav oluşturdun, birkaç dakika sonra tekrar dene." }, { status: 429 });
  }

  try {
    const sinav = await sinavOlustur({ ...sonuc.data, kullaniciId: oturum.kullaniciId });
    await sinavKaydet(sinav);
    return NextResponse.json({ id: sinav.id });
  } catch (e) {
    if (e instanceof SinavHatasi) return NextResponse.json({ hata: e.message }, { status: 422 });
    if (e instanceof Anthropic.APIError) return NextResponse.json({ hata: "AI servisi şu an yanıt vermiyor, tekrar deneyin." }, { status: 502 });
    console.error(e);
    return NextResponse.json({ hata: "Sınav oluşturulamadı." }, { status: 500 });
  }
}
