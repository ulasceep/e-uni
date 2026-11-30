import { NextResponse } from "next/server";
import { z } from "zod";
import { DONEMLIK_DERS_SINIRI, oturumGetir } from "@/lib/uyelik";
import { bolumDersleri } from "@/lib/depo";
import { sql } from "@/lib/db";
import { paketDersleriKilitli } from "@/lib/dersErisimi";

const Istek = z.object({ dersler: z.array(z.string().regex(/^[a-z0-9-]+$/)).max(200) });

/**
 * Öğrenci "Derslerim" listesini kaydeder. Yalnızca kendi bölümünün kataloğundaki dersler kabul edilir.
 * Dönemlik üyelikte en fazla 8 ders seçilir ve kayıt o üyeliğe kilitlenir: üyelik bitene kadar değiştirilemez.
 */
export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  const katalog = new Set((await bolumDersleri(o.profil.bolumId)).map((d) => d.id));
  const dersler = [...new Set(s.data.dersler)].filter((id) => katalog.has(id));

  const donemlik = o.uyelik.kapsam === "secili" && o.profil.rol !== "admin";
  if (donemlik) {
    if (await paketDersleriKilitli(o)) {
      return NextResponse.json({ hata: "Dönemlik paketinin dersleri seçildi; paket süresi bitene kadar değiştirilemez." }, { status: 409 });
    }
    if (dersler.length === 0 || dersler.length > DONEMLIK_DERS_SINIRI) {
      return NextResponse.json({ hata: `Dönemlik pakette 1 ile ${DONEMLIK_DERS_SINIRI} arasında ders seçebilirsin.` }, { status: 400 });
    }
  }
  const kilit = donemlik ? o.uyelik.aktifId : null;
  await sql()`
    insert into ders_secimleri (kullanici_id, dersler, kilit_uyelik) values (${o.kullaniciId}, ${dersler}::text[], ${kilit})
    on conflict (kullanici_id) do update set dersler = excluded.dersler, kilit_uyelik = excluded.kilit_uyelik, guncelleme = now()`;
  return NextResponse.json({ tamam: true, sayi: dersler.length, kilitli: Boolean(kilit) });
}
