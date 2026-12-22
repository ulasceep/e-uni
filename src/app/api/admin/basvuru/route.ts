import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { BUTCE_ANAHTARI, METIN_ALANLARI } from "@/lib/basvuru";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { sql } from "@/lib/db";

const Metin = z.object({ anahtar: z.string().refine((a) => METIN_ALANLARI.some((m) => m.anahtar === a)), deger: z.string().max(20000) });
const Butce = z.object({
  anahtar: z.literal(BUTCE_ANAHTARI),
  kalemler: z.array(z.object({ ad: z.string().trim().max(120), gerekce: z.string().trim().max(300), tutar: z.number().int().min(0).max(100_000_000) })).max(30),
});

/** Başvuru panelindeki bir alanı kaydeder */
export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = z.union([Butce, Metin]).safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz kayıt." }, { status: 400 });
  const deger = "kalemler" in s.data ? JSON.stringify(s.data.kalemler) : s.data.deger;
  try {
    await sql()`insert into basvuru_dosyasi (anahtar, deger) values (${s.data.anahtar}, ${deger})
      on conflict (anahtar) do update set deger = excluded.deger, guncelleme = now()`;
  } catch (e) {
    console.error("Başvuru dosyası:", e);
    return NextResponse.json({ hata: "Kaydedilemedi." }, { status: 500 });
  }
  await yonetimKaydi(yonetici, "basvuru", s.data.anahtar);
  return NextResponse.json({ tamam: true });
}
