import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { icerikKimligi, mufredatGetir } from "@/lib/depo";
import { dersHaftaErisimi } from "@/lib/dersErisimi";
import { COK_DENEME, hizSinirlari } from "@/lib/hizSiniri";
import { oturumGetir } from "@/lib/uyelik";

const Istek = z.object({ dersId: z.string().min(1).max(120), hafta: z.number().int().min(1).max(14), adim: z.string().min(3).max(300) });
const hata = (mesaj: string, status: number) => NextResponse.json({ hata: mesaj }, { status });

/** Canlı Tahta'da "Takıldım": hangi adımın zorladığı yönetimde sayılır (öğrenci başına adım bir kez) */
export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return hata("Giriş yapmalısın.", 401);
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return hata("Geçersiz istek.", 400);
  if (!(await hizSinirlari([["takildim", o.kullaniciId, 120, 3600]]))) return hata(COK_DENEME, 429);
  const { dersId, hafta, adim } = s.data;
  if (!(await dersHaftaErisimi(o, dersId, hafta))) return hata("Bu derse erişimin yok.", 403);
  // Yalnızca notta gerçekten yazan adım kaydedilir
  const not = (await mufredatGetir(dersId))?.haftalar.find((h) => h.hafta === hafta)?.not;
  if (!not?.includes(adim)) return hata("Adım bulunamadı.", 404);
  await sql()`insert into adim_takilmalari (kullanici_id, icerik_id, hafta, adim) values (${o.kullaniciId}, ${icerikKimligi(dersId)}, ${hafta}, ${adim}) on conflict do nothing`
    .catch((e) => console.error("Takıldım kaydı yazılamadı:", e instanceof Error ? e.message : e));
  return NextResponse.json({ tamam: true });
}
