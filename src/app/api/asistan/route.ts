import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { AiHatasi, aiHazirMi, asistanYanitla } from "@/lib/ai";
import { analizEt, analizOzeti } from "@/lib/asistan";
import { sql } from "@/lib/db";
import { erisimVarMi, oturumGetir } from "@/lib/uyelik";

export const maxDuration = 120;
const GUNLUK_SINIR = 20;

const Istek = z.object({
  mesajlar: z.array(z.object({ rol: z.enum(["ogrenci", "asistan"]), metin: z.string().trim().min(1).max(2000) })).min(1).max(20)
    .refine((l) => l[0].rol === "ogrenci" && l[l.length - 1].rol === "ogrenci"),
});

export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil || !erisimVarMi(o)) return NextResponse.json({ hata: "Asistan için aktif üyelik gerekiyor." }, { status: 402 });
  if (!aiHazirMi()) return NextResponse.json({ hata: "Asistan sohbeti şu an kapalı." }, { status: 503 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Mesaj okunamadı." }, { status: 400 });

  // Günlük kullanım sınırı (atomik)
  const [k] = await sql()<{ sayi: number }[]>`
    insert into asistan_kullanim (kullanici_id, gun) values (${o.kullaniciId}, (now() at time zone 'Europe/Istanbul')::date)
    on conflict (kullanici_id, gun) do update set sayi = asistan_kullanim.sayi + 1
    returning sayi`;
  if (k.sayi > GUNLUK_SINIR) return NextResponse.json({ hata: `Bugünlük ${GUNLUK_SINIR} soru hakkını kullandın, yarın tekrar sorabilirsin.` }, { status: 429 });

  try {
    const analiz = await analizEt(o.kullaniciId);
    const yanit = await asistanYanitla(analizOzeti(analiz), s.data.mesajlar);
    return NextResponse.json({ yanit, kalan: GUNLUK_SINIR - k.sayi });
  } catch (e) {
    await sql()`update asistan_kullanim set sayi = sayi - 1 where kullanici_id = ${o.kullaniciId} and gun = (now() at time zone 'Europe/Istanbul')::date`;
    if (e instanceof AiHatasi) return NextResponse.json({ hata: e.message }, { status: 502 });
    if (e instanceof Anthropic.RateLimitError) return NextResponse.json({ hata: "Asistan şu an yoğun, biraz sonra tekrar dene." }, { status: 429 });
    if (e instanceof Anthropic.APIError) return NextResponse.json({ hata: "Asistan şu an yanıt veremiyor." }, { status: 502 });
    throw e;
  }
}
