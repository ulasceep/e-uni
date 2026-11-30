import Link from "next/link";
import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import Planlar from "@/components/Planlar";
import UrunOnizleme from "@/components/ana/UrunOnizleme";
import UyelikKarsilastirma from "@/components/ana/UyelikKarsilastirma";
import OgrenciYorumlari from "@/components/ana/OgrenciYorumlari";
import { katalogBolumleri, universiteler } from "@/lib/katalog";
import { oturumGetir, tlYaz, UCRETSIZ_HAFTA } from "@/lib/uyelik";
import { aktifPaketler, type Paket } from "@/lib/paketler";
import { yayindakiYorumlar } from "@/lib/yorumlar";
import { AYLIK_NOT_SINIRI } from "@/lib/notAsistani";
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

const GUVEN = [
  { ikon: "🎁", metin: `Her dersin ${UCRETSIZ_HAFTA}. haftası ücretsiz` },
  { ikon: "💳", metin: "Kart bilgisi istenmez" },
  { ikon: "🪪", metin: "Kimlik doğrulamalı tek hesap" },
  { ikon: "🔒", metin: "PayTR güvenli ödeme" },
];

// Dersler bölümü görseli: Bilgisayar Müh. 1. sınıf güz döneminden ders kartları
const DONEM_DERSLERI: [string, string, string][] = [
  ["Matematik I", "bg-mavi-500", "Haftalık konular · not"],
  ["Fizik I (Mekanik)", "bg-marka-seftali", "Haftalık konular"],
  ["Programlamaya Giriş", "bg-nane-koyu", "Haftalık konular"],
  ["Bilgisayar Mühendisliğine Giriş", "bg-lila-koyu", "Haftalık konular"],
];

type Ozellik = { id: string; etiket: string; etiketRenk: string; baslik: string; metin: string; maddeler: string[]; link: { href: string; yazi: string }; gorsel: React.ReactNode };

