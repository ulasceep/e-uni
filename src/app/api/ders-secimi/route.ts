import { NextResponse } from "next/server";
import { z } from "zod";
import { oturumGetir } from "@/lib/uyelik";
import { bolumDersleri } from "@/lib/depo";
import { sql } from "@/lib/db";

const Istek = z.object({ dersler: z.array(z.string().regex(/^[a-z0-9-]+$/)).max(200) });

/** Öğrenci "Derslerim" listesini kaydeder. Yalnızca kendi bölümünün kataloğundaki dersler kabul edilir. */
export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  const katalog = new Set((await bolumDersleri(o.profil.bolumId)).map((d) => d.id));
  const dersler = [...new Set(s.data.dersler)].filter((id) => katalog.has(id));
  await sql()`
    insert into ders_secimleri (kullanici_id, dersler) values (${o.kullaniciId}, ${dersler}::text[])
    on conflict (kullanici_id) do update set dersler = excluded.dersler, guncelleme = now()`;
  return NextResponse.json({ tamam: true, sayi: dersler.length });
}
