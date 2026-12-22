import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { katalogBolumleri, universiteler } from "@/lib/katalog";
import { COK_DENEME, hizSiniri, istemciIp } from "@/lib/hizSiniri";

const UNI = new Set(universiteler.map((u) => u.ad));
const BOLUM = new Set(katalogBolumleri.map((b) => b.id));

const Istek = z.object({
  eposta: z.string().trim().toLowerCase().email("Geçerli bir e-posta yaz.").max(200),
  universite: z.string().refine((u) => UNI.has(u), "Üniversiteni listeden seç."),
  bolum: z.string().refine((b) => BOLUM.has(b), "Bölümünü listeden seç."),
  izin: z.literal(true, { message: "E-posta izni gerekli." }),
  pilot: z.boolean().default(false),
});

/** "Çok yakında" sayfasındaki bekleme listesine kayıt (site kapalıyken de açık; IP başına sınırlı) */
export async function POST(req: Request) {
  if (!(await hizSiniri("bekleme", istemciIp(req), 5, 3600))) return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
  const s = Istek.safeParse(await req.json().catch(() => null));
  if (!s.success) return NextResponse.json({ hata: s.error.issues[0]?.message ?? "Geçersiz istek." }, { status: 400 });
  try {
    await sql()`
      insert into bekleme_listesi (eposta, universite, bolum) values (${s.data.eposta}, ${s.data.universite}, ${s.data.bolum})
      on conflict (eposta) do update set universite = excluded.universite, bolum = excluded.bolum`;
    // Güncelleme 25 kurulmadıysa deneme isteği yazılamaz ama listeye katılım bozulmaz
    if (s.data.pilot) await sql()`update bekleme_listesi set pilot = true where eposta = ${s.data.eposta}`.catch((e) => console.error("Bekleme pilot:", e));
  } catch (e) {
    console.error("Bekleme listesi:", e);
    return NextResponse.json({ hata: "Şu an kaydedilemedi, biraz sonra tekrar dene." }, { status: 500 });
  }
  return NextResponse.json({ tamam: true });
}
