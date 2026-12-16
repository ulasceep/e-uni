import { NextResponse } from "next/server";
import { z } from "zod";
import { oturumGetir } from "@/lib/uyelik";
import { icerikKimligi, sorulariGetir } from "@/lib/depo";
import { dersHaftaErisimi } from "@/lib/dersErisimi";
import { defteriGuncelle } from "@/lib/yanlisDefteri";
import { COK_DENEME, hizSiniri } from "@/lib/hizSiniri";

const Istek = z.object({ dersId: z.string().regex(/^[a-z0-9-]+$/).max(120), cevaplar: z.array(z.object({ soruId: z.string().min(1).max(200), secim: z.number().int().min(0).max(4) })).min(1).max(5) });

/** Not sonundaki "Anladın mı?" kontrolü: cevapları yanlış defterine işler (yanlışlar deftere girer) */
export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  if (!(await hizSiniri("not-kontrol", o.kullaniciId, 60, 3600))) return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
  // Sorular ortak içerik kimliğiyle saklanır; erişim ve defter kaydı sayfanın katalog ders kimliğiyle yapılır (sınavlardaki gibi)
  const { dersId } = s.data;
  const icerik = icerikKimligi(dersId);
  const sorular = (await sorulariGetir(s.data.cevaplar.map((c) => c.soruId))).filter((q) => q.tip !== "klasik" && q.dersId === icerik);
  const izinli = [];
  for (const q of sorular) if (await dersHaftaErisimi(o, dersId, q.hafta)) izinli.push({ ...q, dersId });
  const secim = new Map(s.data.cevaplar.map((c) => [c.soruId, c.secim]));
  const sonuclar = izinli.map((q) => {
    const dogruMu = secim.get(q.id) === q.dogru;
    return { soruId: q.id, dogruMu, puan: dogruMu ? 10 : 0 };
  });
  await defteriGuncelle(o.kullaniciId, sonuclar, izinli);
  return NextResponse.json({ tamam: true, yanlis: sonuclar.filter((r) => !r.dogruMu).length });
}
