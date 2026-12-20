import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { canliFiyatKaydet, dersIptal, hocaKarar, hocaOdemeIsaretle, iadeIsaretle } from "@/lib/canliDers";
import { tlYaz } from "@/lib/uyelik";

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
  z.object({ islem: z.literal("hocaOdeme"), hocaId: z.string().uuid(), ay: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/), aciklama: z.string().trim().max(200) }),
]);

/** Yönetici canlı ders fiyatını belirler, hoca başvurularını onaylar/reddeder ya da hocayı durdurur, tek bir dersi iptal eder, iade ve hoca ödemesi işaretler */
export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Formu kontrol et." }, { status: 400 });
  const d = s.data;
  if (d.islem === "fiyat") {
    await canliFiyatKaydet(Math.round(d.tl * 100));
    await yonetimKaydi(yonetici, "canli-fiyat", null, { tl: d.tl });
    return NextResponse.json({ tamam: true });
  }
  if (d.islem === "iade") {
    if (!(await iadeIsaretle(d.siparisNo))) return NextResponse.json({ hata: "Ödeme bulunamadı ya da zaten işaretli (Güncelleme 23 kurulu olmalı)." }, { status: 400 });
    await yonetimKaydi(yonetici, "iade", d.siparisNo);
    return NextResponse.json({ tamam: true });
  }
  if (d.islem === "dersIptal") {
    if (!(await dersIptal(d.id, null))) return NextResponse.json({ hata: "Ders bulunamadı ya da başlamış." }, { status: 400 });
    await yonetimKaydi(yonetici, "canli-ders-iptal", d.id);
    return NextResponse.json({ tamam: true });
  }
  if (d.islem === "hocaOdeme") {
    const tutar = await hocaOdemeIsaretle(yonetici.kullaniciId, d.hocaId, d.ay, d.aciklama);
    if (tutar === null) return NextResponse.json({ hata: "Bu ay için ödenecek tutar yok (ya da Güncelleme 24 kurulmadı)." }, { status: 400 });
    await yonetimKaydi(yonetici, "hoca-odeme", d.hocaId, { ay: d.ay, tutar: tlYaz(tutar), aciklama: d.aciklama });
    return NextResponse.json({ tamam: true, tutarKurus: tutar });
  }
  if (!(await hocaKarar(d.kullaniciId, d.durum, d.not || null))) return NextResponse.json({ hata: "Başvuru bulunamadı." }, { status: 404 });
  await yonetimKaydi(yonetici, "hoca-karar", d.kullaniciId, { durum: d.durum, not: d.not });
  return NextResponse.json({ tamam: true });
}
