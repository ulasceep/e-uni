import { NextResponse } from "next/server";
import { z } from "zod";
import { sql } from "@/lib/db";
import { PaytrHatasi, iframeTokenAl, siparisNoUret } from "@/lib/paytr";
import { paketGetir, satista } from "@/lib/paketler";
import { oturumGetir } from "@/lib/uyelik";
import { satisAcikMi, SATIS_KAPALI_MESAJI } from "@/lib/satis";
import { KimlikGirdisi, kimlikBagla, kimlikVarMi } from "@/lib/kimlik";
import { COK_DENEME, hizSinirlari } from "@/lib/hizSiniri";
import { indirimHesapla } from "@/lib/indirim";
import { DAVET_ETIKETI, davetIndirimi } from "@/lib/davet";
import { eksikAyarlar, siteAyarlari } from "@/lib/siteAyarlari";
import { siparisMetni } from "@/lib/sozlesme";
import { canliDersGetir, canliFiyatKurus, kayitEngeli, tarihSaat } from "@/lib/canliDers";

const Istek = z.object({
  // Ya bir paket (üyelik) ya da bir canlı ders satın alınır
  plan: z.string().min(1).max(40).optional(),
  canli: z.string().uuid().optional(),
  telefon: z.string().trim().regex(/^(\+?90|0)?5\d{9}$/, "telefon"),
  adres: z.string().trim().min(10).max(300),
  sozlesme: z.literal(true),
  // Dijital içerik: tüketici ifaya başlanmasını onaylayıp cayma hakkının sona ereceğini kabul etmeli (MSY m.15/1-ğ)
  cayma: z.literal(true),
  // İlk satın almada kimlik doğrulaması (kayıtta istenmez)
  kimlik: KimlikGirdisi.optional(),
  // İsteğe bağlı kampanya kodu
  kod: z.string().trim().max(40).optional(),
});

