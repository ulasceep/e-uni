import { NextResponse } from "next/server";
import { z } from "zod";
import { dersGetir } from "@/lib/depo";
import { tarzKaydet } from "@/lib/hocaTarzi";
import { EN_FAZLA_SORU } from "@/lib/sinav";
import { bolumErisimi, oturumGetir } from "@/lib/uyelik";

const Adet = z.number().int().min(0).max(EN_FAZLA_SORU);
const Istek = z.object({ dersId: z.string().min(1).max(120), coktan: Adet, dy: Adet, klasik: Adet, agirlikli: z.array(z.number().int().min(1).max(14)).max(14) })
  .refine((t) => t.coktan + t.dy + t.klasik >= 1 && t.coktan + t.dy + t.klasik <= EN_FAZLA_SORU);

/** Öğrencinin girdiği, hocasının sınav düzeni (yalnızca sayılar) */
export async function PUT(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: `Toplam soru sayısı 1 ile ${EN_FAZLA_SORU} arasında olmalı.` }, { status: 400 });
  const { dersId, ...tarz } = s.data;
  const ders = await dersGetir(dersId);
  if (!ders || !bolumErisimi({ ...o, profil: o.profil }, ders.bolumId)) return NextResponse.json({ hata: "Bu derse erişimin yok." }, { status: 403 });
  try {
    await tarzKaydet(o.kullaniciId, dersId, { ...tarz, agirlikli: [...new Set(tarz.agirlikli)] });
  } catch (e) {
    console.error("Sınav tarzı kaydedilemedi:", e);
    return NextResponse.json({ hata: "Şu an kaydedilemiyor, biraz sonra tekrar dene." }, { status: 503 });
  }
  return NextResponse.json({ tamam: true });
}
