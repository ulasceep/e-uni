import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { oturumGetir } from "@/lib/uyelik";
import { anahtarlar, HAZIRLIK_YOLLARI, ODEME_SINIRLARI, UZUNTU, YARAR } from "@/lib/anket";
import { COK_DENEME, hizSiniri, istemciIp } from "@/lib/hizSiniri";

const Istek = z.discriminatedUnion("tur", [
  z.object({ tur: z.literal("bekleme"), yollar: z.array(z.enum(anahtarlar(HAZIRLIK_YOLLARI))).max(6), odeme: z.enum(anahtarlar(ODEME_SINIRLARI)) }),
  z.object({ tur: z.literal("ornek"), yarar: z.enum(anahtarlar(YARAR)), metin: z.string().trim().max(500).default("") }),
  z.object({ tur: z.literal("memnuniyet"), uzuntu: z.enum(anahtarlar(UZUNTU)), metin: z.string().trim().max(500).default("") }),
]);

/** Kısa anketler. Bekleme ve örnek ders cevapları isimsizdir; memnuniyet üye başına bir kez alınır. */
export async function POST(req: Request) {
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Bir seçenek işaretle." }, { status: 400 });
  const { tur, ...cevap } = s.data;
  const o = tur === "memnuniyet" ? await oturumGetir() : null;
  if (tur === "memnuniyet" && !o) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  if (!(await hizSiniri(`anket-${tur}`, istemciIp(req), 20, 3600))) return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
  try {
    const db = sql();
    await db`insert into anketler (tur, kullanici_id, cevap) values (${tur}, ${o?.kullaniciId ?? null}, ${db.json(cevap)}) on conflict (kullanici_id, tur) do nothing`;
  } catch (e) {
    console.error("Anket:", e);
    return NextResponse.json({ hata: "Şu an kaydedilemedi." }, { status: 500 });
  }
  return NextResponse.json({ tamam: true });
}
