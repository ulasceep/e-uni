import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import SutunGrafik from "@/components/admin/SutunGrafik";
import { adminGerekli, tlYaz } from "@/lib/uyelik";
import { aiHazirMi } from "@/lib/ai";
import { paytrDenemeMi, paytrHazirMi } from "@/lib/paytr";
import { genelIstatistik, gunlukKayitlar, kayitKaynaklari } from "@/lib/yonetim";
import KayitKaynaklari from "@/components/admin/KayitKaynaklari";
import { ikiAdimAcikMi } from "@/lib/dogrulamaKodu";
import { pushHazirMi } from "@/lib/push";
import BildirimAyari from "@/components/admin/BildirimAyari";
import { notMaliyeti } from "@/lib/notAsistani";
import { acikIstekler } from "@/lib/katalogIstek";
import KatalogIstekleri from "@/components/admin/KatalogIstekleri";
import KimlikIncelemesi from "@/components/admin/KimlikIncelemesi";
import { sql } from "@/lib/db";
import { eksikAyarlar, ornekGibiAyarlar } from "@/lib/siteAyarlari";
import { bugunkuZiyaretci } from "@/lib/ziyaretler";
import { bekleyenIstekSayisi } from "@/lib/icerikIstek";
import { iadeBekleyenler } from "@/lib/canliDers";
import { sikayetliIcerikler } from "@/lib/kampus";
import { bekleyenYorumlar } from "@/lib/yorumlar";
import YorumOnayi from "@/components/admin/YorumOnayi";

export const metadata: Metadata = { title: "Yönetim · e-üni", robots: { index: false } };