export async function POST(req: Request) {
  const oturum = await oturumGetir();
  if (!oturum?.profil) return NextResponse.json({ hata: "Giriş yapmalısın." }, { status: 401 });
  const sonuc = Istek.safeParse(await req.json().catch(() => null));
  if (!sonuc.success) {
    const alan = sonuc.error.issues[0]?.path[0];
    return NextResponse.json({ hata: alan === "telefon" ? "Geçerli bir cep telefonu gir (05xx…)." : alan === "adres" ? "Fatura adresini eksiksiz yaz." : alan === "sozlesme" ? "Mesafeli satış sözleşmesini onaylamalısın." : alan === "cayma" ? "Cayma hakkıyla ilgili bilgilendirmeyi onaylamalısın." : alan === "kimlik" ? "Kimlik bilgilerini kontrol et." : "Formu kontrol et." }, { status: 400 });
  }
  const { plan, canli, telefon, adres, kimlik, kod } = sonuc.data;
  if (!plan === !canli) return NextResponse.json({ hata: "Formu kontrol et." }, { status: 400 });
  const p = plan ? await paketGetir(plan) : undefined;
  if (plan && (!p || !satista(p))) return NextResponse.json({ hata: "Bu paket artık satışta değil." }, { status: 400 });
  // Canlı ders: paketi olan öğrenci, kendi bölümünün dersine, tek fiyatla (indirim kodu uygulanmaz)
  const canliDers = canli ? await canliDersGetir(canli) : null;
  if (canli) {
    const engel = await kayitEngeli(oturum, canliDers);
    if (engel) return NextResponse.json({ hata: engel }, { status: 400 });
  }
  // Sözleşmede satıcı bilgisi boşken satış yapılmaz
  if (oturum.profil.rol !== "admin" && (await eksikAyarlar()).length) {
    return NextResponse.json({ hata: "Satış henüz açılmadı. Kısa süre sonra tekrar dene." }, { status: 403 });
  }
  // İçeriği hazır olmayan bölüme satış yapılmaz (yönetici deneme amaçlı satın alabilir)
  // İngilizce Hazırlık bölümden bağımsızdır; bölüm satış ayarı ona uygulanmaz
  if (p && p.tur === "bolum" && oturum.profil.rol !== "admin" && !(await satisAcikMi(oturum.profil.bolumId)).acik) {
    return NextResponse.json({ hata: SATIS_KAPALI_MESAJI }, { status: 403 });
  }
  // Kimliği henüz doğrulanmamış hesap: ilk satın almada T.C. Kimlik (NVİ) doğrulaması
  if (!(await kimlikVarMi(oturum.kullaniciId))) {
    if (!kimlik) return NextResponse.json({ hata: "Kimlik bilgilerini doldur." }, { status: 400 });
    if (!(await hizSinirlari([["kimlik-kullanici", oturum.kullaniciId, 5, 3600]]))) return NextResponse.json({ hata: COK_DENEME }, { status: 429 });
    const kimlikHatasi = await kimlikBagla(oturum.kullaniciId, kimlik);
    if (kimlikHatasi) return NextResponse.json({ hata: kimlikHatasi }, { status: 400 });
    oturum.profil.ad = kimlik.ad;
    oturum.profil.soyad = kimlik.soyad;
  }
  // İndirim kodu: fiyat sunucuda yeniden hesaplanır (tarayıcıdan gelen tutara güvenilmez)
  let indirim: { kod: string; indirimKurus: number } | null = null;
  // Canlı derste indirim uygulanmaz
  if (p && kod) {
    const r = await indirimHesapla(kod, p, oturum.kullaniciId);
    if ("hata" in r) return NextResponse.json({ hata: r.hata }, { status: 400 });
    indirim = r;
  } else if (p) {
    // Arkadaş davetiyle gelen öğrencinin ilk bölüm üyeliği (kodla birleşmez; kod girilirse kod geçerlidir)
    const davetKurus = await davetIndirimi(oturum.kullaniciId, p).catch(() => 0);
    if (davetKurus > 0) indirim = { kod: DAVET_ETIKETI, indirimKurus: davetKurus };
  }
  const tutarKurus = p ? p.fiyatKurus - (indirim?.indirimKurus ?? 0) : await canliFiyatKurus();
  const urunAd = p ? p.ad : `Canlı ders: ${canliDers!.baslik}`.slice(0, 160);
  const db = sql();

  // Kısa sürede çok fazla ödeme denemesi açılmasın
  const [{ n }] = await db<{ n: number }[]>`
    select count(*)::int as n from odemeler where kullanici_id = ${oturum.kullaniciId} and olusturulma > now() - interval '10 minutes'`;
  if (n >= 5) return NextResponse.json({ hata: "Çok fazla ödeme denemesi yaptın, biraz sonra tekrar dene." }, { status: 429 });

  const siparisNo = siparisNoUret();
  // Alıcının onayladığı metin siparişle birlikte saklanır (fatura ve ispat için; hesap silinse de kalır)
  const alici = { ad: `${oturum.profil.ad} ${oturum.profil.soyad}`, eposta: oturum.eposta, telefon, adres };
  const metin = siparisMetni(await siteAyarlari(), {
    ...alici, tutarKurus, canli: Boolean(canliDers), urun: p ? `e-üni ${p.ad} üyeliği` : urunAd,
    sure: p ? `${p.gun} gün` : `${tarihSaat(canliDers!.baslangic)}, ${canliDers!.sureDk} dakika`,
  });
  // Çift tıklama / iki sekme: aynı ürün için az önce açılmış ödeme varsa ikincisi açılmaz (kilitle, yarışsız)
  const acildi = await db.begin(async (tx) => {
    await tx`select pg_advisory_xact_lock(hashtext(${"odeme:" + oturum.kullaniciId}))`;
    const [acik] = await tx`select 1 from odemeler where kullanici_id = ${oturum.kullaniciId} and durum = 'bekliyor'
      and olusturulma > now() - interval '2 minutes'
      and (${canliDers ? tx`canli_ders_id = ${canliDers.id}` : tx`plan = ${p!.id} and canli_ders_id is null`})`;
    if (acik) return false;
    await tx`insert into odemeler (merchant_oid, kullanici_id, plan, paket_ad, gun, tutar_kurus, canli_ders_id, indirim_kodu, indirim_kurus,
        alici_ad, alici_eposta, alici_telefon, alici_adres, sozlesme_onay, sozlesme_metni, cayma_onay)
      values (${siparisNo}, ${oturum.kullaniciId}, ${p?.id ?? null}, ${urunAd}, ${p?.gun ?? 0}, ${tutarKurus}, ${canliDers?.id ?? null},
              ${indirim?.kod ?? null}, ${indirim?.indirimKurus ?? 0},
              ${alici.ad}, ${alici.eposta}, ${telefon}, ${adres}, now(), ${metin}, now())`;
    return true;
  }).catch((e) => {
    // Güncelleme SQL'i 28 çalıştırılmadıysa sözleşme saklanamaz; saklanamayan sipariş için ödeme alınmaz
    if (e?.code === "42703") return null;
    throw e;
  });
  if (acildi === null) return NextResponse.json({ hata: "Satış henüz açılmadı. Kısa süre sonra tekrar dene." }, { status: 503 });
  if (!acildi) return NextResponse.json({ hata: "Bu ürün için az önce bir ödeme başlattın. Ödeme penceresini kapattıysan 2 dakika sonra tekrar deneyebilirsin." }, { status: 429 });

  const origin = new URL(req.url).origin;
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "127.0.0.1";
  try {
    const token = await iframeTokenAl({
      siparisNo, kullaniciIp: ip, eposta: oturum.eposta, tutarKurus, urunAdi: p ? `e-üni ${p.ad} Üyelik` : `e-üni ${urunAd}`,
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
