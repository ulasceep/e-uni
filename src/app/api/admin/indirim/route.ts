import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { sql } from "@/lib/db";
import { kodDuzelt } from "@/lib/indirim";
import { DAVET_ETIKETI } from "@/lib/davet";

const Istek = z.discriminatedUnion("islem", [
  z.object({
    islem: z.literal("ekle"),
    kod: z.string().transform(kodDuzelt).pipe(z.string().regex(/^[A-Z0-9-]{3,30}$/, "kod")),
    tur: z.enum(["oran", "tutar"]),
    deger: z.number().positive(),
    paketler: z.array(z.string().min(1).max(40)).max(20),
    sonTarih: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(),
    kullanimSiniri: z.number().int().positive().nullable(),
    aciklama: z.string().trim().max(200),
  }),
  z.object({ islem: z.literal("durum"), kod: z.string().min(1).max(30), aktif: z.boolean() }),
]);

/** Yönetici indirim kodu ekler ya da açıp kapatır (kullanılmış kod silinmez, kapatılır) */
export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: s.error.issues[0]?.path.includes("kod") ? "Kod 3-30 karakter olmalı; yalnızca harf, rakam ve tire." : "Formu kontrol et." }, { status: 400 });
  const d = s.data;
  const db = sql();
  if (d.islem === "durum") {
    await db`update indirim_kodlari set aktif = ${d.aktif} where kod = ${d.kod}`;
    await yonetimKaydi(yonetici, "indirim-durum", d.kod, { aktif: d.aktif });
    return NextResponse.json({ tamam: true });
  }
  if (d.kod === DAVET_ETIKETI) return NextResponse.json({ hata: "Bu ad arkadaş davetleri için ayrıldı, başka bir kod yaz." }, { status: 400 });
  if (d.tur === "oran" && (!Number.isInteger(d.deger) || d.deger > 90)) return NextResponse.json({ hata: "İndirim oranı 1 ile 90 arasında tam sayı olmalı." }, { status: 400 });
  const oran = d.tur === "oran" ? d.deger : null;
  const tutarKurus = d.tur === "tutar" ? Math.round(d.deger * 100) : null;
  // Son gün dahil: o günün sonuna (Türkiye saati) kadar geçerli
  const sonTarih = d.sonTarih ? new Date(`${d.sonTarih}T23:59:59+03:00`) : null;
  const eklendi = await db`
    insert into indirim_kodlari (kod, oran, tutar_kurus, paketler, son_tarih, kullanim_siniri, aciklama)
    values (${d.kod}, ${oran}, ${tutarKurus}, ${d.paketler.length ? d.paketler : null}, ${sonTarih}, ${d.kullanimSiniri}, ${d.aciklama || null})
    on conflict (kod) do nothing returning kod`;
  if (!eklendi.length) return NextResponse.json({ hata: "Bu kod zaten var." }, { status: 409 });
  await yonetimKaydi(yonetici, "indirim-ekle", d.kod, { tur: d.tur, deger: d.deger });
  return NextResponse.json({ tamam: true });
}
