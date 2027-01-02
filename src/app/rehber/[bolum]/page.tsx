import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Yol from "@/components/Yol";
import { rehberBolum, siteAdresi } from "@/lib/rehber";

export const dynamic = "force-dynamic";
type P = { params: Promise<{ bolum: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const r = await rehberBolum((await params).bolum);
  if (!r) return { title: "Bölüm bulunamadı · e-üni", robots: { index: false } };
  return {
    title: `${r.bolum.ad} dersleri ve konu başlıkları · e-üni`,
    description: `${r.bolum.ad} bölümünün ${r.dersler.length} dersi: sınıf ve döneme göre konu başlıkları, haftalık müfredat ve örnek vize-final soruları.`,
    alternates: { canonical: `${siteAdresi()}/rehber/${r.bolum.id}` },
  };
}

export default async function RehberBolum({ params }: P) {
  const r = await rehberBolum((await params).bolum);
  if (!r) notFound();
  const gruplar = new Map<string, typeof r.dersler>();
  for (const d of r.dersler) {
    const k = `${d.sinif}. Sınıf · ${d.donem} dönemi`;
    gruplar.set(k, [...(gruplar.get(k) ?? []), d]);
  }
  return (
    <Suspense>{/* Yavaş bağlantıda sayfanın baştan çizilmesini önler (#418) */}
    <div className="kapsayici py-12">
      <Yol parcalar={[{ ad: "Ders rehberi", href: "/rehber" }, { ad: r.bolum.ad }]} />
      <p className="mt-4 text-sm font-semibold text-mavi-600">{r.bolum.duzey === "onlisans" ? "Önlisans · 2 yıllık program" : "Lisans programı"}</p>
      <h1 className="baslik text-4xl">{r.bolum.ad} dersleri</h1>
      <p className="mt-2 max-w-2xl text-slate-600">Derse tıkla, konulara ve örnek sorulara bak.</p>
      {[...gruplar.entries()].map(([grup, liste]) => (
        <section key={grup} className="mt-10">
          <h2 className="baslik border-b-2 border-mavi-100 pb-2 text-xl">{grup}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {liste.map((d) => (
              <li key={d.id}>
                <Link href={`/rehber/${r.bolum.id}/${d.id}`} className="kart block p-4 transition-colors hover:border-mavi-300">
                  <span className="block text-xs font-semibold text-slate-500">{d.kod}</span>
                  <span className="font-bold">{d.ad}</span>
                  <span className="mt-1 block line-clamp-2 text-sm text-slate-600">{d.konuBasliklari.slice(0, 5).join(" · ")}{d.konuBasliklari.length > 5 ? " …" : ""}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <div className="mt-12 rounded-3xl bg-[#1b3558] p-8 text-white">
        <p className="text-2xl font-bold">{r.bolum.ad} öğrencisi misin?</p>
        <p className="mt-1 text-white/85">Her dersin ilk haftası ücretsiz.</p>
        <Link href="/kayit" className="mt-4 inline-flex rounded-full bg-white px-6 py-2.5 font-semibold text-[#1b3558] transition-colors hover:bg-mavi-50">Ücretsiz başla →</Link>
      </div>
    </div>
    </Suspense>
  );
}
