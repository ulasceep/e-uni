import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { PaytrHatasi, iframeTokenAl, siparisNoUret } from "@/lib/paytr";
import { paketGetir, satista } from "@/lib/paketler";
import { oturumGetir } from "@/lib/uyelik";
import { satisAcikMi, SATIS_KAPALI_MESAJI } from "@/lib/satis";

const Istek = z.object({
  plan: z.string().min(1).max(40),
  telefon: z.string().trim().regex(/^(\+?90|0)?5\d{9}$/, "telefon"),
  adres: z.string().trim().min(10).max(300),
  sozlesme: z.literal(true),
});

export async function POST(req: Request) {
  const oturum = await oturumGetir();
  if (!oturum?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const sonuc = Istek.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) {
    const alan = sonuc.error.issues[0]?.path[0];
    return NextResponse.json({ hata: alan === "telefon" ? "Geçerli bir cep telefonu gir (05xx…)." : alan === "adres" ? "Fatura adresini eksiksiz yaz." : alan === "sozlesme" ? "Mesafeli satış sözleşmesini onaylamalısın." : "Formu kontrol et." }, { status: 400 });
  }
  const { plan, telefon, adres } = sonuc.data;
  const p = await paketGetir(plan);
  if (!p || !satista(p)) return NextResponse.json({ hata: "Bu paket artık satışta değil." }, { status: 400 });
  // İçeriği hazır olmayan bölüme satış yapılmaz (yönetici deneme amaçlı satın alabilir)
  if (oturum.profil.rol !== "admin" && !(await satisAcikMi(oturum.profil.bolumId)).acik) {
    return NextResponse.json({ hata: SATIS_KAPALI_MESAJI }, { status: 403 });
  }
  const db = sql();

  // Kısa sürede çok fazla ödeme denemesi açılmasın
  const [{ n }] = await db<{ n: number }[]>`
    select count(*)::int as n from odemeler where kullanici_id = ${oturum.kullaniciId} and olusturulma > now() - interval '10 minutes'`;
  if (n >= 5) return NextResponse.json({ hata: "Çok fazla ödeme denemesi yaptın, biraz sonra tekrar dene." }, { status: 429 });

  const siparisNo = siparisNoUret();
  await db`insert into odemeler (merchant_oid, kullanici_id, plan, paket_ad, gun, tutar_kurus) values (${siparisNo}, ${oturum.kullaniciId}, ${p.id}, ${p.ad}, ${p.gun}, ${p.fiyatKurus})`;

  const origin = new URL(req.url).origin;
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "127.0.0.1";
  try {
    const token = await iframeTokenAl({
      siparisNo, kullaniciIp: ip, eposta: oturum.eposta, tutarKurus: p.fiyatKurus, urunAdi: `e-üni ${p.ad} Üyelik`,
      adSoyad: `${oturum.profil.ad} ${oturum.profil.soyad}`, adres, telefon,
      basariliUrl: `${origin}/odeme/sonuc?durum=basarili&siparis=${siparisNo}`,
      hataliUrl: `${origin}/odeme/sonuc?durum=hata&siparis=${siparisNo}`,
    });
    return NextResponse.json({ token, siparisNo });
  } catch (e) {
    await db`update odemeler set durum = 'basarisiz', tamamlanma = now() where merchant_oid = ${siparisNo} and durum = 'bekliyor'`;
    if (e instanceof PaytrHatasi) return NextResponse.json({ hata: e.message }, { status: 502 });
    throw e;
  }
}
