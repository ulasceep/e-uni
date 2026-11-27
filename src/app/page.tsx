import Link from "next/link";
import Planlar from "@/components/Planlar";
import { katalogBolumleri, universiteler } from "@/lib/katalog";
import { oturumGetir } from "@/lib/uyelik";
import { aktifPaketler } from "@/lib/paketler";

export const dynamic = "force-dynamic";

const ozellikler = [
  { baslik: "Hafta hafta testler", metin: "Seçtiğin haftalardan, istediğin zorlukta sınav oluştur. Anında puan ve her sorunun açıklaması.", ikon: "✎", renk: "bg-lila text-lila-koyu" },
  { baslik: "Örnek vize & final", metin: "Dersin müfredatına göre gerçek sınav formatında, süreli deneme sınavları.", ikon: "◷", renk: "bg-nane text-nane-koyu" },
  { baslik: "Yanlış defteri", metin: "Yanlışların kendiliğinden deftere düşer; doğru zamanda tekrar sorulur, öğrenince çıkar.", ikon: "✓", renk: "bg-pembe text-pembe-koyu" },
  { baslik: "Sınav takvimi & plan", metin: "Sınav tarihlerini gir; sana her gün ne çalışacağını söyleyen bir plan çıkaralım.", ikon: "🗓", renk: "bg-limon text-limon-koyu" },
  { baslik: "e-üni Asistan", metin: "Kendi notunu ya da hocanın slaytını yükle; özet, ezber kartları ve örnek vize hazır.", ikon: "✦", renk: "bg-seftali text-seftali-koyu" },
  { baslik: "Kampüs", metin: "Okulundaki öğrencilerle soru-cevap ve “bu hoca nasıl soruyor?” sınav deneyimleri.", ikon: "🏛", renk: "bg-mavi-100 text-mavi-700" },
];

const farklar = [
  { baslik: "Okuluna ve hocana özel", metin: "Genel bir yapay zeka senin hocanın nasıl sorduğunu bilmez. Kampüs'te aynı dersi alan öğrenciler bunu paylaşır." },
  { baslik: "Ne çalışacağını bilirsin", metin: "Sınav tarihine göre günlük plan, zayıf olduğun haftalar ve tekrar zamanı gelen yanlışlar tek ekranda." },
  { baslik: "Doğrulanmış içerik", metin: "Soru havuzları elle hazırlanır ve kontrol edilir; her sorunun çözüm açıklaması vardır." },
];

const adimlar = [
  { no: "1", ad: "Üye ol", metin: "Kimliğini e-Devlet ile doğrula, üniversiteni ve bölümünü seç.", renk: "bg-limon text-limon-koyu" },
  { no: "2", ad: "Sınavlarını ekle", metin: "Vize mi final mi, hangi haftalar? Planın hazır.", renk: "bg-pembe text-pembe-koyu" },
  { no: "3", ad: "Çalış, çöz, paylaş", metin: "Konuyu oku, testi çöz, eksiğini gör; Kampüs'te sor.", renk: "bg-nane text-nane-koyu" },
];

