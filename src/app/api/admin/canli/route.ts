import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { canliFiyatKaydet, dersIptal, hocaKarar, iadeIsaretle } from "@/lib/canliDers";

const Istek = z.discriminatedUnion("islem", [
  z.object({ islem: z.literal("fiyat"), tl: z.number().min(1).max(100_000) }),
  z.object({
    islem: z.literal("karar"),
    kullaniciId: z.string().uuid(),
    durum: z.enum(["onayli", "reddedildi", "durduruldu"]),
    not: z.string().trim().max(500).nullable(),
  }),
  z.object({ islem: z.literal("dersIptal"), id: z.string().uuid() }),
  z.object({ islem: z.literal("iade"), siparisNo: z.string().min(1).max(64) }),
]);

/** Yönetici canlı ders fiyatını belirler, hoca başvurularını onaylar/reddeder ya da hocayı durdurur, tek bir dersi iptal eder */
export async function POST(req: Request) {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Formu kontrol et." }, { status: 400 });
  const d = s.data;
  if (d.islem === "fiyat") {
    await canliFiyatKaydet(Math.round(d.tl * 100));
    return NextResponse.json({ tamam: true });
  }
  if (d.islem === "iade") {
    if (!(await iadeIsaretle(d.siparisNo))) return NextResponse.json({ hata: "Ödeme bulunamadı ya da zaten işaretli (Güncelleme 23 kurulu olmalı)." }, { status: 400 });
    return NextResponse.json({ tamam: true });
  }
  if (d.islem === "dersIptal") {
    if (!(await dersIptal(d.id, null))) return NextResponse.json({ hata: "Ders bulunamadı ya da başlamış." }, { status: 400 });
    return NextResponse.json({ tamam: true });
  }
  if (!(await hocaKarar(d.kullaniciId, d.durum, d.not || null))) return NextResponse.json({ hata: "Başvuru bulunamadı." }, { status: 404 });
  return NextResponse.json({ tamam: true });
}