const OZELLIKLER: Ozellik[] = [
  {
    id: "dersler", etiket: "Dersler", etiketRenk: "bg-mavi-100 text-mavi-700",
    baslik: "Okulunun ders planı, hafta hafta",
    metin: "Üniversiteni ve bölümünü seçtiğinde dersler sınıfına ve dönemine göre önüne gelir. Her hafta, hocanın işlediği sırayla konu anlatımı ve çözümlü örneklerle hazır.",
    maddeler: ["Sınıf ve döneme göre bölümünün bütün dersleri", "Haftalık konu anlatımı, öğrenme hedefleri ve örnek çözümler", "Eksik ders ya da video için tek tıkla istek"],
    link: { href: "/rehber", yazi: "Dersleri keşfet" },
    gorsel: (
      <div className="text-sm">
        <div className="flex items-center justify-between">
          <p className="font-extrabold">1. sınıf · Güz dönemi</p>
          <span className="etiket bg-yuzey text-mavi-700 shadow-kart">Bilgisayar Müh.</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {DONEM_DERSLERI.map(([ad, renk, durum]) => (
            <div key={ad} className="rounded-2xl border border-mavi-100 bg-yuzey p-3">
              <span aria-hidden className={`block h-1.5 w-8 rounded-full ${renk}`} />
              <p className="mt-2 font-bold leading-tight">{ad}</p>
              <p className="mt-1 text-xs text-slate-500">{durum}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "sinavlar", etiket: "Sınavlar", etiketRenk: "bg-nane text-nane-koyu",
    baslik: "Test çöz, puanını anında gör",
    metin: "Haftaları, zorluğu ve süreyi sen seç. Örnek vize ve finaller gerçek sınav gibi süreli; bitirdiğinde her sorunun çözümünü ve hangi haftada zorlandığını görürsün.",
    maddeler: ["Hafta hafta testler: kolay, orta, zor ya da karışık", "Süreli örnek vize ve final denemeleri", "Her soru için adım adım çözüm açıklaması"],
    link: { href: "/rehber", yazi: "Örnek soruları gör" },
    gorsel: (
      <div className="rounded-2xl border border-mavi-100 bg-yuzey p-4 text-sm">
        <div className="flex items-center justify-between text-xs font-bold"><span className="text-mavi-600">Sonuç · Matematik I vize provası</span><span className="etiket bg-nane text-nane-koyu">%80</span></div>
        <div className="mt-3 grid grid-cols-5 gap-1.5">
          {["n", "n", "p", "n", "n", "n", "p", "n", "n", "n"].map((d, i) => (
            <span key={i} className={`grid h-9 place-items-center rounded-xl text-xs font-bold ${d === "n" ? "bg-nane text-nane-koyu" : "bg-pembe text-pembe-koyu"}`}>{i + 1}</span>
          ))}
        </div>
        <p className="mt-3 rounded-xl bg-lila p-2.5"><b className="text-lila-koyu">Soru 3 çözümü:</b> (cos x)′ = −sin x. Kosinüsün türevindeki eksi işareti en sık unutulan noktadır.</p>
      </div>
    ),
  },
  {
    id: "yanlis-defteri", etiket: "Yanlış defteri", etiketRenk: "bg-pembe text-pembe-koyu",
    baslik: "Yanlışların kaybolmaz, zamanı gelince geri gelir",
    metin: "Yanlış yaptığın her soru kendiliğinden deftere düşer. Aralıklı tekrar sayesinde unutmaya başladığın anda yeniden sorulur; art arda doğru yapınca defterden çıkar.",
    maddeler: ["Yanlışlar ders ve haftaya göre otomatik kaydedilir", "Tekrar zamanı gelen sorular için hatırlatma", "Tek tıkla “yanlışlarımdan sınav”"],
    link: { href: "/kayit", yazi: "Defterini başlat" },
    gorsel: (
      <div className="space-y-2 text-sm">
        {[["(cos x)′ aşağıdakilerden hangisidir?", "Bugün", "bg-limon text-limon-koyu"], ["|x − 2| < 3 eşitsizliğinin çözüm kümesi nedir?", "Yarın", "bg-mavi-100 text-mavi-700"], ["f(x) = √x fonksiyonunun türevi nedir?", "3 gün sonra", "bg-mavi-100 text-mavi-700"]].map(([soru, zaman, renk]) => (
          <div key={soru} className="rounded-2xl border border-mavi-100 bg-yuzey p-3">
            <div className="flex items-center justify-between gap-2"><span className="text-xs font-bold text-slate-500">Matematik I</span><span className={`etiket ${renk}`}>↻ {zaman}</span></div>
            <p className="mt-1 font-semibold">{soru}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "asistan", etiket: "Yapay zekâ asistanı", etiketRenk: "bg-seftali text-seftali-koyu",
    baslik: "Ne çalışacağını bilen bir asistan",
    metin: "Çözdüğün sınavlara bakıp zayıf ve güçlü konularını çıkarır, sana özel tekrar önerir. Hocanın slaytını ya da kendi notunu yüklersen özet, ezber kartları ve örnek vize hazırlar.",
    maddeler: ["Zayıf konu analizi ve kişisel öneriler", "Sorularını sorabileceğin ders asistanı", `Kendi notundan özet, ezber kartı ve örnek vize (ayda ${AYLIK_NOT_SINIRI} not)`],
    link: { href: "/kayit", yazi: "Asistanı dene" },
    gorsel: (
      <div className="space-y-2 text-sm">
        <div className="rounded-2xl border border-pembe-koyu/20 bg-pembe/60 p-3"><p className="font-bold text-pembe-koyu">Zayıf konu: Türev kuralları</p><p className="mt-0.5 text-slate-700">Önce konu notunu oku, sonra 10 soruluk kolay bir test çöz.</p></div>
        <div className="rounded-2xl border border-mavi-100 bg-yuzey p-3"><p className="text-xs font-bold text-mavi-600">Sen</p><p className="mt-0.5">Zincir kuralını bir örnekle anlatır mısın?</p></div>
        <div className="rounded-2xl bg-mavi-50 p-3"><p className="text-xs font-bold text-mavi-600">✦ Asistan</p><p className="mt-0.5">f(x) = sin(x²) için dış fonksiyonun türevi cos(x²), iç fonksiyonunki 2x. Çarparız: f′(x) = 2x·cos(x²).</p></div>
      </div>
    ),
  },
];

const DIGER = [
  { ikon: "🗓", baslik: "Sınav takvimi ve günlük plan", metin: "Sınav tarihlerini gir; her gün ne çalışacağın hazır.", renk: "bg-limon text-limon-koyu" },
  { ikon: "🏛", baslik: "Kampüs", metin: "Okulundaki öğrencilerle soru-cevap ve sınav deneyimleri.", renk: "bg-mavi-100 text-mavi-700" },
  { ikon: "📱", baslik: "Telefonunda uygulama gibi", metin: "Ana ekrana ekle, bildirimlerle tekrar zamanını kaçırma.", renk: "bg-lila text-lila-koyu" },
];

const SSS: [string, string][] = [
  ["Ücretsiz hesapla neler yapabilirim?", `Kayıt ücretsizdir. Bölümündeki her dersin ${UCRETSIZ_HAFTA}. haftasının konu anlatımını okuyabilir, o haftadan günde birkaç test çözebilir ve Kampüs'ü kullanabilirsin. Kart bilgisi istenmez.`],
  ["Dönemlik ve yıllık paket farkı nedir?", "Dönemlik paket, dönem başında seçtiğin 8 dersi tüm haftalarıyla açar; seçim dönem boyunca değişmez. Yıllık paket bölümünün tüm derslerini açar ve dönem başına daha ucuzdur. Yaz aylarında (Haziran-Ağustos) 4 derslik Yaz Okulu paketi de satılır."],
  ["Premium üyelik neleri açar?", "Açılan derslerin tüm haftalarının konu anlatımı ve testleri, sınırsız sınav, örnek vize ve final, yanlış defteri, sınav takvimi ve günlük plan, kişisel asistan ve kendi notlarından özet/örnek vize hazırlama."],
  ["Benim okulumun dersleri var mı?", "Kayıtta üniversiteni ve bölümünü seçersin; dersler bölümüne göre gelir. İçeriği henüz hazır olmayan bir ders için istek bırakabilirsin, hazır olunca haber veririz."],
  ["Neden T.C. Kimlik No istiyorsunuz?", "Kayıt için kimlik istemiyoruz. Üyelik satın alırken her kimliğe tek üyelik açılması için kimliğin NVİ üzerinden bir kez doğrulanır. Numaranın kendisi saklanmaz, yalnızca şifreli bir özeti tutulur."],
  ["Ödeme nasıl alınıyor?", "Ödemeler PayTR güvenli ödeme altyapısıyla kredi/banka kartıyla alınır; kart bilgilerin bize ulaşmaz."],
];

/** Paketler arasındaki en düşük aylık fiyat ("aylık ~149 ₺'den") */
function enDusukAylik(paketler: Paket[]) {
  const aylik = paketler.map((p) => p.fiyatKurus / Math.max(1, p.gun / 30.4)).filter((x) => x > 0);
  // Kuruşsuz, tam liraya yuvarlanmış gösterim: "aylık ~134 ₺'den"
  return aylik.length ? `aylık ~${tlYaz(Math.ceil(Math.min(...aylik) / 100) * 100)}'den` : null;
}

export default async function AnaSayfa() {
  const [oturum, paketler, yorumlar] = await Promise.all([
    oturumGetir().catch(() => null), onbellekliPaketler().catch(() => [] as Paket[]), yayindakiYorumlar().catch(() => []),
  ]);
  const girisli = Boolean(oturum);
  const basla = oturum ? "/dersler" : "/kayit";
  const anaCta = oturum ? "Derslerime git" : "Ücretsiz hesap aç";
  const premiumFiyat = enDusukAylik(paketler);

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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {/* ============ Kahraman ============ */}
      <section className="relative overflow-hidden" aria-labelledby="kahraman-baslik">
        <div aria-hidden className="nokta-izgara pointer-events-none absolute inset-0" />
        <div className="kapsayici relative grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-24 lg:pt-20">
          <div className="min-w-0">
            <span className="giris-animasyonu etiket bg-yuzey/80 py-1.5 text-mavi-700 shadow-kart backdrop-blur">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-nane-koyu opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-nane-koyu" /></span>
              Vize ve final dönemi için hazır
            </span>
            <h1 id="kahraman-baslik" className="giris-animasyonu-2 baslik mt-6 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.2rem]">
              Sınavlarına<br />
              <span className="parlak-yazi">akıllıca</span> hazırlan<span className="text-marka-seftali">.</span>
            </h1>
            <p className="giris-animasyonu-3 mt-6 max-w-lg text-lg leading-relaxed text-slate-600">
              Bölümüne özel hafta hafta konu anlatımı, testler, örnek vize ve finaller, yanlış defteri ve yapay zekâ destekli kişisel asistan. Hepsi tek yerde.
            </p>
            <div className="giris-animasyonu-3 mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={basla} className="btn-ana px-7 py-3 text-base">{anaCta} <span aria-hidden>→</span></Link>
              <Link href="/rehber" className="btn-cerceve px-7 py-3 text-base">Dersleri keşfet</Link>
            </div>
            {!girisli && <p className="giris-animasyonu-3 mt-3 text-sm text-slate-500">Kart bilgisi gerekmez · Her dersin {UCRETSIZ_HAFTA}. haftası ücretsiz</p>}
            <dl className="giris-animasyonu-3 mt-10 flex flex-wrap gap-x-8 gap-y-4">
              {SAYILAR.map((s) => (
                <div key={s.ad} className="flex flex-col-reverse">
                  <dt className="text-sm text-slate-600">{s.ad}</dt>
                  <dd className="text-3xl font-extrabold tabular-nums text-mavi-900">{s.deger}+</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="giris-animasyonu-3 mx-auto w-full min-w-0 max-w-xl lg:max-w-none">
            <UrunOnizleme />
          </div>
        </div>
      </section>

      {/* ============ Güven şeridi ============ */}
      <section aria-label="Neden güvenle başlayabilirsin" className="border-y border-mavi-100 bg-yuzey/70">
        <ul className="kapsayici grid grid-cols-2 gap-x-4 gap-y-3 py-5 text-sm font-semibold text-slate-700 md:grid-cols-4">
          {GUVEN.map((g) => (
            <li key={g.metin} className="flex items-center justify-center gap-2 text-center"><span aria-hidden>{g.ikon}</span>{g.metin}</li>
          ))}
        </ul>
      </section>

      {/* ============ Özellik bölümleri ============ */}
      <div className="ertele-ciz">
        <section className="kapsayici pt-20 text-center" aria-labelledby="ozellikler-baslik">
          <span className="belir etiket bg-mavi-100 text-mavi-700">Platform</span>
          <h2 id="ozellikler-baslik" className="belir baslik mx-auto mt-4 max-w-2xl text-3xl sm:text-5xl">Çalışmanı baştan sona taşıyan araçlar</h2>
          <nav aria-label="Özellikler" className="belir mt-6 flex flex-wrap justify-center gap-2">
            {OZELLIKLER.map((o) => <a key={o.id} href={`#${o.id}`} className={`etiket px-4 py-2 text-sm ${o.etiketRenk}`}>{o.etiket}</a>)}
          </nav>
        </section>

        {OZELLIKLER.map((o, i) => (
          <section key={o.id} id={o.id} className="kapsayici scroll-mt-24 py-12 md:py-16" aria-labelledby={`${o.id}-baslik`}>
            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
              <div className={`belir ${i % 2 ? "md:order-2" : ""}`}>
                <span className={`etiket ${o.etiketRenk}`}>{o.etiket}</span>
                <h3 id={`${o.id}-baslik`} className="baslik mt-3 text-3xl sm:text-4xl">{o.baslik}</h3>
                <p className="mt-4 text-lg leading-relaxed text-slate-600">{o.metin}</p>
                <ul className="mt-5 space-y-2.5">
                  {o.maddeler.map((m) => <li key={m} className="flex gap-3"><span aria-hidden className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-nane text-xs font-bold text-nane-koyu">✓</span><span>{m}</span></li>)}
                </ul>
                <Link href={o.link.href} className="mt-6 inline-flex items-center gap-1 font-bold text-mavi-600 hover:underline">{o.link.yazi} <span aria-hidden>→</span></Link>
              </div>
              <div aria-hidden className={`belir relative ${i % 2 ? "md:order-1" : ""}`}>
                <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-mavi-100 to-marka-seftali/10 blur-xl" />
                <div className="relative rounded-[2rem] border border-mavi-100 bg-mavi-50/80 p-5 shadow-kart sm:p-6">{o.gorsel}</div>
              </div>
            </div>
          </section>
        ))}

        <section className="kapsayici pb-20 pt-4" aria-label="Diğer araçlar">
          <ul className="grid gap-5 md:grid-cols-3">
            {DIGER.map((d) => (
              <li key={d.baslik} className="belir kart flex items-start gap-4">
                <span aria-hidden className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-xl ${d.renk}`}>{d.ikon}</span>
                <span><span className="block font-bold">{d.baslik}</span><span className="mt-1 block text-sm text-slate-600">{d.metin}</span></span>
              </li>
            ))}
          </ul>
        </section>

        {/* ============ Neden e-üni ============ */}
        <section className="kapsayici" aria-labelledby="neden-baslik">
          <div className="belir relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#1b3558] via-[#1f6cba] to-[#2580dc] p-8 text-white shadow-kabarik sm:p-14">
            <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10" />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#f08a5d]/20" />
            <h2 id="neden-baslik" className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">Yapay zekâ varken neden e-üni<span className="text-[#ffb08a]">?</span></h2>
            <div className="relative mt-10 grid gap-8 md:grid-cols-3">
              {[
                ["Okuluna ve hocana özel", "Genel bir yapay zekâ senin hocanın nasıl sorduğunu bilmez. Kampüs'te aynı dersi alan öğrenciler bunu paylaşır."],
                ["Ne çalışacağını bilirsin", "Sınav tarihine göre günlük plan, zayıf olduğun haftalar ve tekrar zamanı gelen yanlışlar tek ekranda."],
                ["Kontrol edilmiş içerik", "Soru havuzları hazırlanır ve kontrol edilir; her sorunun çözüm açıklaması vardır."],
              ].map(([b, m], i) => (
                <div key={b}>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 font-extrabold">{i + 1}</span>
                  <p className="mt-4 text-lg font-bold">{b}</p>
                  <p className="mt-1 text-white/90">{m}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ Üyelik: karşılaştırma + paketler ============ */}
        <section id="uyelik" className="kapsayici max-w-5xl scroll-mt-24 py-20" aria-labelledby="uyelik-baslik">
          <div className="belir text-center">
            <span className="etiket bg-limon text-limon-koyu">Üyelik</span>
            <h2 id="uyelik-baslik" className="baslik mt-4 text-3xl sm:text-5xl">Ücretsiz başla, hazır olunca yükselt</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">Ücretsiz hesapla her dersin {UCRETSIZ_HAFTA}. haftasını dene. Premium ile bölümünün bütün haftalarına ve tüm araçlara erişirsin.</p>
          </div>
          <div className="belir mt-10"><UyelikKarsilastirma premiumFiyat={premiumFiyat} /></div>
          <div className="belir mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {!girisli && <Link href="/kayit" className="btn-cerceve w-full sm:w-auto">Ücretsiz hesap aç</Link>}
            <a href="#paketler" className="btn-ana w-full sm:w-auto">Premium paketleri gör <span aria-hidden>↓</span></a>
          </div>

          <h3 id="paketler" className="belir baslik mt-20 scroll-mt-24 text-center text-2xl sm:text-3xl">Premium paketler</h3>
          <p className="belir mt-2 text-center text-slate-600">Dönemlik paket seçtiğin 8 dersi, yıllık paket bölümünün tüm derslerini açar. Otomatik yenileme yok.</p>
          <div className="belir mt-8"><Planlar paketler={paketler} hedef={(id) => (oturum ? `/odeme?plan=${id}` : "/kayit")} /></div>
        </section>

        <OgrenciYorumlari yorumlar={yorumlar} girisli={girisli} />

        {/* ============ Sık sorulanlar ============ */}
        <section className="kapsayici max-w-3xl pb-20" aria-labelledby="sss-baslik">
          <h2 id="sss-baslik" className="belir baslik text-center text-3xl sm:text-4xl">Sık sorulanlar</h2>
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

        {/* ============ Son çağrı ============ */}
        <section className="kapsayici pb-24" aria-labelledby="son-cta-baslik">
          <div className="belir rounded-[2.5rem] border border-mavi-100 bg-yuzey p-8 text-center shadow-kart sm:p-14">
            <h2 id="son-cta-baslik" className="baslik text-3xl sm:text-4xl">Bu dönem farklı geçsin<span className="text-marka-seftali">.</span></h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-600">Bölümünü seç, ilk haftanın konu anlatımını oku ve ilk testini çöz. Birkaç dakikanı alır.</p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href={basla} className="btn-ana px-7 py-3 text-base">{anaCta} <span aria-hidden>→</span></Link>
              <Link href="/rehber" className="btn-cerceve px-7 py-3 text-base">Dersleri keşfet</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
