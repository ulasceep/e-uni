import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Yol from "@/components/Yol";
import UygulamaKarti from "@/components/arac/UygulamaKarti";
import { dersUygulamalari } from "@/lib/arac/uygulamalar";
import { bolumGetir, dersGetir, icerikKimligi, mufredatGetir } from "@/lib/depo";
import { dersErisimi, paketDersleriKilitli } from "@/lib/dersErisimi";
import { adminMi, bolumErisimi, erisimVarMi, profilGerekli, UCRETSIZ_HAFTA } from "@/lib/uyelik";

export const dynamic = "force-dynamic";
type P = { params: Promise<{ ders: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const d = await dersGetir((await params).ders);
  return { title: d ? `${d.ad} uygulamaları · e-üni` : "Uygulamalar · e-üni" };
}

export default async function DersUygulamalari({ params }: P) {
  const { ders: dersId } = await params;
  const oturum = await profilGerekli(`/uygulamalar/${dersId}`);
  const ders = await dersGetir(dersId);
  if (!ders || !bolumErisimi(oturum, ders.bolumId)) notFound();
  const liste = dersUygulamalari(ders, icerikKimligi(ders.id));
  if (!liste.length) notFound();

  const konular = new Map<string, string>();
  for (const icerik of new Set(liste.map((u) => u.icerik))) for (const h of (await mufredatGetir(icerik))?.haftalar ?? []) konular.set(`${icerik}:${h.hafta}`, h.baslik);
  // Dersle aynı kural: ücretsiz deneme haftası herkese açık. Kendi haftaları olmayan derste ilk uygulama açıktır.
  const tam = await dersErisimi(oturum, ders.id);
  const kilitAdresi = !erisimVarMi(oturum) ? "/uyelik?gerekli=1" : (await paketDersleriKilitli(oturum)) ? "/uyelik" : "/dersler/sec";
  const bolum = adminMi(oturum) ? await bolumGetir(ders.bolumId) : undefined;
  return (
    <div className="kapsayici pb-12 pt-6 sm:pt-12">
      <Yol parcalar={[{ ad: "Uygulamalar", href: "/uygulamalar" }, ...(bolum ? [{ ad: bolum.ad, href: `/uygulamalar?bolum=${bolum.id}` }] : []), { ad: ders.ad }]} />
      <h1 className="baslik mt-3 text-3xl sm:text-4xl">{ders.ad}</h1>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {liste.map((u, i) => (
          <li key={`${u.yer.tur} ${u.yer.anahtar}`}>
            <UygulamaKarti yer={u.yer} konu={u.konu ?? konular.get(`${u.icerik}:${u.hafta}`)} hafta={u.kendi ? u.hafta : undefined}
              kilit={tam || (u.kendi ? u.hafta === UCRETSIZ_HAFTA : i === 0) ? undefined : kilitAdresi} />
          </li>
        ))}
      </ul>
    </div>
  );
}
