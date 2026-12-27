import type { Metadata } from "next";
import Link from "next/link";
import BolumGezgini from "../dersler/BolumGezgini";
import Yol from "@/components/Yol";
import { bolumDersleri, bolumGetir, icerikKimligi, tumBolumler, tumDersler, tumFakulteler } from "@/lib/depo";
import { dersUygulamalari } from "@/lib/arac/uygulamalar";
import { ogrencininDersleri } from "@/lib/okulMufredati";
import type { Ders } from "@/lib/tipler";
import { adminMi, profilGerekli } from "@/lib/uyelik";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Uygulamalar · e-üni" };

const adet = (d: Ders) => dersUygulamalari(d, icerikKimligi(d.id)).length;

export default async function Uygulamalar({ searchParams }: { searchParams: Promise<{ bolum?: string }> }) {
  const oturum = await profilGerekli("/uygulamalar");
  const admin = adminMi(oturum);
  const bolumId = admin ? (await searchParams).bolum : oturum.profil.bolumId;
  const bolum = bolumId ? await bolumGetir(bolumId) : undefined;

  if (admin && !bolum) {
    const [alanlar, bolumler, dersler] = await Promise.all([tumFakulteler(), tumBolumler(), tumDersler()]);
    const sayilar = new Map<string, number>();
    for (const d of dersler) if (adet(d)) sayilar.set(d.bolumId, (sayilar.get(d.bolumId) ?? 0) + 1);
    return (
      <div className="kapsayici py-12">
        <h1 className="baslik text-4xl">Uygulamalar</h1>
        <BolumGezgini kok="/uygulamalar?bolum=" alanlar={alanlar.map((a) => ({ id: a.id, ad: a.ad }))}
          bolumler={bolumler.map((b) => ({ id: b.id, ad: b.ad, ikon: b.ikon, alan: b.fakulteId, duzey: b.duzey, ders: sayilar.get(b.id) ?? 0, hazir: 0 }))} />
      </div>
    );
  }

  const dersler = (await ogrencininDersleri(oturum.profil, await bolumDersleri(bolumId!))).map((d) => ({ ...d, adet: adet(d) })).filter((d) => d.adet);
  return (
    <div className="kapsayici pb-12 pt-6 sm:pt-12">
      {admin && <Yol parcalar={[{ ad: "Uygulamalar", href: "/uygulamalar" }, { ad: bolum!.ad }]} />}
      <h1 className={`baslik text-3xl sm:text-4xl ${admin ? "mt-3" : ""}`}>{admin ? bolum!.ad : "Uygulamalar"}</h1>
      {dersler.length ? (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {dersler.map((d) => (
            <li key={d.id}>
              <Link href={`/uygulamalar/${d.id}`} className="kart flex h-full items-center justify-between gap-3 p-4 transition hover:shadow-kabarik">
                <span className="font-semibold">{d.ad}</span>
                <span className="shrink-0 text-sm text-slate-600">{d.adet} uygulama</span>
              </Link>
            </li>
          ))}
          {(bolumId === "hemsirelik" || bolumId === "ebelik") && (
            <li><Link href="/alistirma/doz-hesaplama" className="kart flex h-full items-center p-4 font-semibold transition hover:shadow-kabarik">İlaç dozu hesaplama</Link></li>
          )}
        </ul>
      ) : (
        <div className="kart mt-8 text-center">
          <p className="font-bold">Seçtiğin derslerde uygulama yok.</p>
          <Link href="/dersler/sec" className="btn-ana mt-4">Derslerimi seç</Link>
        </div>
      )}
    </div>
  );
}