export default async function GenelBakis() {
  await adminGerekli();
  const say = (q: Promise<{ n: number }[]>) => q.then(([r]) => r.n).catch(() => 0);
  const db = sql();
  const [s, gunluk, ai, istekler, kimlik, kaynaklar, icerikIstek, yorumlar, ziyaretci, eksikKunye, ornekKunye, iade, hoca, hata, bildirim, sikayet] = await Promise.all([
    genelIstatistik(), gunlukKayitlar(30), notMaliyeti().catch(() => null), acikIstekler().catch(() => []),
    sql()<{ id: string; ad: string; universite: string }[]>`select id, ad || ' ' || soyad as ad, universite from profiller where kimlik_inceleme order by ad limit 50`.catch(() => []),
    kayitKaynaklari(30).catch(() => []),
    bekleyenIstekSayisi(),
    bekleyenYorumlar(),
    bugunkuZiyaretci(),
    eksikAyarlar(),
    ornekGibiAyarlar(),
    iadeBekleyenler().then((l) => l.length).catch(() => 0),
    say(db<{ n: number }[]>`select count(*)::int as n from hocalar where durum = 'bekliyor'`),
    say(db<{ n: number }[]>`select count(*)::int as n from soru_hatalari where durum = 'acik'`),
    say(db<{ n: number }[]>`select count(*)::int as n from icerik_bildirimleri where durum = 'acik'`),
    sikayetliIcerikler().then((l) => l.length).catch(() => 0),
  ]);
  const isler = ([[iade, "iade bekliyor", "/admin/canli"], [hoca, "hoca başvurusu", "/admin/canli"], [hata + bildirim, "hata ya da telif bildirimi", "/admin/hatalar"], [sikayet, "Kampüs şikâyeti", "/admin/kampus"], [icerikIstek.n, "ders/video isteği", "/admin/istekler"]] as [number, string, string][]).filter(([n]) => n > 0);
  const kartlar = [
    ...(ziyaretci !== null ? [{ ad: "Bugün ziyaretçi", deger: ziyaretci, alt: "Ayrıntı: Ziyaretçiler sekmesi", href: "/admin/ziyaretciler" }] : []),
    { ad: "Öğrenci", deger: s.ogrenci, alt: `Bu hafta +${s.hafta_kayit} · bugün +${s.bugun_kayit}`, href: "/admin/ogrenciler" },
    { ad: "Aktif üye", deger: s.aktif_uye, alt: s.ogrenci ? `Öğrencilerin %${Math.round((s.aktif_uye / s.ogrenci) * 100)}'i` : "—", href: "/admin/ogrenciler?durum=aktif" },
    { ad: "Bu ay gelir", deger: tlYaz(s.gelir_ay), alt: `Toplam ${tlYaz(s.gelir_toplam)} (online)`, href: "/admin/odemeler?durum=basarili" },
    { ad: "Çözülen sınav", deger: s.sinav_toplam, alt: `Bugün ${s.sinav_bugun}`, href: null },
    ...(ai ? [{ ad: "Not asistanı (bu ay)", deger: ai.not, alt: `Tahmini maliyet ≈ ${ai.usd.toFixed(2)} USD`, href: null }] : []),
  ];
  return (
    <Suspense>{/* Yavaş bağlantıda sayfanın baştan çizilmesini önler (#418) */}
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {kartlar.map((k) => {
          const icerik = (
            <>
              <p className="text-sm font-bold text-slate-500">{k.ad}</p>
              <p className="mt-1 text-3xl font-bold tabular-nums">{k.deger}</p>
              <p className="mt-1 text-xs text-slate-500">{k.alt}</p>
            </>
          );
          return k.href ? <Link key={k.ad} href={k.href} className="kart transition hover:shadow-kabarik">{icerik}</Link> : <div key={k.ad} className="kart">{icerik}</div>;
        })}
      </div>

      {isler.length > 0 && (
        <div className="kart">
          <h2 className="font-bold">Bekleyen işler</h2>
          <ul className="mt-2 divide-y divide-mavi-100">
            {isler.map(([n, ad, href]) => (
              <li key={ad}><Link href={href} className="flex justify-between py-2 text-sm hover:text-mavi-600"><span>{ad[0].toLocaleUpperCase("tr") + ad.slice(1)}</span><b className="tabular-nums">{n}</b></Link></li>
            ))}
          </ul>
        </div>
      )}

      {paytrDenemeMi() && (
        <p className="rounded-2xl bg-pembe px-4 py-4 text-base font-bold text-pembe-koyu">
          Ödeme DENEME modunda: para gelmez ama üyelik açılır. Gerçek satıştan önce Vercel&apos;de PAYTR_TEST_MODE değerini 0 yapıp yeniden yayınla.
        </p>
      )}

      {(eksikKunye.length > 0 || ornekKunye.length > 0) && (
        <p className="rounded-2xl bg-pembe px-4 py-2.5 text-sm text-pembe-koyu">
          Site altında ve sözleşmelerde görünen şirket bilgileri kontrol edilmeli
          {eksikKunye.length > 0 && <> · Boş: <b>{eksikKunye.join(", ")}</b></>}
          {ornekKunye.length > 0 && <> · Örnek değer gibi görünüyor: <b>{ornekKunye.join(", ")}</b></>}
          . <Link href="/admin/ayarlar" className="font-bold underline">Ayarları aç</Link>
        </p>
      )}

      {(process.env.EPOSTA_KODU_GECICI_KAPALI === "1" || s.bekleyen_odeme > 0 || !paytrHazirMi() || !aiHazirMi() || !ikiAdimAcikMi() || process.env.SITE_SIFRESI) && (
        <div className="space-y-2">
          {process.env.EPOSTA_KODU_GECICI_KAPALI === "1" && <p className="rounded-2xl bg-pembe px-4 py-2.5 text-sm text-pembe-koyu">E-posta kodu GEÇİCİ OLARAK KAPALI (EPOSTA_KODU_GECICI_KAPALI=1). Resend kurulunca Vercel&apos;den bu değişkeni silin.</p>}
          {process.env.SITE_SIFRESI && <p className="rounded-2xl bg-mavi-100 px-4 py-2.5 text-sm text-mavi-700">Açılış öncesi mod açık: ziyaretçiler “Çok yakında” sayfasını görüyor; ekip /onizleme adresinden şifreyle giriyor. Yayına alırken Vercel&apos;den SITE_SIFRESI değişkenini silin.</p>}
          {!ikiAdimAcikMi() && process.env.EPOSTA_KODU_GECICI_KAPALI !== "1" && <p className="rounded-2xl bg-pembe px-4 py-2.5 text-sm text-pembe-koyu">E-posta kodlu doğrulama KAPALI: e-posta gönderimi (Resend) kurulmadı. Kod gönderilemediği için giriş ve kayıt kapalı. Vercel&apos;e RESEND_API_KEY ve EPOSTA_GONDEREN eklenince açılır.</p>}
          {s.bekleyen_odeme > 0 && <p className="rounded-2xl bg-limon px-4 py-2.5 text-sm text-limon-koyu">{s.bekleyen_odeme} ödeme 1 saatten uzun süredir sonuçlanmadı. <Link href="/admin/odemeler?durum=bekliyor" className="font-bold underline">İncele</Link></p>}
          {!paytrHazirMi() && <p className="rounded-2xl bg-mavi-100 px-4 py-2.5 text-sm text-mavi-700">ℹ PayTR yapılandırılmadı: online ödeme kapalı, öğrencilere Öğrenciler sekmesinden manuel üyelik verebilirsin.</p>}
          {!aiHazirMi() && <p className="rounded-2xl bg-mavi-100 px-4 py-2.5 text-sm text-mavi-700">ℹ AI anahtarı yok: sınavlar hazır soru havuzundan çalışır ve asistan önerileri çalışır; ancak klasik cevaplar puanlanmaz (öğrenci örnek cevapla karşılaştırır) ve asistan sohbeti kapalıdır.</p>}
        </div>
      )}

      <KimlikIncelemesi liste={kimlik} />
      <YorumOnayi liste={yorumlar} />
      <KayitKaynaklari satirlar={kaynaklar} />
      <KatalogIstekleri istekler={istekler} />
      <BildirimAyari pushHazir={pushHazirMi()} cronHazir={Boolean(process.env.CRON_SECRET)} />

      <div className="grid gap-6 lg:grid-cols-2">
        <SutunGrafik baslik="Yeni kayıtlar" birim="kayıt" veri={gunluk.map((g) => ({ etiket: g.gun, deger: g.kayit }))} />
        <SutunGrafik baslik="Çözülen sınavlar" birim="sınav" veri={gunluk.map((g) => ({ etiket: g.gun, deger: g.sinav }))} />
      </div>
    </div>
    </Suspense>
  );
}
