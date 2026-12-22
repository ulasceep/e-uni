import { hizSiniri } from "@/lib/hizSiniri";
import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { dersGetir, sinavKaydet, sonSinavSayisi } from "@/lib/depo";
import { EN_FAZLA_SORU, SinavHatasi, SORU_SAYILARI, SURELER, TIPLER, ZORLUKLAR, sinavOlustur } from "@/lib/sinav";
import { GUNLUK_UCRETSIZ_SINAV, UCRETSIZ_HAFTA, adminMi, bolumErisimi, oturumGetir } from "@/lib/uyelik";
import { dersErisimi } from "@/lib/dersErisimi";

export const maxDuration = 300;

const Adet = z.number().int().min(0).max(EN_FAZLA_SORU);
const Istek = z.object({
  dersId: z.string().min(1),
  haftalar: z.array(z.number().int().min(1).max(14)).min(1).max(14),
  zorluk: z.enum(ZORLUKLAR),
  sayi: z.number().int().refine((n) => (SORU_SAYILARI as readonly number[]).includes(n)),
  sureDk: z.number().int().refine((n) => (SURELER as readonly number[]).includes(n)),
  tipler: z.array(z.enum(TIPLER)).min(1),
  tarz: z.object({ dagilim: z.object({ coktan: Adet, dy: Adet, klasik: Adet }), agirlikli: z.array(z.number().int().min(1).max(14)).max(14) }).optional(),
});

export async function POST(req: Request) {
  const oturum = await oturumGetir();
  if (!oturum?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const sonuc = Istek.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) return NextResponse.json({ hata: "Sınav ayarları geçersiz." }, { status: 400 });

  const { tarz } = sonuc.data;
  const tarzSayisi = tarz ? tarz.dagilim.coktan + tarz.dagilim.dy + tarz.dagilim.klasik : null;
  if (tarzSayisi !== null && (tarzSayisi < 1 || tarzSayisi > EN_FAZLA_SORU)) return NextResponse.json({ hata: `Toplam soru sayısı 1 ile ${EN_FAZLA_SORU} arasında olmalı.` }, { status: 400 });

  const ders = await dersGetir(sonuc.data.dersId);
  if (!ders || !bolumErisimi({ ...oturum, profil: oturum.profil }, ders.bolumId)) {
    return NextResponse.json({ hata: "Bu derse erişimin yok." }, { status: 403 });
  }
  // Ücretsiz deneme (üyeliği olmayan ya da ders dönemlik paketinde değilse): öğrenci yalnızca deneme haftasından, günde sınırlı sayıda sınav oluşturur
  const ucretsiz = !(await dersErisimi(oturum, ders.id));
  if (ucretsiz) {
    if (sonuc.data.haftalar.some((h) => h !== UCRETSIZ_HAFTA)) {
      return NextResponse.json({ hata: `Ücretsiz denemede yalnızca ${UCRETSIZ_HAFTA}. haftadan sınav oluşturabilirsin. Tüm haftalar için üyelik gerekiyor.` }, { status: 402 });
    }
    // Sayaç atomik artar: aynı anda gönderilen isteklerle sınır aşılamaz
    if ((await sonSinavSayisi(oturum.kullaniciId, 24 * 60)) >= GUNLUK_UCRETSIZ_SINAV || !(await hizSiniri("ucretsiz-sinav", oturum.kullaniciId, GUNLUK_UCRETSIZ_SINAV, 86400))) {
      return NextResponse.json({ hata: `Ücretsiz denemede günde ${GUNLUK_UCRETSIZ_SINAV} sınav oluşturabilirsin. Sınırsız sınav için üyelik al.` }, { status: 402 });
    }
  }

  if (!adminMi(oturum) && (await sonSinavSayisi(oturum.kullaniciId, 10)) >= 8) {
    return NextResponse.json({ hata: "Çok fazla sınav oluşturdun, birkaç dakika sonra tekrar dene." }, { status: 429 });
  }

  try {
    const sinav = await sinavOlustur({ ...sonuc.data, sayi: tarzSayisi ?? sonuc.data.sayi, kullaniciId: oturum.kullaniciId, aiKullan: !ucretsiz });
    await sinavKaydet(sinav);
    return NextResponse.json({ id: sinav.id });
  } catch (e) {
    if (e instanceof SinavHatasi) return NextResponse.json({ hata: e.message }, { status: 422 });
    if (e instanceof Anthropic.APIError) return NextResponse.json({ hata: "AI servisi şu an yanıt vermiyor, tekrar deneyin." }, { status: 502 });
    console.error(e);
    return NextResponse.json({ hata: "Sınav oluşturulamadı." }, { status: 500 });
  }
}
