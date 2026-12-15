import { NextResponse } from "next/server";
import { z } from "zod";
import { oturumGetir } from "@/lib/uyelik";
import { sql } from "@/lib/db";
import { COK_DENEME, hizSiniri } from "@/lib/hizSiniri";

const Istek = z.object({
  soruId: z.string().min(1).max(200),
  aciklama: z.string().trim().min(5, "Hatayı birkaç kelimeyle anlat.").max(500, "En fazla 500 karakter."),
});

/** Öğrenci bir sorudaki hatayı bildirir (aynı soruya ikinci bildirim öncekini günceller) */
export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: s.error.issues[0]?.message ?? "Geçersiz istek." }, { status: 400 });
  if (!(await hizSiniri("soru-hata", o.kullaniciId, 20, 3600))) return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
  const db = sql();
  if (!(await db`select 1 from sorular where id = ${s.data.soruId}`).length) return NextResponse.json({ hata: "Soru bulunamadı." }, { status: 404 });
  await db`
    insert into soru_hatalari (soru_id, kullanici_id, aciklama) values (${s.data.soruId}, ${o.kullaniciId}, ${s.data.aciklama})
    on conflict (soru_id, kullanici_id) do update set aciklama = excluded.aciklama, durum = 'acik', olusturulma = now()`;
  return NextResponse.json({ tamam: true });
}
