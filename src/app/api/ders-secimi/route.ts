import { NextResponse } from "next/server";
import { z } from "zod";
import { DONEMLIK_DERS_SINIRI, oturumGetir } from "@/lib/uyelik";
import { bolumDersleri, mufredatliDersIdleri } from "@/lib/depo";
import { sql } from "@/lib/db";
import { paketDersleriKilitli, secimKaydi } from "@/lib/dersErisimi";

const Istek = z.object({ dersler: z.array(z.string().regex(/^[a-z0-9-]+$/)).max(200) });

/**
 * Öğrenci "Derslerim" listesini kaydeder. Yalnızca kendi bölümünün kataloğundaki dersler kabul edilir.
 * Dönemlik/yaz okulu üyeliğinde paketin ders sınırı kadar (8 / 4) ders seçilir ve kayıt o üyeliğe kilitlenir: seçilen dersler
 * üyelik bitene kadar değiştirilemez. Pakete yalnızca içeriği hazır dersler eklenebilir; sınır dolmadıysa boş kalan yerlere
 * sonradan (ders hazırlandıkça) ekleme yapılabilir.
 */
export async function POST(req: Request) {
  const o = await oturumGetir();
  if (!o?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: "Geçersiz istek." }, { status: 400 });
  const katalog = new Set((await bolumDersleri(o.profil.bolumId)).map((d) => d.id));
  const dersler = [...new Set(s.data.dersler)].filter((id) => katalog.has(id));

  const donemlik = o.uyelik.kapsam === "secili" && o.profil.rol !== "admin";
  const sinir = o.uyelik.dersSiniri ?? DONEMLIK_DERS_SINIRI;
  if (donemlik) {
    const mevcut = (await paketDersleriKilitli(o)) ? ((await secimKaydi(o.kullaniciId))?.dersler ?? []) : [];
    if (mevcut.length) {
      if (mevcut.length >= sinir) return NextResponse.json({ hata: "Paketinin tüm ders hakkını kullandın; seçilen dersler paket süresi bitene kadar değiştirilemez." }, { status: 409 });
      if (!mevcut.every((id) => dersler.includes(id))) {
        return NextResponse.json({ hata: "Seçtiğin dersler değiştirilemez; yalnızca boş kalan yerlere ders ekleyebilirsin." }, { status: 409 });
      }
    }
    const hazir = await mufredatliDersIdleri();
    if (dersler.some((id) => !mevcut.includes(id) && !hazir.has(id))) {
      return NextResponse.json({ hata: "İçeriği henüz hazır olmayan dersler pakete eklenemez." }, { status: 400 });
    }
    if (dersler.length === 0 || dersler.length > sinir) {
      return NextResponse.json({ hata: `Paketinde 1 ile ${sinir} arasında ders seçebilirsin.` }, { status: 400 });
    }
  }
  const kilit = donemlik ? o.uyelik.aktifId : null;
  await sql()`
    insert into ders_secimleri (kullanici_id, dersler, kilit_uyelik) values (${o.kullaniciId}, ${dersler}::text[], ${kilit})
    on conflict (kullanici_id) do update set dersler = excluded.dersler, kilit_uyelik = excluded.kilit_uyelik, guncelleme = now()`;
  return NextResponse.json({ tamam: true, sayi: dersler.length, kilitli: Boolean(kilit) });
}
