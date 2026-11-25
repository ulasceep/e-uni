import Link from "next/link";
import { notFound } from "next/navigation";
import Yol from "@/components/Yol";
import { bolumDersleri, bolumGetir, mufredatliDersIdleri } from "@/lib/depo";
import { adminMi, bolumErisimi, erisimVarMi, profilGerekli, UCRETSIZ_HAFTA } from "@/lib/uyelik";
import AltMenu, { DERS_MENUSU } from "@/components/AltMenu";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ bolum: string }> }) {
  const b = await bolumGetir((await params).bolum);
  return { title: b ? `${b.ad} · e-üni` : "Bölüm bulunamadı · e-üni" };
}

export default async function BolumSayfasi({ params }: { params: Promise<{ bolum: string }> }) {
  const { bolum: bolumId } = await params;
  const oturum = await profilGerekli(`/dersler/${bolumId}`);
  const bolum = await bolumGetir(bolumId);
  if (!bolum || !bolumErisimi(oturum, bolum.id)) notFound();

  const dersler = await bolumDersleri(bolum.id);
  const hazir = await mufredatliDersIdleri();

  const gruplar = new Map<string, typeof dersler>();
  for (const d of dersler) {
    const anahtar = `${d.sinif}. Sınıf · ${d.donem}`;
    gruplar.set(anahtar, [...(gruplar.get(anahtar) ?? []), d]);
  }

  return (
    <div className="kapsayici py-12">
      <AltMenu ogeler={DERS_MENUSU} aktif="/dersler" />
      {adminMi(oturum) && <Yol parcalar={[{ ad: "Dersler", href: "/dersler" }, { ad: bolum.ad }]} />}
      <p className="mt-3 text-sm font-semibold text-mavi-600">{bolum.duzey === "onlisans" ? "Önlisans · 2 yıllık program" : "Lisans programı"}</p>
      <h1 className="baslik text-4xl">{bolum.ad}</h1>
      {!erisimVarMi(oturum) && dersler.length > 0 && (
        <p className="mt-4 max-w-2xl rounded-2xl bg-nane/60 px-4 py-3 text-sm text-slate-700">
          🎁 <b>Ücretsiz deneme:</b> her dersin {UCRETSIZ_HAFTA}. haftasının konu anlatımını oku ve testlerini çöz. Tüm haftalar, örnek vize-final ve yanlış defteri için <a href="/uyelik" className="font-bold text-mavi-700 underline">üyelik</a>.
        </p>
      )}

      {dersler.length === 0 && (
        <div className="kart mt-8 text-center">
          <p className="text-4xl">📚</p>
          <p className="mt-2 text-lg font-bold">Bu bölümün ders listesi hazırlanıyor</p>
          <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">Dersler, konu anlatımları ve soru havuzları eklendikçe burada görünecek.</p>
        </div>
      )}

      {[...gruplar.entries()].map(([grup, liste]) => (
        <section key={grup} className="mt-10">
          <h2 className="baslik border-b-2 border-mavi-100 pb-2 text-xl">{grup}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {liste.map((d) => (
              <li key={d.id}>
                <Link href={`/dersler/${bolum.id}/${d.id}`} className="kart flex items-center justify-between gap-3 p-4 transition hover:shadow-kabarik">
                  <span>
                    <span className="block text-xs font-semibold text-slate-600">{d.kod}</span>
                    <span className="font-semibold">{d.ad}</span>
                  </span>
                  {hazir.has(d.id) ? (
                    <span className="shrink-0 etiket shrink-0 bg-nane text-nane-koyu">Müfredat hazır</span>
                  ) : (
                    <span className="etiket shrink-0 bg-mavi-50 text-mavi-700">{d.konuBasliklari.length} konu</span>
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
