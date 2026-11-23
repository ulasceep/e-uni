import Link from "next/link";
import type { Metadata } from "next";
import { fakulteBolumleri, tumFakulteler, bolumDersleri } from "@/lib/depo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Dersler · e-üni" };

export default async function DerslerSayfasi() {
  const fakulteler = await tumFakulteler();
  const veri = await Promise.all(
    fakulteler.map(async (f) => ({
      f,
      bolumler: await Promise.all((await fakulteBolumleri(f.id)).map(async (b) => ({ b, sayi: (await bolumDersleri(b.id)).length }))),
    })),
  );

  return (
    <div className="kapsayici py-12">
      <h1 className="font-serif text-4xl font-bold">Bölümünü seç</h1>
      <p className="mt-2 text-lacivert-700">Bölümünü seç, dersini bul, hafta hafta çalış.</p>

      {veri.map(({ f, bolumler }) => (
        <section key={f.id} className="mt-10">
          <h2 className="font-serif text-2xl font-bold">{f.ad}</h2>
          <p className="text-sm text-lacivert-400">{f.aciklama}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bolumler.map(({ b, sayi }) => (
              <Link key={b.id} href={`/dersler/${b.id}`} className="kart group flex items-center gap-4 transition hover:-translate-y-0.5 hover:border-altin-400">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-lacivert-800 text-xl text-altin-400">{b.ikon}</span>
                <span>
                  <span className="block font-semibold group-hover:text-lacivert-600">{b.ad}</span>
                  <span className="text-sm text-lacivert-400">{sayi} ders</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
