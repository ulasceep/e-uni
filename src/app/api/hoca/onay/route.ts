import { NextResponse } from "next/server";
import { z } from "zod";
import { hocaGetir } from "@/lib/canliDers";
import { dersGetir, mufredatGetir } from "@/lib/depo";
import { duzeltmeIste, haftaOnayla } from "@/lib/haftaOnayi";
import { oturumGetir } from "@/lib/uyelik";

const Ortak = { dersId: z.string().min(1).max(120), hafta: z.number().int().min(1).max(14) };
const Istek = z.discriminatedUnion("islem", [
  z.object({ ...Ortak, islem: z.literal("onay"), adGoster: z.boolean() }),
  z.object({ ...Ortak, islem: z.literal("duzeltme"), aciklama: z.string().trim().min(10).max(2000) }),
]);

/** Onaylı hoca kendi bölümündeki bir haftanın notunu onaylar ya da düzeltme ister */
export async function POST(req: Request) {
  const o = await oturumGetir();
  const hoca = o?.profil ? await hocaGetir(o.kullaniciId) : null;
  if (hoca?.durum !== "onayli") return NextResponse.json({ hata: "Bunun için onaylı hoca olmalısın." }, { status: 403 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Düzeltmeyi en az 10 karakterle açıkla." }, { status: 400 });
  const ders = await dersGetir(s.data.dersId);
  if (!ders || ders.bolumId !== hoca.bolumId) return NextResponse.json({ hata: "Bu ders senin bölümünün listesinde yok." }, { status: 400 });
  const hafta = (await mufredatGetir(ders.id))?.haftalar.find((h) => h.hafta === s.data.hafta);
  if (!hafta?.not) return NextResponse.json({ hata: "Bu haftanın notu henüz hazır değil." }, { status: 404 });
  try {
    if (s.data.islem === "onay") await haftaOnayla(hoca.kullaniciId, ders.id, hafta.hafta, hafta.not, s.data.adGoster);
    else await duzeltmeIste({ id: hoca.kullaniciId, ad: `${hoca.unvan} ${hoca.ad} ${hoca.soyad}`, eposta: hoca.eposta }, ders.id, `${ders.ad}, ${hafta.hafta}. hafta (hoca düzeltmesi)`, hafta.hafta, s.data.aciklama);
  } catch (e) {
    console.error("Hafta onayı kaydedilemedi:", e);
    return NextResponse.json({ hata: "Şu an kaydedilemiyor, biraz sonra tekrar dene." }, { status: 503 });
  }
  return NextResponse.json({ tamam: true });
}
