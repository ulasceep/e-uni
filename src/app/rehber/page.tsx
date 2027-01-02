import { Suspense } from "react";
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
    <Suspense>{/* Yavaş bağlantıda sayfanın baştan çizilmesini önler (#418) */}
    <div className="kapsayici py-12">
      <h1 className="baslik text-4xl sm:text-5xl">Bölüm bölüm dersler ve konular</h1>
      <p className="mt-3 max-w-2xl text-lg text-slate-600">Bölümünü seç; konulara ve örnek sorulara bak.</p>
      <div className="mt-10 space-y-10">
        {gruplar.map((g) => (
          <section key={g.alan.id}>
            <h2 className="baslik border-b-2 border-mavi-100 pb-2 text-xl">{g.alan.ad}</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.bolumler.map((b) => (
                <li key={b.id}>
                  <Link href={`/rehber/${b.id}`} className="kart flex items-center justify-between gap-3 p-4 transition-colors hover:border-mavi-300">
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
        <p className="mt-1 text-sm text-slate-600">Kayıt ol, dersleri eklenince haber verelim.</p>
        <Link href="/kayit" className="btn-ana mt-4">Ücretsiz kayıt ol</Link>
      </div>
    </div>
    </Suspense>
  );
}
