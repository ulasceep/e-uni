import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { yonetimKaydi } from "@/lib/yonetimKaydi";
import { sql } from "@/lib/db";
import { paketGetir } from "@/lib/paketler";
import { siparisNoUret } from "@/lib/paytr";

// Havale/EFT gibi manuel ödemeler için admin üyelik tanımlar
const Istek = z.object({
  kullaniciId: z.string().uuid().optional(),
  eposta: z.string().trim().toLowerCase().email().optional(),
  paket: z.string().min(1),
});

export async function POST(req: Request) {
  const yonetici = await adminDogrula();
  if (!yonetici) return NextResponse.json({ hata: "Yetkisiz." }, { status: 403 });
  const sonuc = Istek.safeParse(await req.json().catch(() => null));
  if (!sonuc.success || (!sonuc.data.kullaniciId && !sonuc.data.eposta)) return NextResponse.json({ hata: "Öğrenci ve paket gerekli." }, { status: 400 });
  const { kullaniciId, eposta, paket } = sonuc.data;
  const p = await paketGetir(paket);
  if (!p) return NextResponse.json({ hata: "Paket bulunamadı." }, { status: 404 });
  const db = sql();
  const [k] = kullaniciId
    ? await db<{ id: string }[]>`select id from profiller where id = ${kullaniciId}`
    : await db<{ id: string }[]>`select u.id from auth.users u join profiller p on p.id = u.id where lower(u.email) = ${eposta!}`;
  if (!k) return NextResponse.json({ hata: "Öğrenci bulunamadı." }, { status: 404 });
  const oid = siparisNoUret();
  await db.begin(async (tx) => {
    await tx`insert into odemeler (merchant_oid, kullanici_id, plan, paket_ad, gun, tutar_kurus, saglayici)
             values (${oid}, ${k.id}, ${p.id}, ${p.ad}, ${p.gun}, ${p.fiyatKurus}, 'manuel')`;
    await tx`select odeme_onayla(${oid}, ${tx.json({ manuel: true })})`;
    // Sonuçlanmamış PayTR siparişi kapanır; onayı sonradan gelirse ikinci üyelik açılmaz, yöneticiye haber gider
    await tx`update odemeler set durum = 'basarisiz', tamamlanma = now(), ham_bildirim = ${tx.json({ elle_acildi: oid })}
             where kullanici_id = ${k.id} and plan = ${p.id} and durum = 'bekliyor' and saglayici = 'paytr'`;
  });
  const [{ bitis }] = await db<{ bitis: Date }[]>`select bitis from uyelikler where odeme_oid = ${oid}`;
  await yonetimKaydi(yonetici, "uyelik-tanimla", k.id, { paket: p.id, siparisNo: oid });
  return NextResponse.json({ tamam: true, bitis: bitis.toISOString() });
}
