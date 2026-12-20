import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { paketKaydet } from "@/lib/paketler";

const Paket = z.object({
  id: z.string().trim().regex(/^[a-z0-9-]{2,40}$/, "id"),
  ad: z.string().trim().min(2).max(60),
  aciklama: z.string().trim().max(200),
  fiyatTL: z.number().positive().max(1_000_000),
  gun: z.number().int().min(1).max(1000),
  aktif: z.boolean(),
  oneCikan: z.boolean(),
  sira: z.number().int().min(0).max(999),
});

async function kaydet(req: Request, yeni: boolean) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 403 });
  const s = Paket.safeParse(await req.json().catch(() => null));
  if (!s.success) {
    const alan = s.error.issues[0]?.path[0];
    const m: Record<string, string> = { id: "Kimlik küçük harf, rakam ve tire içermeli (ör. yaz-okulu).", ad: "Paket adı 2-60 karakter olmalı.", fiyatTL: "Geçerli bir fiyat gir.", gun: "Süre 1-1000 gün olmalı." };
    return NextResponse.json({ hata: m[String(alan)] ?? "Formu kontrol et." }, { status: 400 });
  }
  const { fiyatTL, ...p } = s.data;
  try {
    await paketKaydet({ ...p, fiyatKurus: Math.round(fiyatTL * 100) }, yeni);
    await yonetimKaydi(yonetici, yeni ? "paket-ekle" : "paket-guncelle", p.id, { ad: p.ad, fiyatTL, gun: p.gun, aktif: p.aktif });
  } catch (e) {
    return NextResponse.json({ hata: (e as Error).message }, { status: 409 });
  }
  return NextResponse.json({ tamam: true });
}

export const POST = (req: Request) => kaydet(req, true);
export const PUT = (req: Request) => kaydet(req, false);
