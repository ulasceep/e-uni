import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { dersGetir } from "@/lib/depo";
import { bolumErisimi, erisimVarMi, oturumGetir } from "@/lib/uyelik";

// Öğrencinin bir haftanın konusuna baktığını kaydeder (asistan analizinde kullanılır)
const Istek = z.object({ dersId: z.string().min(1).max(120), hafta: z.number().int().min(1).max(14), tur: z.enum(["mufredat", "not"]) });

export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil || !erisimVarMi(o)) return new NextResponse(null, { status: 204 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz." }, { status: 400 });
  const ders = await dersGetir(s.data.dersId);
  if (!ders || !bolumErisimi({ ...o, profil: o.profil }, ders.bolumId)) return new NextResponse(null, { status: 204 });
  await sql()`
    insert into konu_goruntulemeler (kullanici_id, ders_id, hafta, tur) values (${o.kullaniciId}, ${ders.id}, ${s.data.hafta}, ${s.data.tur})
    on conflict (kullanici_id, ders_id, hafta, tur) do update set sayi = konu_goruntulemeler.sayi + 1, son = now()
    where konu_goruntulemeler.son < now() - interval '2 minutes'`;
  return new NextResponse(null, { status: 204 });
}
