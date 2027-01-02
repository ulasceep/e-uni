import { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import Planlar from "@/components/Planlar";
import UrunOnizleme from "@/components/ana/UrunOnizleme";
import { ElleTahta } from "@/components/Formul";
import OgrenciYorumlari from "@/components/ana/OgrenciYorumlari";
import Ikon, { type IkonAdi } from "@/components/Ikon";
import { katalogBolumleri, universiteler } from "@/lib/katalog";
import { oturumGetir, UCRETSIZ_HAFTA } from "@/lib/uyelik";
import { aktifPaketler, type Paket } from "@/lib/paketler";
import { yayindakiYorumlar } from "@/lib/yorumlar";
import { siteAdresi } from "@/lib/rehber";

export const dynamic = "force-dynamic";

const ACIKLAMA = "Üniversite vize ve finallerine bölümüne özel hazırlan: hafta hafta konu anlatımı, testler, örnek vize ve final, yanlış defteri ve yapay zekâ destekli kişisel asistan. Her dersin ilk haftası ücretsiz.";

export const metadata: Metadata = {
  title: { absolute: "e-üni · Üniversite vize ve final hazırlık platformu" },
  description: ACIKLAMA,
  alternates: { canonical: "/" },
  keywords: ["vize hazırlık", "final hazırlık", "üniversite ders notları", "örnek vize soruları", "örnek final soruları", "yanlış defteri", "bilgisayar mühendisliği dersleri"],
  openGraph: { type: "website", locale: "tr_TR", siteName: "e-üni", title: "e-üni · Sınavlarına akıllıca hazırlan", description: ACIKLAMA, url: "/" },
  twitter: { card: "summary_large_image", title: "e-üni · Sınavlarına akıllıca hazırlan", description: ACIKLAMA },
};

// Paket fiyatları sık değişmez: 5 dk önbellek (her ziyarette veritabanına gidilmez)
const onbellekliPaketler = unstable_cache(() => aktifPaketler(), ["ana-sayfa-paketler"], { revalidate: 300 });

// Sabit sayılar modül yüklenince bir kez hesaplanır
const ONLISANS = katalogBolumleri.filter((b) => b.duzey === "onlisans").length;
const SAYILAR = [
  { deger: universiteler.filter((u) => u.grup !== "yurtdisi").length, ad: "üniversite" },
  { deger: katalogBolumleri.length - ONLISANS, ad: "lisans programı" },
  { deger: ONLISANS, ad: "önlisans programı" },
];

// Kahramandaki Canlı Tahta: ziyaretçi gerçek bir çözümü kendisi kurar
const ORNEK_COZUM = [
  "Soru :: f(x) = x² · sin x ⇒ f′(x) = ?",
  "Çarpım kuralını yaz :: f′ = u′v + uv′",
  "İki çarpanın türevini ayrı ayrı al :: u′ = 2x, v′ = cos x",
  "Bulduklarını kuralda yerine koy :: f′(x) = 2x · sin x + x² · cos x",
  "Sonuç: ortak çarpan x'i dışarı al :: f′(x) = x(2 sin x + x cos x)",
];

const DIGER: { ikon: IkonAdi; baslik: string }[] = [
  { ikon: "takvim", baslik: "Sınav tarihine göre günlük plan" },
  { ikon: "kampus", baslik: "Okulundakilerle soru-cevap" },
  { ikon: "telefon", baslik: "Telefonunda uygulama gibi" },
];

const SSS: [string, string][] = [
  ["Ücretsiz hesapla ne yapabilirim?", `Her dersin ${UCRETSIZ_HAFTA}. haftasını okur, o haftadan günde birkaç test çözersin. Kart bilgisi istenmez.`],
  ["Dönemlik ve yıllık paket farkı ne?", "Dönemlik paket seçtiğin 8 dersi açar, seçim dönem boyunca değişmez. Yıllık paket bölümünün tüm derslerini açar. Yaz aylarında 4 derslik Yaz Okulu paketi de satılır."],
  ["Benim okulumun dersleri var mı?", "Kayıtta üniversiteni ve bölümünü seçersin, dersler ona göre gelir. Eksik ders için istek bırakırsın, hazır olunca haber veririz."],
  ["Neden T.C. Kimlik No istiyorsunuz?", "Her kimliğe tek üyelik açılsın diye, yalnızca satın alırken NVİ üzerinden bir kez doğrulanır. Numaran saklanmaz, şifreli bir özeti tutulur."],
  ["Ödeme nasıl alınıyor?", "PayTR ile, kredi ya da banka kartıyla. Kart bilgilerin bize ulaşmaz."],
];

export default async function AnaSayfa() {
  const [oturum, paketler, yorumlar] = await Promise.all([
    oturumGetir().catch(() => null), onbellekliPaketler().catch(() => [] as Paket[]), yayindakiYorumlar().catch(() => []),
  ]);
  const girisli = Boolean(oturum);
  const basla = oturum ? "/dersler" : "/kayit";
  const anaCta = oturum ? "Derslerime git" : "Ücretsiz hesap aç";

  const site = siteAdresi();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${site}/#kurum`, name: "e-üni", url: `${site}/`, logo: `${site}/icon-512.png`, sameAs: ["https://www.instagram.com/euni.app/"] },
      { "@type": "WebSite", name: "e-üni", url: `${site}/`, inLanguage: "tr-TR", publisher: { "@id": `${site}/#kurum` } },
      { "@type": "FAQPage", mainEntity: SSS.map(([s, c]) => ({ "@type": "Question", name: s, acceptedAnswer: { "@type": "Answer", text: c } })) },
    ],
  };

  return (
    <Suspense>{/* Yavaş bağlantıda sayfanın baştan çizilmesini önler (#418) */}
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* ============ Kahraman: çalışan bir Canlı Tahta ============ */}
      <section className="kapsayici grid gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-20 lg:pt-20" aria-labelledby="kahraman-baslik">
        <div className="min-w-0 lg:pt-6">
          <h1 id="kahraman-baslik" className="giris-animasyonu baslik font-bold text-[2.4rem] leading-[1.1] sm:text-5xl lg:text-[3.5rem]">
            Çözümü okuma, adım adım <span className="fosfor">kendin çöz</span>
          </h1>
          <p className="giris-animasyonu-2 mt-5 max-w-md text-lg text-slate-600">Vize ve finale kendi bölümünün dersleriyle hazırlan.</p>
          <div className="giris-animasyonu-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={basla} className="btn-ana px-7 py-3 text-base">{anaCta} <span aria-hidden>→</span></Link>
            <Link href="/ornek-ders" className="btn-cerceve px-7 py-3 text-base">Örnek dersi aç</Link>
          </div>
          {!girisli && <p className="giris-animasyonu-3 mt-3 text-sm text-slate-500">Her dersin {UCRETSIZ_HAFTA}. haftası ücretsiz, kart gerekmez</p>}
        </div>
        <div className="giris-animasyonu-3 min-w-0 text-[17px]">
          <ElleTahta baslik="Dene: Matematik I" satirlar={ORNEK_COZUM} canli />
        </div>
      </section>

      <section aria-label="Kapsam" className="border-y border-mavi-100 bg-yuzey/70">
        <dl className="kapsayici flex flex-wrap justify-center gap-x-16 gap-y-4 py-6">
          {SAYILAR.map((s) => (
            <div key={s.ad} className="flex items-baseline gap-2">
              <dd className="order-first text-2xl font-semibold tabular-nums text-mavi-900">{s.deger}</dd>
              <dt className="text-sm text-slate-600">{s.ad}</dt>
            </div>
          ))}
        </dl>
      </section>

      <div className="ertele-ciz">
        {/* ============ Ürün ============ */}
        <section className="kapsayici max-w-3xl pt-20" aria-labelledby="urun-baslik">
          <h2 id="urun-baslik" className="baslik text-center text-3xl font-bold sm:text-5xl">Sınava kadar tek yer</h2>
          <div className="mt-10"><UrunOnizleme /></div>
          <ul className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-slate-700">
            {DIGER.map((d) => <li key={d.baslik} className="flex items-center gap-2"><Ikon ad={d.ikon} className="text-mavi-600" />{d.baslik}</li>)}
          </ul>
        </section>

        {/* ============ Neden e-üni ============ */}
        <section className="kapsayici pt-20" aria-labelledby="neden-baslik">
          <div className="rounded-3xl bg-[#1b3558] p-8 text-white sm:p-14">
            <h2 id="neden-baslik" className="text-3xl font-bold tracking-tight sm:text-4xl">Yapay zekâ varken neden e-üni?</h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                ["Çözümü sana kurdurur", "Takıldığın adımda dayandığı konuyu açar."],
                ["Ne çalışacağını söyler", "Sınav tarihine ve yanlışlarına bakar."],
                ["Okulunu tanır", "Aynı dersi alanlar sınavı Kampüs'te anlatır."],
              ].map(([b, m]) => (
                <li key={b} className="border-t border-white/20 pt-4">
                  <p className="text-lg font-semibold">{b}</p>
                  <p className="mt-1 text-white/85">{m}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ Paketler ============ */}
        <section id="paketler" className="kapsayici max-w-5xl scroll-mt-24 py-20" aria-labelledby="paketler-baslik">
          <h2 id="paketler-baslik" className="baslik text-center text-3xl font-bold sm:text-5xl">Paketler</h2>
          <p className="mt-3 text-center text-slate-600">Otomatik yenileme yok. <Link href="/uyelik#karsilastirma-baslik" className="font-semibold text-mavi-600 hover:underline">Ücretsiz hesapla karşılaştır</Link></p>
          <div className="mt-10"><Planlar paketler={paketler} hedef={(id) => (oturum ? `/odeme?plan=${id}` : "/kayit")} /></div>
        </section>

        <OgrenciYorumlari yorumlar={yorumlar} />

        {/* ============ Sık sorulanlar ============ */}
        <section className="kapsayici max-w-3xl pb-20" aria-labelledby="sss-baslik">
          <h2 id="sss-baslik" className="baslik font-bold text-center text-3xl sm:text-4xl">Sık sorulanlar</h2>
          <div className="mt-8 space-y-3">
            {SSS.map(([s, c]) => (
              <details key={s} className="kart group p-0">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-bold [&::-webkit-details-marker]:hidden">
                  {s}<span aria-hidden className="text-xl text-mavi-600 transition group-open:rotate-45">+</span>
                </summary>
                <p className="px-5 pb-5 text-slate-600">{c}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
    </Suspense>
  );
}
