import Link from "next/link";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { fakulteBolumleri, tumDersler, tumFakulteler } from "@/lib/depo";
import { adminMi, uyelikGerekli } from "@/lib/uyelik";

const PASTEL = ["bg-lila text-lila-koyu", "bg-nane text-nane-koyu", "bg-seftali text-seftali-koyu", "bg-limon text-limon-koyu", "bg-pembe text-pembe-koyu"];

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Dersler · e-üni" };

export default async function DerslerSayfasi() {
  const oturum = await uyelikGerekli("/dersler");
  // Öğrenci yalnızca kendi bölümünü görür
  if (!adminMi(oturum)) redirect(`/dersler/${oturum.profil.bolumId}`);
  const fakulteler = await tumFakulteler();
  // Ders listesi bir kez okunur (bölüm başına ayrı sorgu atılmaz)
  const tum = await tumDersler();
  const veri = await Promise.all(
    fakulteler.map(async (f) => ({
      f,
      bolumler: (await fakulteBolumleri(f.id)).map((b) => ({ b, sayi: tum.filter((d) => d.bolumId === b.id).length })),
    })),
  );

  return (
    <div className="kapsayici py-12">
      <h1 className="baslik text-4xl">Bölümünü seç</h1>
      <p className="mt-2 text-slate-600">Bölümünü seç, dersini bul, hafta hafta çalış.</p>

      {veri.map(({ f, bolumler }) => (
        <section key={f.id} className="mt-10">
          <h2 className="baslik text-2xl">{f.ad}</h2>
          <p className="text-sm text-slate-600">{f.aciklama}</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bolumler.map(({ b, sayi }, i) => (
              <Link key={b.id} href={`/dersler/${b.id}`} className="kart group flex items-center gap-4 transition hover:-translate-y-1 hover:shadow-kabarik">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-xl ${PASTEL[i % PASTEL.length]}`}>{b.ikon}</span>
                <span>
                  <span className="block font-semibold group-hover:text-mavi-700">{b.ad}</span>
                  <span className="text-sm text-slate-600">{sayi} ders</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
