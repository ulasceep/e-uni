import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { oturumGetir } from "@/lib/uyelik";
import { bolumGetir } from "@/lib/depo";
import { enFazlaSinif } from "@/lib/sinif";

// Okul bilgileri kayıttan sonra kilitlidir: üniversite ve bölüm değiştirilemez, sınıf yalnızca ileri alınabilir.
// (Veritabanında da aynı kural uygulanır; yanlış kayıtları yönetici düzeltir.)
const Istek = z.object({ sinif: z.number().int().min(1).max(6), universite: z.string().optional() });

export async function PATCH(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Sınıfı kontrol et." }, { status: 400 });
  if (s.data.universite !== undefined && s.data.universite !== o.profil.universite) {
    return NextResponse.json({ hata: "Üniversite kayıttan sonra değiştirilemez. Hata varsa destek ile iletişime geç." }, { status: 403 });
  }
  const enFazla = enFazlaSinif(await bolumGetir(o.profil.bolumId));
  if (s.data.sinif > enFazla) return NextResponse.json({ hata: `Bu programda sınıf en fazla ${enFazla} olabilir.` }, { status: 400 });
  if (s.data.sinif < o.profil.sinif) return NextResponse.json({ hata: "Sınıf geri alınamaz." }, { status: 400 });
  await sql()`update profiller set sinif = ${s.data.sinif} where id = ${o.kullaniciId}`;
  return NextResponse.json({ tamam: true });
}