export default async function AnaSayfa() {
  const [oturum, paketler] = await Promise.all([oturumGetir().catch(() => null), aktifPaketler().catch(() => [])]);
  const basla = oturum ? "/dersler" : "/kayit";
  const onlisans = katalogBolumleri.filter((b) => b.duzey === "onlisans").length;
  const sayilar = [
    { deger: universiteler.filter((u) => u.grup !== "yurtdisi").length, ad: "üniversite" },
    { deger: katalogBolumleri.length - onlisans, ad: "lisans programı" },
    { deger: onlisans, ad: "önlisans programı" },
  ];

  return (
    <>
      {/* ============ Kahraman ============ */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="nokta-izgara pointer-events-none absolute inset-0" />
        <div className="kapsayici relative grid items-center gap-14 pb-16 pt-14 md:grid-cols-[1.05fr_1fr] md:pb-24 md:pt-20">
          <div>
            <span className="giris-animasyonu etiket bg-yuzey/80 py-1.5 text-mavi-700 shadow-kart backdrop-blur">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-nane-koyu opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-nane-koyu" /></span>
              Vize dönemi için hazır
            </span>
            <h1 className="giris-animasyonu-2 baslik mt-6 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl">
              Sınavlarına<br />
              <span className="parlak-yazi">akıllıca</span> hazırlan<span className="text-marka-seftali">.</span>
            </h1>
            <p className="giris-animasyonu-3 mt-6 max-w-lg text-lg leading-relaxed text-slate-600">
              Bölümüne özel testler, örnek vize ve finaller, yanlış defteri, kişisel çalışma planı ve okulundaki öğrencilerle
              yardımlaştığın Kampüs. Hepsi tek yerde.
            </p>
            <div className="giris-animasyonu-3 mt-8 flex flex-wrap gap-3">
              <Link href={basla} className="btn-ana px-7 py-3 text-base">{oturum ? "Derslerime git →" : "Ücretsiz hesap aç →"}</Link>
              <Link href="/uyelik" className="btn-cerceve px-7 py-3 text-base">Planları incele</Link>
            </div>
            <dl className="giris-animasyonu-3 mt-10 flex flex-wrap gap-x-8 gap-y-4">
              {sayilar.map((s) => (
                <div key={s.ad}>
                  <dt className="sr-only">{s.ad}</dt>
                  <dd><span className="block text-3xl font-extrabold tabular-nums text-mavi-900">{s.deger}+</span><span className="text-sm text-slate-500">{s.ad}</span></dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Ürün önizlemesi: yüzen kartlar */}
          <div className="relative mx-auto w-full max-w-md pb-12 sm:pt-12 md:max-w-none" aria-hidden>
            <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-mavi-200/60 via-lila/60 to-nane/60 blur-2xl" />
            <div className="yuzen kart relative shadow-kabarik">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-mavi-600">Örnek soru · Calculus I</p>
                <span className="etiket bg-limon text-limon-koyu">Hafta 4</span>
              </div>
              <p className="mt-3 text-lg font-semibold">f(x) = x² · eˣ fonksiyonunun türevi nedir?</p>
              <ul className="mt-4 space-y-2 text-sm">
                {["2x · eˣ", "x² · eˣ", "eˣ(x² + 2x)", "2x · eˣ + x²"].map((s, i) => (
                  <li key={s} className={`flex items-center gap-3 rounded-2xl border-2 px-3 py-2 ${i === 2 ? "border-nane-koyu/40 bg-nane font-semibold text-nane-koyu" : "border-mavi-100"}`}>
                    <span className={`grid h-6 w-6 place-items-center rounded-full text-xs font-bold ${i === 2 ? "bg-nane-koyu text-white" : "bg-mavi-50 text-mavi-700"}`}>{String.fromCharCode(65 + i)}</span>
                    {s}
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-2xl bg-lila p-3 text-sm text-mavi-900">
                <b className="text-lila-koyu">Çözüm:</b> Çarpım kuralı (uv)′ = u′v + uv′ → 2x·eˣ + x²·eˣ
              </p>
            </div>
            <div className="yuzen-2 absolute -left-4 top-0 hidden rounded-2xl bg-yuzey px-4 py-3 shadow-kabarik sm:block lg:-left-10">
              <p className="text-xs text-slate-500">Analiz vizesine</p>
              <p className="text-lg font-extrabold text-pembe-koyu">3 gün kaldı ⏰</p>
            </div>
            <div className="yuzen-3 absolute -right-2 bottom-0 rounded-2xl bg-yuzey px-4 py-3 shadow-kabarik lg:-right-8">
              <p className="text-xs font-bold text-mavi-600">🏛 Kampüs · Sınav deneyimi</p>
              <p className="mt-0.5 text-sm font-semibold">“Vizede 4 klasik soru, ağırlık türevde”</p>
              <p className="mt-1 text-sm"><span className="text-amber-400">★★★★★</span> <span className="text-slate-500">4,8 · 23 puan</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ Özellikler ============ */}
      <section className="kapsayici py-20">
        <div className="belir mx-auto max-w-2xl text-center">
          <span className="etiket bg-mavi-100 text-mavi-700">Her şey tek yerde</span>
          <h2 className="baslik mt-4 text-3xl sm:text-5xl">Çalışmanı baştan sona taşıyan araçlar</h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ozellikler.map((o) => (
            <div key={o.baslik} className="belir kart group relative overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-kabarik">
              <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-mavi-100 opacity-0 blur-2xl transition duration-500 group-hover:opacity-100" />
              <span className={`relative grid h-14 w-14 place-items-center rounded-2xl text-2xl transition duration-300 group-hover:scale-110 group-hover:-rotate-6 ${o.renk}`}>{o.ikon}</span>
              <h3 className="relative mt-5 text-xl font-bold">{o.baslik}</h3>
              <p className="relative mt-2 text-slate-600">{o.metin}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ Neden e-üni ============ */}
      <section className="kapsayici">
        <div className="belir relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#1d68b8] via-[#2580dc] to-[#6a4fd6] p-8 text-white shadow-kabarik sm:p-14">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-white/10" />
          <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl">Yapay zeka varken neden e-üni?</h2>
          <div className="relative mt-10 grid gap-8 md:grid-cols-3">
            {farklar.map((f, i) => (
              <div key={f.baslik}>
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/15 font-extrabold">{i + 1}</span>
                <p className="mt-4 text-lg font-bold">{f.baslik}</p>
                <p className="mt-1 text-white/85">{f.metin}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Nasıl çalışır ============ */}
      <section className="kapsayici py-20">
        <h2 className="belir baslik text-center text-3xl sm:text-5xl">3 adımda başla</h2>
        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {adimlar.map((a) => (
            <li key={a.no} className="belir kart flex items-start gap-4">
              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-lg font-extrabold ${a.renk}`}>{a.no}</span>
              <div>
                <p className="text-lg font-bold">{a.ad}</p>
                <p className="mt-1 text-slate-600">{a.metin}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ============ Fiyatlar ============ */}
      <section className="kapsayici max-w-4xl pb-24">
        <div className="belir text-center">
          <h2 className="baslik text-3xl sm:text-5xl">Basit fiyatlar</h2>
          <p className="mt-3 text-slate-600">Dönemlik ya da yıllık; bölümünün tüm derslerine sınırsız erişim.</p>
        </div>
        <div className="belir mt-10"><Planlar paketler={paketler} hedef={(id) => (oturum ? `/odeme?plan=${id}` : "/kayit")} /></div>
      </section>
    </>
  );
}
