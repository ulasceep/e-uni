import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { oturumGetir } from "@/lib/uyelik";
import { bolumGetir } from "@/lib/depo";
import { istekKaydet, listedeMi, universiteSorunu } from "@/lib/katalogIstek";

const Istek = z.object({ universite: z.string().trim().min(2).max(120), sinif: z.number().int().min(1).max(4), universiteOzel: z.boolean().default(false) });

export async function PATCH(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Üniversite ve sınıfı kontrol et." }, { status: 400 });
  // Daha önce "listede yok" ile yazılmış ad değişmeden kalabilir
  const ayni = s.data.universite === o.profil.universite;
  const sorun = ayni ? null : universiteSorunu(s.data.universite, s.data.universiteOzel);
  if (sorun) return NextResponse.json({ hata: sorun }, { status: 400 });
  if ((await bolumGetir(o.profil.bolumId))?.duzey === "onlisans" && s.data.sinif > 2) return NextResponse.json({ hata: "Önlisans programlarında sınıf 1 veya 2 olabilir." }, { status: 400 });
  await sql()`update profiller set universite = ${s.data.universite}, sinif = ${s.data.sinif} where id = ${o.kullaniciId}`;
  if (!ayni && !listedeMi(s.data.universite)) await istekKaydet(sql(), o.kullaniciId, { tur: "universite", ad: s.data.universite }).catch((e) => console.error("katalog isteği:", e));
  return NextResponse.json({ tamam: true });
}
