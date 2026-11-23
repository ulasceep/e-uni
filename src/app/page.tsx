import Link from "next/link";

const ozellikler = [
  {
    baslik: "Konu Testleri",
    metin: "Seçtiğin konuya özel, AI'ın ürettiği çoktan seçmeli sorular. Anında puan ve açıklama.",
    ikon: "✎",
    href: "/testler",
  },
  {
    baslik: "Örnek Vize & Final",
    metin: "Dersin müfredatına göre gerçek sınav formatında deneme sınavları.",
    ikon: "◷",
    href: "/testler",
  },
  {
    baslik: "AI Ders Notları",
    metin: "Her konu için özet, kilit kavramlar ve AI'a soru sorabileceğin akıllı notlar.",
    ikon: "❖",
    href: "/notlar",
  },
];

const adimlar = [
  { no: "1", ad: "Bölümünü seç", metin: "Fakülte → Bölüm → Ders" },
  { no: "2", ad: "Konunu belirle", metin: "Vize mi final mi, hangi konular?" },
  { no: "3", ad: "Çalış & çöz", metin: "Notu oku, testi çöz, eksiğini gör" },
];

export default function AnaSayfa() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-lacivert-800 to-lacivert-700 text-white">
        <div className="kapsayici grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="mb-3 inline-block rounded-full border border-altin-400/40 bg-altin-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-altin-300">
              Yapay zeka destekli
            </p>
            <h1 className="font-serif text-4xl font-bold leading-tight sm:text-5xl">
              Sınava hazır ol.
              <br />
              <span className="text-altin-400">Her ders, her konu.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-lacivert-100">
              Bölümüne özel testler, örnek vize ve final sınavları, AI ile hazırlanmış ders notları. Hepsi tek yerde.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dersler" className="btn-altin">Hemen Başla →</Link>
              <Link href="/testler" className="btn-cerceve border-white/30 bg-transparent text-white hover:bg-white/10 hover:border-white">
                Örnek Test Çöz
              </Link>
            </div>
          </div>

          <div className="kart border-none text-lacivert-900">
            <p className="text-xs font-semibold uppercase tracking-wider text-lacivert-400">Örnek soru · Calculus I</p>
            <p className="mt-2 font-serif text-lg">f(x) = x² · eˣ fonksiyonunun türevi nedir?</p>
            <ul className="mt-4 space-y-2 text-sm">
              {["2x · eˣ", "x² · eˣ", "eˣ(x² + 2x)", "2x · eˣ + x²"].map((s, i) => (
                <li
                  key={s}
                  className={`rounded-lg border px-3 py-2 ${i === 2 ? "border-green-500 bg-green-50 font-semibold" : "border-krem-200"}`}
                >
                  {String.fromCharCode(65 + i)}) {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-lg bg-krem-100 p-3 text-sm text-lacivert-700">
              <b>AI açıklama:</b> Çarpım kuralı: (uv)′ = u′v + uv′ → 2x·eˣ + x²·eˣ
            </p>
          </div>
        </div>
      </section>

      {/* Özellikler */}
      <section className="kapsayici py-20">
        <h2 className="text-center font-serif text-3xl font-bold">Neler sunuyoruz?</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ozellikler.map((o) => (
            <Link key={o.baslik} href={o.href} className="kart group transition hover:-translate-y-1 hover:border-altin-400">
              <span className="grid h-12 w-12 place-items-center rounded-lg bg-lacivert-800 text-2xl text-altin-400">{o.ikon}</span>
              <h3 className="mt-4 font-serif text-xl font-bold group-hover:text-lacivert-600">{o.baslik}</h3>
              <p className="mt-2 text-lacivert-700">{o.metin}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Nasıl çalışır */}
      <section className="bg-krem-100 py-20">
        <div className="kapsayici">
          <h2 className="text-center font-serif text-3xl font-bold">Nasıl çalışır?</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {adimlar.map((a) => (
              <li key={a.no} className="flex items-start gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-altin-500 font-bold text-lacivert-900">{a.no}</span>
                <div>
                  <p className="font-semibold">{a.ad}</p>
                  <p className="text-lacivert-700">{a.metin}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <Link href="/dersler" className="btn-altin">Bölümünü Seç</Link>
          </div>
        </div>
      </section>
    </>
  );
}
