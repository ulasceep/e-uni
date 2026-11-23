import { NextResponse } from "next/server";
import { z } from "zod";
import { sinavBitir, sinavGetir } from "@/lib/depo";
import { puanla } from "@/lib/sinav";

export const maxDuration = 300;

const Istek = z.object({
  cevaplar: z
    .array(z.object({ soruId: z.string().min(1), secim: z.number().int().min(0).max(4).optional(), metin: z.string().max(5000).optional() }))
    .max(30),
});

const TOLERANS_MS = 2 * 60_000;

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sonuc = Istek.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "Cevaplar okunamadı." }, { status: 400 });

  const sinav = await sinavGetir(id);
  if (!sinav) return NextResponse.json({ hata: "Sınav bulunamadı." }, { status: 404 });
  if (sinav.durum === "bitti") return NextResponse.json({ tamam: true });

  const gecerliIdler = new Set(sinav.soruIdleri);
  const cevaplar = sonuc.data.cevaplar.filter((c) => gecerliIdler.has(c.soruId));
  const { sonuclar, not } = await puanla(sinav, cevaplar);
  const teslim = new Date();

  await sinavBitir(id, (s) => ({
    ...s,
    durum: "bitti",
    cevaplar,
    sonuclar,
    teslim: teslim.toISOString(),
    gecTeslim: teslim.getTime() > new Date(s.bitis).getTime() + TOLERANS_MS,
    not: [s.not, not].filter(Boolean).join(" ") || undefined,
  }));
  return NextResponse.json({ tamam: true });
}
