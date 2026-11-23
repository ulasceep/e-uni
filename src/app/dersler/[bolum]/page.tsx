import Link from "next/link";
import { notFound } from "next/navigation";
import Yol from "@/components/Yol";
import { bolumDersleri, bolumGetir, mufredatGetir } from "@/lib/depo";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ bolum: string }> }) {
  const b = await bolumGetir((await params).bolum);
  return { title: b ? `${b.ad} · e-üni` : "Bölüm bulunamadı · e-üni" };
}

export default async function BolumSayfasi({ params }: { params: Promise<{ bolum: string }> }) {
  const { bolum: bolumId } = await params;
  const bolum = await bolumGetir(bolumId);
  if (!bolum) notFound();

  const dersler = await bolumDersleri(bolum.id);
  const hazir = new Set(
    (await Promise.all(dersler.map(async (d) => ((await mufredatGetir(d.id)) ? d.id : null)))).filter(Boolean),
  );

  const gruplar = new Map<string, typeof dersler>();
  for (const d of dersler) {
    const anahtar = `${d.sinif}. Sınıf · ${d.donem}`;
    gruplar.set(anahtar, [...(gruplar.get(anahtar) ?? []), d]);
  }

  return (
    <div className="kapsayici py-12">
      <Yol parcalar={[{ ad: "Dersler", href: "/dersler" }, { ad: bolum.ad }]} />
      <h1 className="mt-3 font-serif text-4xl font-bold">{bolum.ad}</h1>

      {dersler.length === 0 && <p className="mt-8 text-lacivert-700">Bu bölüme henüz ders eklenmedi.</p>}

      {[...gruplar.entries()].map(([grup, liste]) => (
        <section key={grup} className="mt-10">
          <h2 className="border-b border-krem-200 pb-2 font-serif text-xl font-bold">{grup}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {liste.map((d) => (
              <li key={d.id}>
                <Link href={`/dersler/${bolum.id}/${d.id}`} className="kart flex items-center justify-between gap-3 p-4 transition hover:border-altin-400">
                  <span>
                    <span className="block text-xs font-semibold text-lacivert-400">{d.kod}</span>
                    <span className="font-semibold">{d.ad}</span>
                  </span>
                  {hazir.has(d.id) ? (
                    <span className="shrink-0 rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-800">Müfredat hazır</span>
                  ) : (
                    <span className="shrink-0 rounded-full bg-krem-100 px-2.5 py-1 text-xs font-semibold text-lacivert-400">{d.konuBasliklari.length} konu</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
