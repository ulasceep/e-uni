import Link from "next/link";
import Planlar from "@/components/Planlar";
import { oturumGetir } from "@/lib/uyelik";
import { aktifPaketler } from "@/lib/paketler";

export const dynamic = "force-dynamic";

const ozellikler = [
  { baslik: "Konu Testleri", metin: "Seçtiğin haftalara özel, AI'ın ürettiği sorular. Anında puan ve açıklama.", ikon: "✎", renk: "bg-lila text-lila-koyu", href: "/uyelik" },
  { baslik: "Örnek Vize & Final", metin: "Dersin müfredatına göre gerçek sınav formatında deneme sınavları.", ikon: "◷", renk: "bg-nane text-nane-koyu", href: "/uyelik" },
  { baslik: "AI Ders Notları", metin: "Her konu için özet, kilit kavramlar ve AI'a soru sorabileceğin akıllı notlar.", ikon: "✦", renk: "bg-seftali text-seftali-koyu", href: "/uyelik" },
];

const adimlar = [
  { no: "1", ad: "Üye ol", metin: "Kimliğini doğrula, bölümünü seç", renk: "bg-limon text-limon-koyu" },
  { no: "2", ad: "Haftalarını işaretle", metin: "Vize mi final mi, hangi haftalar?", renk: "bg-pembe text-pembe-koyu" },
  { no: "3", ad: "Çalış & çöz", metin: "Notu oku, testi çöz, eksiğini gör", renk: "bg-nane text-nane-koyu" },
];

export default async function AnaSayfa() {
  const [oturum, paketler] = await Promise.all([oturumGetir().catch(() => null), aktifPaketler().catch(() => [])]);
  const basla = oturum ? "/dersler" : "/kayit";
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-mavi-100 via-mavi-50 to-mavi-50">
        <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-lila blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -right-20 top-32 h-72 w-72 rounded-full bg-seftali blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-nane blur-3xl" />

        <div className="kapsayici relative grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
          <div>
            <span className="etiket bg-white text-mavi-600 shadow-kart">✦ Yapay zeka destekli</span>
            <h1 className="baslik mt-5 text-4xl leading-[1.1] sm:text-6xl">
              Sınava hazır ol,{" "}
              <span className="bg-gradient-to-r from-mavi-500 to-lila-koyu bg-clip-text text-transparent">her ders, her konu.</span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-slate-600">
              Bölümüne özel testler, örnek vize ve final sınavları, AI ile hazırlanmış ders notları. Hepsi tek yerde.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={basla} className="btn-ana">{oturum ? "Derslerime git →" : "Hemen Üye Ol →"}</Link>
              <Link href="/uyelik" className="btn-cerceve">Planları incele</Link>
            </div>
          </div>

          <div className="kart relative rotate-1 shadow-kabarik">
            <span className="etiket absolute -top-3 right-6 rotate-3 bg-limon text-limon-koyu shadow-kart">🔥 Vize haftası</span>
            <p className="text-xs font-bold uppercase tracking-wider text-mavi-500">Örnek soru · Calculus I</p>
            <p className="mt-2 text-lg font-semibold">f(x) = x² · eˣ fonksiyonunun türevi nedir?</p>
            <ul className="mt-4 space-y-2 text-sm">
              {["2x · eˣ", "x² · eˣ", "eˣ(x² + 2x)", "2x · eˣ + x²"].map((s, i) => (
                <li key={s} className={`flex items-center gap-3 rounded-2xl border-2 px-3 py-2 ${i === 2 ? "border-nane-koyu/40 bg-nane font-semibold text-nane-koyu" : "border-mavi-100"}`}>
                  <span className={`grid h-6 w-6 place-items-center rounded-full text-xs font-bold ${i === 2 ? "bg-nane-koyu text-white" : "bg-mavi-50 text-mavi-700"}`}>{String.fromCharCode(65 + i)}</span>
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded-2xl bg-lila p-3 text-sm text-mavi-900">
              <b className="text-lila-koyu">✦ AI açıklama:</b> Çarpım kuralı: (uv)′ = u′v + uv′ → 2x·eˣ + x²·eˣ
            </p>
          </div>
        </div>
      </section>

      {/* Özellikler */}
      <section className="kapsayici py-20">
        <h2 className="baslik text-center text-3xl sm:text-4xl">Neler sunuyoruz?</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ozellikler.map((o) => (
            <Link key={o.baslik} href={o.href} className="kart group transition hover:-translate-y-1 hover:shadow-kabarik">
              <span className={`grid h-14 w-14 place-items-center rounded-2xl text-2xl ${o.renk}`}>{o.ikon}</span>
              <h3 className="mt-5 text-xl font-bold group-hover:text-mavi-600">{o.baslik}</h3>
              <p className="mt-2 text-slate-600">{o.metin}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Nasıl çalışır */}
      <section className="kapsayici">
        <div className="rounded-[2rem] bg-white p-8 shadow-kart sm:p-12">
          <h2 className="baslik text-center text-3xl sm:text-4xl">Nasıl çalışır?</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {adimlar.map((a) => (
              <li key={a.no} className="flex items-start gap-4">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-lg font-extrabold ${a.renk}`}>{a.no}</span>
                <div>
                  <p className="font-bold">{a.ad}</p>
                  <p className="text-slate-600">{a.metin}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <Link href={basla} className="btn-ana">{oturum ? "Derslerime git" : "Bölümünü seç, üye ol"}</Link>
          </div>
        </div>
      </section>

      {/* Fiyatlar */}
      <section className="kapsayici max-w-4xl py-20">
        <h2 className="baslik text-center text-3xl sm:text-4xl">Basit fiyatlar</h2>
        <p className="mt-2 text-center text-slate-600">Dönemlik veya yıllık; bölümünün tüm derslerine sınırsız erişim.</p>
        <div className="mt-10"><Planlar paketler={paketler} hedef={(id) => (oturum ? `/odeme?plan=${id}` : "/kayit")} /></div>
      </section>
    </>
  );
}
