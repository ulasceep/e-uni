import { NextResponse } from "next/server";
import { z } from "zod";
import { oturumGetir } from "@/lib/uyelik";
import { paketGetir, satista } from "@/lib/paketler";
import { indirimHesapla } from "@/lib/indirim";
import { COK_DENEME, hizSiniri } from "@/lib/hizSiniri";

const Istek = z.object({ plan: z.string().min(1).max(40), kod: z.string().trim().min(1).max(40) });

/** Ödeme ekranında indirim kodunu önizler (asıl indirim ödeme başlatılırken sunucuda yeniden hesaplanır) */
export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "İndirim kodunu yaz." }, { status: 400 });
  if (!(await hizSiniri("indirim-kodu", o.kullaniciId, 20, 3600))) return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
  const p = await paketGetir(s.data.plan);
  if (!p || !satista(p)) return NextResponse.json({ hata: "Bu paket artık satışta değil." }, { status: 400 });
  const r = await indirimHesapla(s.data.kod, p, o.kullaniciId).catch(() => ({ hata: "İndirim kodları şu an kullanılamıyor." }));
  if ("hata" in r) return NextResponse.json({ hata: r.hata }, { status: 400 });
  return NextResponse.json({ kod: r.kod, indirimKurus: r.indirimKurus, odenecekKurus: p.fiyatKurus - r.indirimKurus });
}
