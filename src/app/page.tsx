import Link from "next/link";
import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import Planlar from "@/components/Planlar";
import UrunOnizleme from "@/components/ana/UrunOnizleme";
import UyelikKarsilastirma from "@/components/ana/UyelikKarsilastirma";
import OgrenciYorumlari from "@/components/ana/OgrenciYorumlari";
import Ikon, { type IkonAdi } from "@/components/ana/Ikon";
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

const GUVEN: { ikon: IkonAdi; metin: string }[] = [
  { ikon: "hediye", metin: `Her dersin ${UCRETSIZ_HAFTA}. haftası ücretsiz` },
  { ikon: "kart", metin: "Kart bilgisi istenmez" },
  { ikon: "kimlik", metin: "Kimlik doğrulamalı tek hesap" },
  { ikon: "kilit", metin: "PayTR güvenli ödeme" },
];

// Dersler bölümü görseli: Bilgisayar Müh. 1. sınıf güz döneminden ders kartları
const DONEM_DERSLERI: [string, string][] = [
  ["Matematik I", "Haftalık konular · not"],
  ["Fizik I (Mekanik)", "Haftalık konular"],
  ["Programlamaya Giriş", "Haftalık konular"],
  ["Bilgisayar Mühendisliğine Giriş", "Haftalık konular"],
];

type Ozellik = { id: string; etiket: string; baslik: string; metin: string; maddeler: string[]; link: { href: string; yazi: string }; gorsel: React.ReactNode };

