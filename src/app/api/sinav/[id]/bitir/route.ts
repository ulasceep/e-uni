import { NextResponse } from "next/server";
import { z } from "zod";
import { sinavBitir, sinavGetir } from "@/lib/depo";
import { puanla } from "@/lib/sinav";
import { oturumGetir } from "@/lib/uyelik";

export const maxDuration = 300;

const Istek = z.object({
  cevaplar: z
    .array(z.object({ soruId: z.string().min(1), secim: z.number().int().min(0).max(4).optional(), metin: z.string().max(5000).optional() }))
    .max(30),
});

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const oturum = await oturumGetir();
  if (!oturum) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const { id } = await params;
  const sonuc = Istek.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "Cevaplar okunamadı." }, { status: 400 });

  const sinav = await sinavGetir(id);
  if (!sinav || sinav.kullaniciId !== oturum.kullaniciId) return NextResponse.json({ hata: "Sınav bulunamadı." }, { status: 404 });
  if (sinav.durum === "bitti") return NextResponse.json({ tamam: true });

  const gecerliIdler = new Set(sinav.soruIdleri);
  const cevaplar = sonuc.data.cevaplar.filter((c) => gecerliIdler.has(c.soruId));
  const { sonuclar, not } = await puanla(sinav, cevaplar);
  await sinavBitir(id, { cevaplar, sonuclar, gecTeslimToleransMs: 2 * 60_000, ekNot: not });
  return NextResponse.json({ tamam: true });
}
