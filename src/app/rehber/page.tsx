import type { Metadata } from "next";
import Link from "next/link";
import { rehberBolumleri, siteAdresi } from "@/lib/rehber";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Ders rehberi: bölüm bölüm dersler ve konu başlıkları · e-üni",
  description: "Üniversite bölümlerinin derslerini, haftalık konu başlıklarını ve örnek sınav sorularını incele. Vize ve finale e-üni ile hazırlan.",
  alternates: { canonical: `${siteAdresi()}/rehber` },
};

export default async function Rehber() {
  const gruplar = await rehberBolumleri();
  return (
    <div className="kapsayici py-12">
      <span className="etiket bg-mavi-100 text-mavi-700">📚 Ders rehberi</span>
      <h1 className="baslik mt-4 text-4xl sm:text-5xl">Bölüm bölüm dersler ve konular</h1>
      <p className="mt-3 max-w-2xl text-lg text-slate-600">Bölümünü seç; derslerin konu başlıklarına, haftalık müfredatına ve örnek sınav sorularına göz at.</p>
      <div className="mt-10 space-y-10">
        {gruplar.map((g) => (
          <section key={g.alan.id}>
            <h2 className="baslik border-b-2 border-mavi-100 pb-2 text-xl">{g.alan.ad}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.bolumler.map((b) => (
                <li key={b.id}>
                  <Link href={`/rehber/${b.id}`} className="kart flex items-center justify-between gap-3 p-4 transition hover:-translate-y-0.5 hover:shadow-kabarik">
                    <span className="font-semibold">{b.ad}</span>
                    <span className="etiket shrink-0 bg-mavi-50 text-mavi-700">{b.dersSayisi} ders</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="kart mt-12 text-center">
        <p className="text-lg font-bold">Bölümün listede yok mu?</p>
        <p className="mt-1 text-sm text-slate-600">Ücretsiz kayıt ol; bölümünün dersleri eklendikçe haber verelim. Bu sırada okulundaki öğrencilerle Kampüs&apos;te yardımlaşabilirsin.</p>
        <Link href="/kayit" className="btn-ana mt-4">Ücretsiz kayıt ol</Link>
      </div>
    </div>
  );
}