const OZELLIKLER: Ozellik[] = [
  {
    id: "dersler", etiket: "Dersler",
    baslik: "Okulunun ders planı, hafta hafta",
    metin: "Üniversiteni ve bölümünü seçtiğinde dersler sınıfına ve dönemine göre önüne gelir. Her hafta, hocanın işlediği sırayla konu anlatımı ve çözümlü örneklerle hazır.",
    maddeler: ["Sınıf ve döneme göre bölümünün bütün dersleri", "Haftalık konu anlatımı, öğrenme hedefleri ve örnek çözümler", "Eksik ders ya da video için tek tıkla istek"],
    link: { href: "/rehber", yazi: "Dersleri keşfet" },
    gorsel: (
      <div className="text-sm">
        <div className="flex items-center justify-between">
          <p className="font-semibold">1. sınıf · Güz dönemi</p>
          <span className="text-xs text-slate-500">Bilgisayar Müh.</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {DONEM_DERSLERI.map(([ad, durum], i) => (
            <div key={ad} className="rounded-xl border border-mavi-100 bg-yuzey p-3">
              <span aria-hidden className={`block h-1 w-8 rounded-full ${i === 0 ? "bg-marka-seftali" : "bg-mavi-200"}`} />
              <p className="mt-2 font-semibold leading-tight">{ad}</p>
              <p className="mt-1 text-xs text-slate-500">{durum}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "sinavlar", etiket: "Sınavlar",
    baslik: "Test çöz, puanını anında gör",
    metin: "Haftaları, zorluğu ve süreyi sen seç. Örnek vize ve finaller gerçek sınav gibi süreli; bitirdiğinde her sorunun çözümünü ve hangi haftada zorlandığını görürsün.",
    maddeler: ["Hafta hafta testler: kolay, orta, zor ya da karışık", "Süreli örnek vize ve final denemeleri", "Her soru için adım adım çözüm açıklaması"],
    link: { href: "/rehber", yazi: "Örnek soruları gör" },
    gorsel: (
      <div className="rounded-xl border border-mavi-100 bg-yuzey p-4 text-sm">
        <div className="flex items-center justify-between text-xs font-semibold"><span className="text-slate-500">Sonuç · Matematik I vize provası</span><span className="text-sm tabular-nums text-mavi-900">%80</span></div>
        <div className="mt-3 grid grid-cols-5 gap-1.5">
          {["n", "n", "p", "n", "n", "n", "p", "n", "n", "n"].map((d, i) => (
            <span key={i} className={`grid h-9 place-items-center rounded-lg text-xs font-semibold tabular-nums ${d === "n" ? "bg-nane text-nane-koyu" : "bg-pembe text-pembe-koyu"}`}>{i + 1}</span>
          ))}
        </div>
        <p className="mt-3 rounded-lg border-l-2 border-marka-seftali bg-mavi-50 p-2.5"><b className="font-semibold text-mavi-900">Soru 3 çözümü:</b> (cos x)′ = −sin x. Kosinüsün türevindeki eksi işareti en sık unutulan noktadır.</p>
      </div>
    ),
  },
  {
    id: "yanlis-defteri", etiket: "Yanlış defteri",
    baslik: "Yanlışların kaybolmaz, zamanı gelince geri gelir",
    metin: "Yanlış yaptığın her soru kendiliğinden deftere düşer. Aralıklı tekrar sayesinde unutmaya başladığın anda yeniden sorulur; art arda doğru yapınca defterden çıkar.",
    maddeler: ["Yanlışlar ders ve haftaya göre otomatik kaydedilir", "Tekrar zamanı gelen sorular için hatırlatma", "Tek tıkla “yanlışlarımdan sınav”"],
    link: { href: "/kayit", yazi: "Defterini başlat" },
    gorsel: (
      <div className="space-y-2 text-sm">
        {[["(cos x)′ aşağıdakilerden hangisidir?", "Bugün"], ["|x − 2| < 3 eşitsizliğinin çözüm kümesi nedir?", "Yarın"], ["f(x) = √x fonksiyonunun türevi nedir?", "3 gün sonra"]].map(([soru, zaman], i) => (
          <div key={soru} className="rounded-xl border border-mavi-100 bg-yuzey p-3">
            <div className="flex items-center justify-between gap-2"><span className="text-xs text-slate-500">Matematik I</span><span className={`text-xs font-semibold ${i === 0 ? "text-seftali-koyu" : "text-slate-500"}`}>↻ {zaman}</span></div>
            <p className="mt-1 font-medium">{soru}</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "asistan", etiket: "Yapay zekâ asistanı",
    baslik: "Ne çalışacağını bilen bir asistan",
    metin: "Çözdüğün sınavlara bakıp zayıf ve güçlü konularını çıkarır, sana özel tekrar önerir. Hocanın slaytını ya da kendi notunu yüklersen özet, ezber kartları ve örnek vize hazırlar.",
    maddeler: ["Zayıf konu analizi ve kişisel öneriler", "Sorularını sorabileceğin ders asistanı", `Kendi notundan özet, ezber kartı ve örnek vize (ayda ${AYLIK_NOT_SINIRI} not)`],
    link: { href: "/kayit", yazi: "Asistanı dene" },
    gorsel: (
      <div className="space-y-2 text-sm">
        <div className="rounded-xl border border-pembe-koyu/20 bg-pembe/60 p-3"><p className="font-semibold text-pembe-koyu">Zayıf konu: Türev kuralları</p><p className="mt-0.5 text-slate-700">Önce konu notunu oku, sonra 10 soruluk kolay bir test çöz.</p></div>
        <div className="rounded-xl border border-mavi-100 bg-yuzey p-3"><p className="text-xs font-semibold text-slate-500">Sen</p><p className="mt-0.5">Zincir kuralını bir örnekle anlatır mısın?</p></div>
        <div className="rounded-xl bg-mavi-50 p-3"><p className="text-xs font-semibold text-slate-500">Asistan</p><p className="mt-0.5">f(x) = sin(x²) için dış fonksiyonun türevi cos(x²), iç fonksiyonunki 2x. Çarparız: f′(x) = 2x·cos(x²).</p></div>
      </div>
    ),
  },
];

const DIGER: { ikon: IkonAdi; baslik: string; metin: string }[] = [
  { ikon: "takvim", baslik: "Sınav takvimi ve günlük plan", metin: "Sınav tarihlerini gir; her gün ne çalışacağın hazır." },
  { ikon: "kampus", baslik: "Kampüs", metin: "Okulundaki öğrencilerle soru-cevap ve sınav deneyimleri." },
  { ikon: "telefon", baslik: "Telefonunda uygulama gibi", metin: "Ana ekrana ekle, bildirimlerle tekrar zamanını kaçırma." },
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
        <div className="kapsayici relative grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-24 lg:pt-20">
          <div className="min-w-0">
            <h1 id="kahraman-baslik" className="giris-animasyonu baslik font-bold text-[2.4rem] leading-[1.1] sm:text-5xl lg:text-[3.5rem]">
              Vize ve finale <span className="fosfor">kendi bölümünün</span> dersleriyle hazırlan
            </h1>
            <p className="giris-animasyonu-2 mt-6 max-w-lg text-lg leading-relaxed text-slate-600">
              Hafta hafta konu anlatımı, testler, örnek vize ve finaller, yanlış defteri ve yapay zekâ destekli kişisel asistan.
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
                  <dd className="text-3xl font-semibold tabular-nums text-mavi-900">{s.deger}+</dd>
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
        <ul className="kapsayici grid grid-cols-2 gap-x-4 gap-y-3 py-5 text-sm font-medium text-slate-700 md:grid-cols-4">
          {GUVEN.map((g) => (
            <li key={g.metin} className="flex items-center justify-center gap-2 text-center"><Ikon ad={g.ikon} className="text-mavi-600" />{g.metin}</li>
          ))}
        </ul>
      </section>

      {/* ============ Özellik bölümleri ============ */}
      <div className="ertele-ciz">
        <section className="kapsayici pt-20 text-center" aria-labelledby="ozellikler-baslik">
          <h2 id="ozellikler-baslik" className="baslik font-bold mx-auto max-w-2xl text-3xl sm:text-5xl">Çalışmanı baştan sona taşıyan araçlar</h2>
          <nav aria-label="Özellikler" className="mt-6 flex flex-wrap justify-center gap-2">
            {OZELLIKLER.map((o) => <a key={o.id} href={`#${o.id}`} className="rounded-lg border border-mavi-100 bg-yuzey px-4 py-2 text-sm font-medium text-mavi-700 transition-colors hover:border-mavi-300">{o.etiket}</a>)}
          </nav>
        </section>

        {OZELLIKLER.map((o, i) => (
          <section key={o.id} id={o.id} className="kapsayici scroll-mt-24 py-12 md:py-16" aria-labelledby={`${o.id}-baslik`}>
            <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
              <div className={i % 2 ? "md:order-2" : ""}>
                <p className="text-sm font-semibold text-seftali-koyu">{o.etiket}</p>
                <h3 id={`${o.id}-baslik`} className="baslik font-bold mt-2 text-3xl sm:text-4xl">{o.baslik}</h3>
                <p className="mt-4 text-lg leading-relaxed text-slate-600">{o.metin}</p>
                <ul className="mt-5 space-y-2.5">
                  {o.maddeler.map((m) => <li key={m} className="flex gap-3"><Ikon ad="onay" className="mt-0.5 text-mavi-600" /><span>{m}</span></li>)}
                </ul>
                <Link href={o.link.href} className="mt-6 inline-flex items-center gap-1 font-semibold text-mavi-600 hover:underline">{o.link.yazi} <span aria-hidden>→</span></Link>
              </div>
              <div aria-hidden className={i % 2 ? "md:order-1" : ""}>
                <div className="rounded-3xl border border-mavi-100 bg-mavi-50 p-5 shadow-kart sm:p-6">{o.gorsel}</div>
              </div>
            </div>
          </section>
        ))}

        <section className="kapsayici pb-20 pt-4" aria-label="Diğer araçlar">
          <ul className="grid gap-5 md:grid-cols-3">
            {DIGER.map((d) => (
              <li key={d.baslik} className="kart flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mavi-50 text-mavi-600"><Ikon ad={d.ikon} /></span>
                <span><span className="block font-semibold">{d.baslik}</span><span className="mt-1 block text-sm text-slate-600">{d.metin}</span></span>
              </li>
            ))}
          </ul>
        </section>

        {/* ============ Neden e-üni ============ */}
        <section className="kapsayici" aria-labelledby="neden-baslik">
          <div className="rounded-3xl bg-[#1b3558] p-8 text-white sm:p-14">
            <h2 id="neden-baslik" className="text-3xl font-bold tracking-tight sm:text-4xl">Yapay zekâ varken neden e-üni?</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {[
                ["Okuluna ve hocana özel", "Genel bir yapay zekâ senin hocanın nasıl sorduğunu bilmez. Kampüs'te aynı dersi alan öğrenciler bunu paylaşır."],
                ["Ne çalışacağını bilirsin", "Sınav tarihine göre günlük plan, zayıf olduğun haftalar ve tekrar zamanı gelen yanlışlar tek ekranda."],
                ["Kontrol edilmiş içerik", "Soru havuzları hazırlanır ve kontrol edilir; her sorunun çözüm açıklaması vardır."],
              ].map(([b, m], i) => (
                <div key={b}>
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/20 font-semibold tabular-nums text-[#ffb08a]">{i + 1}</span>
                  <p className="mt-4 text-lg font-semibold">{b}</p>
                  <p className="mt-1 text-white/90">{m}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ Üyelik: karşılaştırma + paketler ============ */}
        <section id="uyelik" className="kapsayici max-w-5xl scroll-mt-24 py-20" aria-labelledby="uyelik-baslik">
          <div className="text-center">
            <h2 id="uyelik-baslik" className="baslik font-bold text-3xl sm:text-5xl">Ücretsiz başla, hazır olunca yükselt</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-600">Ücretsiz hesapla her dersin {UCRETSIZ_HAFTA}. haftasını dene. Premium ile bölümünün bütün haftalarına ve tüm araçlara erişirsin.</p>
          </div>
          <div className="mt-10"><UyelikKarsilastirma premiumFiyat={premiumFiyat} /></div>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {!girisli && <Link href="/kayit" className="btn-cerceve w-full sm:w-auto">Ücretsiz hesap aç</Link>}
            <a href="#paketler" className="btn-ana w-full sm:w-auto">Premium paketleri gör <span aria-hidden>↓</span></a>
          </div>

          <h3 id="paketler" className="baslik font-bold mt-20 scroll-mt-24 text-center text-2xl sm:text-3xl">Premium paketler</h3>
          <p className="mt-2 text-center text-slate-600">Dönemlik paket seçtiğin 8 dersi, yıllık paket bölümünün tüm derslerini açar. Otomatik yenileme yok.</p>
          <div className="mt-8"><Planlar paketler={paketler} hedef={(id) => (oturum ? `/odeme?plan=${id}` : "/kayit")} /></div>
        </section>

        <OgrenciYorumlari yorumlar={yorumlar} girisli={girisli} />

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

        {/* ============ Son çağrı ============ */}
        <section className="kapsayici pb-24" aria-labelledby="son-cta-baslik">
          <div className="rounded-3xl border border-mavi-100 bg-yuzey p-8 text-center shadow-kart sm:p-14">
            <h2 id="son-cta-baslik" className="baslik font-bold text-3xl sm:text-4xl">Bu dönem farklı geçsin</h2>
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
