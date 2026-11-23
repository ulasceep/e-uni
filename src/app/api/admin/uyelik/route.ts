import { NextResponse } from "next/server";
import { z } from "zod";
import { adminDogrula } from "@/lib/admin";
import { sql } from "@/lib/db";
import { siparisNoUret } from "@/lib/paytr";
import { PLANLAR } from "@/lib/uyelik";

// Havale/EFT gibi manuel ödemeler için admin üyelik tanımlar
const Istek = z.object({ eposta: z.string().trim().toLowerCase().email(), plan: z.enum(["donem", "yil"]) });

export async function POST(req: Request) {
  if (!(await adminDogrula())) return NextResponse.json({ hata: "Yetkisiz." }, { status: 403 });
  const sonuc = Istek.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "E-posta ve plan gerekli." }, { status: 400 });
  const { eposta, plan } = sonuc.data;
  const db = sql();
  const [k] = await db<{ id: string }[]>`select u.id from auth.users u join profiller p on p.id = u.id where lower(u.email) = ${eposta}`;
  if (!k) return NextResponse.json({ hata: "Bu e-postayla kayıtlı öğrenci bulunamadı." }, { status: 404 });
  const oid = siparisNoUret();
  await db.begin(async (tx) => {
    await tx`insert into odemeler (merchant_oid, kullanici_id, plan, tutar_kurus, saglayici) values (${oid}, ${k.id}, ${plan}, ${PLANLAR[plan].fiyatKurus}, 'manuel')`;
    await tx`select odeme_onayla(${oid}, ${tx.json({ manuel: true })}, ${PLANLAR[plan].gun})`;
  });
  const [{ bitis }] = await db<{ bitis: Date }[]>`select max(bitis) as bitis from uyelikler where kullanici_id = ${k.id}`;
  return NextResponse.json({ tamam: true, bitis: bitis.toISOString() });
}
