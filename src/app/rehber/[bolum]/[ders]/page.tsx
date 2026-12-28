import Zengin from "@/components/Formul";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Yol from "@/components/Yol";
import SoruMetni from "@/components/SoruMetni";
import { rehberDers, siteAdresi } from "@/lib/rehber";
import { oturumGetir } from "@/lib/uyelik";

export const dynamic = "force-dynamic";
type P = { params: Promise<{ bolum: string; ders: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { bolum, ders } = await params;
  const r = await rehberDers(bolum, ders);
  if (!r) return { title: "Ders bulunamadı · e-üni", robots: { index: false } };
  if (!r.mufredat) return { title: `${r.ders.ad} (${r.ders.kod}) · ${r.bolum.ad} · e-üni`, robots: { index: false } };
  const baslik = `${r.ders.ad} (${r.ders.kod}) konu başlıkları ve örnek sorular · ${r.bolum.ad}`;
  return {
    title: `${baslik} · e-üni`,
    description: `${r.ders.ad} dersinin konuları: ${r.ders.konuBasliklari.slice(0, 6).join(", ")}. Haftalık müfredat, örnek vize-final soruları ve ücretsiz deneme testi.`,
    alternates: { canonical: `${siteAdresi()}/rehber/${r.bolum.id}/${r.ders.id}` },
    openGraph: { title: baslik, type: "article" },
  };
}

export default async function RehberDers({ params }: P) {
  const { bolum, ders } = await params;
  const [r, oturum] = await Promise.all([rehberDers(bolum, ders), oturumGetir().catch(() => null)]);
  if (!r) notFound();
  // Kayıtlı ve bu bölümdeki öğrenciyi doğrudan derse, diğerlerini kayda yönlendir
  const hedef = oturum?.profil?.bolumId === r.bolum.id ? `/dersler/${r.bolum.id}/${r.ders.id}` : "/kayit";
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Course", name: r.ders.ad, courseCode: r.ders.kod,
    description: `${r.bolum.ad} · ${r.ders.sinif}. sınıf ${r.ders.donem} dönemi dersi. Konular: ${r.ders.konuBasliklari.join(", ")}`,
    provider: { "@type": "Organization", name: "e-üni", sameAs: siteAdresi() },
  };
  return (
    <div className="kapsayici py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Yol parcalar={[{ ad: "Ders rehberi", href: "/rehber" }, { ad: r.bolum.ad, href: `/rehber/${r.bolum.id}` }, { ad: r.ders.ad }]} />
      <p className="mt-4 text-sm font-semibold text-mavi-600">{r.ders.kod} · {r.ders.sinif}. Sınıf · {r.ders.donem}</p>
      <h1 className="baslik text-4xl">{r.ders.ad}</h1>
      <p className="mt-2 text-slate-600">{r.bolum.ad}</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-8">
          {r.ders.konuBasliklari.length > 0 && <section className="kart">
            <h2 className="baslik text-xl">Konu başlıkları</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {r.ders.konuBasliklari.map((k) => <li key={k} className="rounded-full bg-mavi-100 px-3 py-1 text-sm text-mavi-800">{k}</li>)}
            </ul>
          </section>}

          {r.mufredat && (
            <section className="kart">
              <h2 className="baslik text-xl">14 haftalık müfredat</h2>
              <ol className="mt-4 space-y-3">
                {r.mufredat.haftalar.map((h) => (
                  <li key={h.hafta} className="flex gap-3">
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-sm font-bold ${h.hafta <= 7 ? "bg-mavi-100 text-mavi-700" : "bg-seftali text-seftali-koyu"}`}>{h.hafta}</span>
                    <span className="min-w-0">
                      <span className="block font-semibold">{h.baslik}</span>
                      {h.altKonular.length > 0 && <span className="block text-sm text-slate-500">{h.altKonular.join(" · ")}</span>}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {r.ornekler.length > 0 && (
            <section className="kart">
              <h2 className="baslik text-xl">Örnek sorular <span className="text-sm font-normal text-slate-500">(1. hafta)</span></h2>
              <ol className="mt-4 space-y-5">
                {r.ornekler.map((s, i) => (
                  <li key={s.id}>
                    <p className="text-xs font-bold text-mavi-600">Soru {i + 1}</p>
                    <SoruMetni metin={s.metin} className="mt-1 font-semibold" />
                    <ul className="mt-2 space-y-1 text-sm">
                      {s.siklar.map((sik, j) => <li key={j} className="rounded-xl border border-mavi-100 px-3 py-1.5"><b className="mr-2 text-mavi-700">{s.tip === "coktan" ? String.fromCharCode(65 + j) + ")" : ""}</b><Zengin metin={sik} /></li>)}
                    </ul>
                    <details className="mt-2 text-sm">
                      <summary className="cursor-pointer font-bold text-mavi-600">Cevabı gör</summary>
                      <div className="mt-1 rounded-xl bg-nane/60 px-3 py-2">Doğru cevap: <b><Zengin metin={s.siklar[s.dogru]} /></b>{s.aciklama && <SoruMetni adimli metin={s.aciklama} />}</div>
                    </details>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="kart">
            <p className="text-lg font-bold">{r.mufredat ? "Bu derse hazırlan" : "Bu ders hazırlanıyor"}</p>
            {r.mufredat && <ul className="mt-3 space-y-1.5 text-sm text-slate-600">
              <li>✓ Hafta hafta konu anlatımı</li>
              <li>✓ Süreli örnek vize ve final</li>
              <li>✓ Yanlış defteri ve çalışma planı</li>
              <li>✓ Okulundaki öğrencilerle Kampüs</li>
            </ul>}
            <Link href={hedef} className="btn-ana mt-5 w-full">{hedef === "/kayit" ? "Ücretsiz dene →" : "Derse git →"}</Link>
            {r.mufredat && <p className="mt-2 text-center text-xs text-slate-500">1. hafta testleri ücretsiz</p>}
          </div>
        </aside>
      </div>
    </div>
  );
}
